// Painel da equipe (colaborador e administrador), em abas trocadas por hash:
// #atendimento (ocupação ao vivo, busca por código, registro local e saída),
// #reservas, #visitantes e #numeros.

import { api } from "./api.js";
import { PERFIS } from "./auth.js";
import { CHAVES, TAMANHO_PAGINA } from "./config.js";
import {
  extrairCodigo, motivoSemCamera, abrirCamera, pararCamera, tipoErroCamera, obterDecodificador,
  iniciarLeitura, lerFoto,
} from "./leitor-qr.js";
import {
  montarLayout, protegerPagina, el, dataHoje, formatarData, formatarDataExtenso, formatarNumero,
  formatarPercentual, plural, seloStatus, textoValido, iniciarEnvio,
  exibirErrosValidacao, tratarErroFormulario, mostrarMensagem, mensagemDoErro, ocupar,
  renderizarPaginacao,
} from "./layout.js";

const TEXTO_REGISTRO = { ATIVO: "Na lagoa", FINALIZADO: "Saída registrada" };
const INTERVALO_AGORA_MS = 30 * 1000;
const hora = new Intl.DateTimeFormat("pt-BR", { hour: "2-digit", minute: "2-digit" });

const $ = (id) => document.getElementById(id);


async function iniciar() {
  const perfil = await protegerPagina(PERFIS.COLABORADOR, PERFIS.ADMINISTRADOR);
  if (!perfil) return;

  $("painel-hoje").textContent = `Hoje é ${formatarDataExtenso(dataHoje())}.`;

  ligarBusca();
  ligarLeitor();
  ligarRegistro();
  ligarAgora();
  ligarReservas();
  ligarVisitantes();
  ligarNumeros();
  ligarAbas(); // por último: abrir uma aba pode disparar o carregamento dela
}

// =============================================================================
// Abas (#atendimento, #reservas, #visitantes, #numeros)
// =============================================================================

const ABAS = ["atendimento", "reservas", "visitantes", "numeros"];
const abasAbertas = new Set();

/** O que carregar na primeira vez que cada aba aparece. */
const AO_ABRIR = {
  reservas: () => {
    carregarReservasDia($("res-dia").value);
    carregarTodas(0);
  },
  visitantes: () => carregarVisitantes(0),
  numeros: () => {
    carregarNumerosHoje();
    carregarNumerosDia($("dia").value);
  },
};

function abaDoHash() {
  const nome = location.hash.slice(1);
  return ABAS.includes(nome) ? nome : null;
}

function ativarAba(nome, { focar = false } = {}) {
  if (nome !== "atendimento") fecharLeitor(); // a câmera não fica ligada fora do Atendimento
  for (const atual of ABAS) {
    const ativa = atual === nome;
    const aba = $(`aba-${atual}`);
    aba.setAttribute("aria-selected", String(ativa));
    aba.tabIndex = ativa ? 0 : -1;
    $(atual).hidden = !ativa;
  }
  // replaceState muda o hash sem rolar a página até o painel.
  if (location.hash !== `#${nome}`) history.replaceState(null, "", `#${nome}`);
  if (focar) $(`aba-${nome}`).focus();

  if (!abasAbertas.has(nome)) {
    abasAbertas.add(nome);
    AO_ABRIR[nome]?.();
  }
}

function ligarAbas() {
  const lista = $("abas");

  lista.addEventListener("click", (evento) => {
    const aba = evento.target.closest('[role="tab"]');
    if (!aba) return;
    evento.preventDefault();
    ativarAba(aba.dataset.aba, { focar: true });
  });

  lista.addEventListener("keydown", (evento) => {
    const aba = evento.target.closest('[role="tab"]');
    if (!aba) return;
    const indice = ABAS.indexOf(aba.dataset.aba);
    let destino;
    switch (evento.key) {
      case "ArrowRight": destino = ABAS[(indice + 1) % ABAS.length]; break;
      case "ArrowLeft": destino = ABAS[(indice - 1 + ABAS.length) % ABAS.length]; break;
      case "Home": destino = ABAS[0]; break;
      case "End": destino = ABAS[ABAS.length - 1]; break;
      case " ": destino = ABAS[indice]; break; // links não reagem a Espaço por padrão
      default: return;
    }
    evento.preventDefault();
    ativarAba(destino, { focar: true });
  });

  // Hash digitado ou link externo para uma aba. Ignora outros hashes (ex.: #conteudo do "pular").
  window.addEventListener("hashchange", () => {
    const nome = abaDoHash();
    if (nome) ativarAba(nome);
  });

  ativarAba(abaDoHash() || "atendimento");
}

/** Recarrega o que muda depois de check-in, check-out, registro ou saída. */
function atualizarDepoisDeAcao() {
  atualizarAgora();
  if (abasAbertas.has("numeros")) {
    carregarNumerosHoje();
    carregarNumerosDia($("dia").value);
  }
  if (abasAbertas.has("reservas")) {
    carregarReservasDia($("res-dia").value);
    carregarTodas(todasPagina);
  }
}

// =============================================================================
// Atendimento: ocupação ao vivo
// =============================================================================

const agora = { temporizador: null, buscando: false, pendente: false, primeira: true };

function ligarAgora() {
  // Não consulta a API com a aba do navegador escondida; ao voltar, atualiza na hora.
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) pararAgora();
    else comecarAgora();
  });
  comecarAgora();
}

function comecarAgora() {
  pararAgora();
  atualizarAgora();
  agora.temporizador = setInterval(atualizarAgora, INTERVALO_AGORA_MS);
}

function pararAgora() {
  if (agora.temporizador) clearInterval(agora.temporizador);
  agora.temporizador = null;
}

/** /controle/percentual vem de 0 a 100; garante que fique nesse intervalo. */
function normalizarPercentual(valor) {
  if (typeof valor !== "number" || Number.isNaN(valor)) return null;
  return Math.min(100, Math.max(0, valor));
}

async function atualizarAgora() {
  // Se já há uma consulta em andamento, faz outra logo depois (ex.: registro feito durante a consulta).
  if (agora.buscando) {
    agora.pendente = true;
    return;
  }
  agora.buscando = true;

  try {
    const [rOcupacao, rVagas, rPercentual] = await Promise.allSettled([
      api.ocupacao(),
      api.vagas(),
      api.percentual(),
    ]);

    const ocupacao = rOcupacao.status === "fulfilled" ? rOcupacao.value?.quantidade : null;
    const vagas = rVagas.status === "fulfilled" ? rVagas.value?.quantidade : null;
    let percentual = rPercentual.status === "fulfilled"
      ? normalizarPercentual(rPercentual.value?.percentual)
      : null;
    if (percentual === null && typeof ocupacao === "number" && typeof vagas === "number" && ocupacao + vagas > 0) {
      percentual = (ocupacao / (ocupacao + vagas)) * 100;
    }

    $("agora-ocupacao").textContent = typeof ocupacao === "number" ? formatarNumero(ocupacao) : "—";
    $("agora-vagas").textContent = typeof vagas === "number" ? formatarNumero(vagas) : "—";
    $("agora-percentual").textContent = percentual !== null ? formatarPercentual(percentual) : "—";

    const barra = $("agora-barra");
    const preenchimento = barra.querySelector(".barra__preenchimento");
    if (percentual !== null) {
      const arredondado = Math.round(percentual);
      barra.setAttribute("aria-valuenow", String(arredondado));
      barra.setAttribute("aria-valuetext", `${arredondado}% da capacidade ocupada`);
      preenchimento.style.width = `${percentual}%`;
    } else {
      barra.removeAttribute("aria-valuenow");
      barra.setAttribute("aria-valuetext", "Ocupação indisponível");
      preenchimento.style.width = "0";
    }

    // Aviso de lotação ao lado de "Registrar entrada". Não bloqueia: quem decide é o servidor (409).
    const lotado = vagas === 0
      ? "Sem vagas agora: a lagoa atingiu o limite de 50 pessoas ao mesmo tempo. O registro pode ser recusado."
      : "";
    const aviso = $("reg-lotado");
    if (aviso.textContent !== lotado) aviso.textContent = lotado;

    const erro = $("agora-erro");
    const tudoFalhou = [rOcupacao, rVagas, rPercentual].every((r) => r.status === "rejected");
    if (tudoFalhou) {
      erro.textContent = `Não foi possível carregar a ocupação agora. ${mensagemDoErro(rOcupacao.reason)}`;
      erro.hidden = false;
      $("agora-hora").textContent = "Sem atualização.";
    } else {
      erro.hidden = true;
      erro.textContent = "";
      $("agora-hora").textContent = `Atualizado às ${hora.format(new Date())}.`;
    }

    if (agora.primeira) {
      agora.primeira = false;
      $("agora-estado").remove();
    }
  } finally {
    agora.buscando = false;
    if (agora.pendente) {
      agora.pendente = false;
      atualizarAgora();
    }
  }
}

// =============================================================================
// Atendimento: buscar reserva, check-in e check-out
// =============================================================================

const busca = {};

function ligarBusca() {
  busca.form = $("form-busca");
  busca.campo = $("busca-codigo");
  busca.botao = $("busca-botao");
  busca.mensagem = $("busca-mensagem");
  busca.resultado = $("busca-resultado");

  busca.form.addEventListener("submit", (evento) => {
    evento.preventDefault();
    iniciarEnvio(busca.form, busca.mensagem);
    // Um leitor USB pode "digitar" o conteúdo inteiro do QR: se houver um código no meio, usa só ele.
    const digitado = busca.campo.value.trim();
    const codigo = extrairCodigo(digitado) || digitado;
    if (codigo !== digitado) busca.campo.value = codigo;
    if (exibirErrosValidacao(busca.form, busca.mensagem, codigo ? {} : { codigo: "Digite o código da reserva." })) return;
    buscarReserva(codigo);
  });
}

/**
 * Busca e mostra a reserva. Usado também depois de check-in/check-out (que não devolvem corpo).
 * Devolve a reserva, ou null se não achou ou deu erro (a mensagem já fica na tela).
 */
async function buscarReserva(codigo, { sucesso, destaque = false } = {}) {
  const liberar = ocupar(busca.botao, "Buscando…");
  busca.resultado.setAttribute("aria-busy", "true");
  try {
    const reserva = await api.buscarPorCodigo(codigo);
    mostrarReserva(reserva);
    mostrarMensagem(busca.mensagem, sucesso || "", "sucesso");
    if (sucesso && destaque) busca.mensagem.firstElementChild?.classList.add("mensagem--destaque");
    return reserva;
  } catch (erro) {
    busca.resultado.replaceChildren();
    const texto = erro?.status === 404
      ? `Reserva não encontrada. Confira o código ${codigo}.`
      : mensagemDoErro(erro);
    mostrarMensagem(busca.mensagem, texto, "erro");
    return null;
  } finally {
    liberar();
    busca.resultado.removeAttribute("aria-busy");
  }
}

function mostrarReserva(reserva) {
  const hoje = dataHoje();
  const ehHoje = reserva.data === hoje;
  const codigo = reserva.codigoReserva;
  const acoes = [];

  if (reserva.status === "CONFIRMADO") {
    if (ehHoje) acoes.push(botaoAcao("Fazer check-in", () => api.checkIn(codigo), "Check-in feito."));
    else acoes.push(el("p", { class: "nota" }, `O check-in só pode ser feito no dia da reserva (${formatarData(reserva.data)}).`));
  } else if (reserva.status === "CHECK_IN") {
    if (ehHoje) acoes.push(botaoAcao("Fazer check-out", () => api.checkOut(codigo), "Check-out feito."));
    else acoes.push(el("p", { class: "nota" }, `O check-out só pode ser feito no dia da reserva (${formatarData(reserva.data)}).`));
  } else if (reserva.status === "CANCELADO") {
    acoes.push(el("p", { class: "nota" }, "Esta reserva foi cancelada."));
  } else if (reserva.status === "FINALIZADO") {
    acoes.push(el("p", { class: "nota" }, "Esta visita já foi finalizada."));
  }

  const titulo = el("h3", { tabindex: "-1" }, "Reserva ", el("span", { class: "codigo" }, codigo || "—"));
  busca.resultado.replaceChildren(
    el("article", { class: "cartao", "aria-label": `Reserva ${codigo || ""}` },
      titulo,
      el("dl", { class: "detalhes" },
        el("dt", {}, "Visitante"), el("dd", {}, reserva.nomeVisitante || "—"),
        el("dt", {}, "Data"), el("dd", {}, `${formatarData(reserva.data)}${ehHoje ? " (hoje)" : ""}`),
        el("dt", {}, "Pessoas"), el("dd", {}, formatarNumero(reserva.quantidadePessoas)),
        el("dt", {}, "Status"), el("dd", {}, seloStatus(reserva.status))
      ),
      el("div", { class: "acoes" }, acoes)
    )
  );
  return titulo;

  function botaoAcao(texto, executar, sucesso) {
    return el("button", {
      type: "button",
      class: "botao",
      onclick: async (evento) => {
        const liberar = ocupar(evento.currentTarget, "Registrando…");
        try {
          await executar();
          await buscarReserva(codigo, { sucesso });
          busca.resultado.querySelector("h3")?.focus();
          atualizarDepoisDeAcao();
        } catch (erro) {
          liberar();
          mostrarMensagem(busca.mensagem, mensagemDoErro(erro), "erro");
        }
      },
    }, texto);
  }
}

/** Leva o código para a busca da aba Atendimento (onde ficam check-in e check-out). */
async function abrirNaBusca(codigo) {
  ativarAba("atendimento");
  busca.campo.value = codigo;
  iniciarEnvio(busca.form, busca.mensagem);
  await buscarReserva(codigo);
  const titulo = busca.resultado.querySelector("h3");
  if (titulo) {
    titulo.scrollIntoView({ block: "center" });
    titulo.focus();
  } else {
    busca.campo.focus();
  }
}

function botaoAbrir(codigo) {
  if (!textoValido(codigo)) return null;
  return el("button", {
    type: "button",
    class: "botao-link",
    "aria-label": `Abrir a reserva ${codigo} no atendimento`,
    onclick: () => abrirNaBusca(codigo),
  }, "Abrir");
}

// =============================================================================
// Atendimento: leitor de QR code
// O QR só preenche o código. Busca e check-in são as mesmas chamadas da busca manual.
// =============================================================================

const leitor = {
  fluxo: null,          // MediaStream da câmera
  pararLaco: null,      // para o requestAnimationFrame
  abertura: 0,          // descarta aberturas que terminaram depois de fechar
  ultimoTexto: "",      // evita repetir o aviso do mesmo QR não reconhecido
  devolverFoco: true,   // ao fechar sem ler, o foco volta ao botão "Ler QR code"
};

const MENSAGENS_CAMERA = {
  inseguro: "A câmera só funciona em endereço seguro: https, ou localhost/127.0.0.1 no próprio computador. "
    + "Digite o código, use um leitor USB ou escolha uma foto do QR.",
  "sem-suporte": "Este navegador não dá acesso à câmera. Digite o código ou escolha uma foto do QR.",
  negada: "O acesso à câmera foi negado. Para liberar, toque no ícone de câmera (ou de cadeado) na barra de endereço, "
    + "permita a câmera para este site e tente de novo. Enquanto isso, digite o código ou escolha uma foto do QR.",
  "sem-camera": "Não encontramos nenhuma câmera neste aparelho. Digite o código ou escolha uma foto do QR.",
  ocupada: "A câmera está sendo usada por outro aplicativo ou aba. Feche-o e tente de novo, ou digite o código.",
  "sem-decodificador": "Não foi possível carregar o leitor de QR code. Recarregue a página ou digite o código.",
  desconhecido: "Não foi possível abrir a câmera. Digite o código ou escolha uma foto do QR.",
};

function ligarLeitor() {
  const auto = $("qr-auto");
  auto.checked = lerPreferenciaAuto();
  auto.addEventListener("change", () => salvarPreferenciaAuto(auto.checked));

  $("qr-abrir").addEventListener("click", abrirLeitor);
  $("qr-fechar").addEventListener("click", () => fecharLeitor());
  $("qr-dialogo").addEventListener("close", aoFecharDialogo); // Fechar, Esc ou fecharLeitor()
  $("qr-foto").addEventListener("change", lerDaFoto);

  // Câmera nunca fica ligada em segundo plano.
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) fecharLeitor();
  });
  window.addEventListener("pagehide", () => fecharLeitor());
}

function lerPreferenciaAuto() {
  try {
    return sessionStorage.getItem(CHAVES.checkinAuto) === "1";
  } catch {
    return false;
  }
}

function salvarPreferenciaAuto(ligado) {
  try {
    if (ligado) sessionStorage.setItem(CHAVES.checkinAuto, "1");
    else sessionStorage.removeItem(CHAVES.checkinAuto);
  } catch {
    // Sem armazenamento: a opção vale só até recarregar.
  }
}

function resumir(texto, limite = 120) {
  const limpo = String(texto ?? "").replace(/\s+/g, " ").trim();
  return limpo.length > limite ? `${limpo.slice(0, limite)}…` : limpo;
}

function mostrarErroLeitor(tipo) {
  mostrarMensagem(busca.mensagem, MENSAGENS_CAMERA[tipo] || MENSAGENS_CAMERA.desconhecido, "erro");
  busca.campo.focus();
}

async function abrirLeitor() {
  const motivo = motivoSemCamera();
  if (motivo) {
    mostrarErroLeitor(motivo);
    return;
  }

  const dialogo = $("qr-dialogo");
  const estado = $("qr-estado");
  const video = $("qr-video");
  const abertura = ++leitor.abertura;

  leitor.ultimoTexto = "";
  leitor.devolverFoco = true;
  mostrarMensagem(busca.mensagem, "");
  estado.textContent = "Abrindo a câmera…";
  dialogo.showModal();
  $("qr-fechar").focus();

  const [rFluxo, rDecodificador] = await Promise.allSettled([abrirCamera(), obterDecodificador()]);

  // Fechou (Esc, Fechar, troca de aba) enquanto a câmera abria: solta a câmera e sai.
  if (abertura !== leitor.abertura || !dialogo.open) {
    if (rFluxo.status === "fulfilled") pararCamera(rFluxo.value);
    return;
  }
  if (rFluxo.status === "rejected") {
    fecharLeitor({ devolverFoco: false });
    mostrarErroLeitor(tipoErroCamera(rFluxo.reason));
    return;
  }
  if (rDecodificador.status === "rejected") {
    pararCamera(rFluxo.value);
    fecharLeitor({ devolverFoco: false });
    mostrarErroLeitor("sem-decodificador");
    return;
  }

  leitor.fluxo = rFluxo.value;
  video.srcObject = leitor.fluxo;
  try {
    await video.play();
  } catch {
    // Vídeo mudo com autoplay costuma tocar sozinho; o laço espera os quadros chegarem.
  }
  if (abertura !== leitor.abertura) return;

  estado.textContent = "Aponte a câmera para o QR code da reserva.";
  leitor.pararLaco = iniciarLeitura(video, rDecodificador.value, aoLerTexto);
}

/** Chamado a cada QR decodificado pela câmera. Devolve true para parar a leitura. */
function aoLerTexto(texto) {
  const codigo = extrairCodigo(texto);
  if (!codigo) {
    if (texto !== leitor.ultimoTexto) {
      leitor.ultimoTexto = texto;
      $("qr-estado").textContent =
        `QR não reconhecido. Texto lido: "${resumir(texto)}". Aponte para o QR code da reserva.`;
    }
    return false; // continua lendo
  }
  // Reconheceu: para a câmera antes de qualquer coisa (evita leitura dupla).
  fecharLeitor({ devolverFoco: false });
  usarCodigoLido(codigo);
  return true;
}

function encerrarCamera() {
  leitor.pararLaco?.();
  leitor.pararLaco = null;
  pararCamera(leitor.fluxo);
  leitor.fluxo = null;
  const video = $("qr-video");
  if (video) video.srcObject = null;
}

/** Fecha o leitor e solta a câmera. Seguro de chamar a qualquer momento. */
function fecharLeitor({ devolverFoco = true } = {}) {
  leitor.abertura += 1; // cancela uma abertura ainda em andamento
  encerrarCamera();
  const dialogo = $("qr-dialogo");
  if (dialogo?.open) {
    leitor.devolverFoco = devolverFoco;
    dialogo.close(); // dispara "close" → aoFecharDialogo
  }
}

function aoFecharDialogo() {
  leitor.abertura += 1;
  encerrarCamera();
  if (leitor.devolverFoco) $("qr-abrir").focus();
  leitor.devolverFoco = true;
}

/** Código vindo do QR (câmera ou foto): preenche o campo e faz a mesma busca da busca manual. */
async function usarCodigoLido(codigo) {
  busca.campo.value = codigo;
  iniciarEnvio(busca.form, busca.mensagem);

  const reserva = await buscarReserva(codigo);
  if (!reserva) {
    busca.campo.focus(); // 404 mostra "Reserva não encontrada" e não faz check-in
    return;
  }

  const automatico = $("qr-auto").checked;
  if (automatico && reserva.status === "CONFIRMADO" && reserva.data === dataHoje()) {
    await checkInAutomatico(reserva, codigo);
  }

  const titulo = busca.resultado.querySelector("h3");
  if (titulo) {
    titulo.scrollIntoView({ block: "center" });
    titulo.focus();
  }
}

async function checkInAutomatico(reserva, codigoLido) {
  const codigo = reserva.codigoReserva || codigoLido;
  const botoes = [...busca.resultado.querySelectorAll("button")];
  botoes.forEach((botao) => { botao.disabled = true; });
  mostrarMensagem(busca.mensagem, "Fazendo o check-in automático…", "info");

  try {
    await api.checkIn(codigo);
    const quem = reserva.nomeVisitante ? `${reserva.nomeVisitante}, ` : "";
    await buscarReserva(codigo, {
      sucesso: `Check-in automático feito: ${quem}${plural(reserva.quantidadePessoas ?? 0, "pessoa", "pessoas")} (reserva ${codigo}).`,
      destaque: true,
    });
    atualizarDepoisDeAcao();
  } catch (erro) {
    botoes.forEach((botao) => { botao.disabled = false; });
    mostrarMensagem(busca.mensagem, `O check-in automático não foi feito. ${mensagemDoErro(erro)}`, "erro");
  }
}

async function lerDaFoto(evento) {
  const entrada = evento.currentTarget;
  const arquivo = entrada.files?.[0];
  if (!arquivo) return;

  iniciarEnvio(busca.form, busca.mensagem);
  mostrarMensagem(busca.mensagem, "Lendo a foto…", "info");
  try {
    const texto = await lerFoto(arquivo);
    if (!texto) {
      mostrarMensagem(busca.mensagem,
        "Não encontramos um QR code nessa foto. Tente outra, mais de perto e com boa luz, ou digite o código.", "erro");
      return;
    }
    const codigo = extrairCodigo(texto);
    if (!codigo) {
      mostrarMensagem(busca.mensagem,
        `QR não reconhecido. Texto lido: "${resumir(texto)}". Ele não traz um código de reserva.`, "erro");
      return;
    }
    mostrarMensagem(busca.mensagem, "");
    await usarCodigoLido(codigo);
  } catch {
    mostrarMensagem(busca.mensagem, "Não foi possível ler a foto. Tente outra imagem ou digite o código.", "erro");
  } finally {
    entrada.value = ""; // permite escolher a mesma foto de novo
  }
}

// =============================================================================
// Atendimento: registro local (entrada sem reserva) e saída
// =============================================================================

function lerRegistros() {
  try {
    const lista = JSON.parse(sessionStorage.getItem(CHAVES.registros));
    return Array.isArray(lista) ? lista : [];
  } catch {
    return [];
  }
}

function salvarRegistros(lista) {
  try {
    sessionStorage.setItem(CHAVES.registros, JSON.stringify(lista));
  } catch {
    // Sem armazenamento: a lista só não sobrevive a um recarregamento.
  }
}

function marcarSaida(codigo) {
  const lista = lerRegistros();
  const item = lista.find((r) => r.codigoRegistro === codigo);
  if (item) {
    item.status = "FINALIZADO";
    salvarRegistros(lista);
  }
}

function ligarRegistro() {
  const form = $("form-registro");
  const nome = $("reg-nome");
  const quantidade = $("reg-quantidade");
  const botao = $("reg-botao");
  const mensagem = $("registro-mensagem");

  form.addEventListener("submit", async (evento) => {
    evento.preventDefault();
    iniciarEnvio(form, mensagem);

    const nomeResponsavel = nome.value.trim().replace(/\s+/g, " ");
    const qtd = Number(quantidade.value);
    const erros = {};
    if (!nomeResponsavel) erros.nomeResponsavel = "Informe o nome do responsável.";
    if (!Number.isInteger(qtd) || qtd < 1 || qtd > 50) erros.quantidadePessoas = "Informe de 1 a 50 pessoas.";
    if (exibirErrosValidacao(form, mensagem, erros)) return;

    const liberar = ocupar(botao, "Registrando…");
    try {
      const registro = await api.registrarLocal(nomeResponsavel, qtd);
      const lista = lerRegistros();
      lista.unshift({
        codigoRegistro: registro?.codigoRegistro,
        nomeResponsavel: registro?.nomeResponsavel ?? nomeResponsavel,
        quantidadePessoas: registro?.quantidadePessoas ?? qtd,
        data: registro?.data,
        status: registro?.status || "ATIVO",
      });
      salvarRegistros(lista);
      renderizarRegistros();
      form.reset();
      quantidade.value = "1";
      mostrarMensagem(mensagem, `Entrada registrada. Código: ${registro?.codigoRegistro || "—"}.`, "sucesso");
      atualizarDepoisDeAcao();
    } catch (erro) {
      tratarErroFormulario(form, mensagem, erro); // 409 (sem vagas, por exemplo) mostra o motivo do servidor
    } finally {
      liberar();
    }
  });

  // Saída por código digitado (para registros feitos em outra aba ou aparelho).
  const formSaida = $("form-saida");
  const campoSaida = $("saida-codigo");
  const botaoSaida = $("saida-botao");
  formSaida.addEventListener("submit", async (evento) => {
    evento.preventDefault();
    iniciarEnvio(formSaida, mensagem);
    const codigo = campoSaida.value.trim();
    if (exibirErrosValidacao(formSaida, mensagem, codigo ? {} : { codigo: "Digite o código do registro." })) return;
    const liberar = ocupar(botaoSaida, "Registrando…");
    try {
      await api.registrarSaida(codigo);
      marcarSaida(codigo);
      renderizarRegistros();
      formSaida.reset();
      mostrarMensagem(mensagem, `Saída registrada para o código ${codigo}.`, "sucesso");
      atualizarDepoisDeAcao();
    } catch (erro) {
      tratarErroFormulario(formSaida, mensagem, erro);
    } finally {
      liberar();
    }
  });

  renderizarRegistros();
}

function renderizarRegistros() {
  const alvo = $("registros");
  const mensagem = $("registro-mensagem");
  const lista = lerRegistros();

  if (lista.length === 0) {
    alvo.replaceChildren(el("p", { class: "vazio" }, "Nenhum registro feito nesta aba do navegador ainda."));
    return;
  }

  alvo.replaceChildren(
    el("ul", { class: "lista-itens", "aria-labelledby": "titulo-registros" },
      lista.map((registro) => {
        const ativo = registro.status === "ATIVO";
        return el("li", { class: "item" },
          el("div", {},
            el("p", { class: "item__titulo codigo" }, registro.codigoRegistro || "—"),
            el("p", { class: "item__meta" },
              el("span", {}, registro.nomeResponsavel || "—"),
              el("span", {}, plural(registro.quantidadePessoas ?? 0, "pessoa", "pessoas")),
              seloStatus(registro.status, TEXTO_REGISTRO)
            )
          ),
          ativo
            ? el("div", { class: "acoes" },
                el("button", {
                  type: "button",
                  class: "botao botao--pequeno botao--contorno",
                  "aria-label": `Registrar saída do código ${registro.codigoRegistro}`,
                  onclick: async (evento) => {
                    const liberar = ocupar(evento.currentTarget, "Registrando…");
                    try {
                      await api.registrarSaida(registro.codigoRegistro);
                      marcarSaida(registro.codigoRegistro);
                      renderizarRegistros();
                      mostrarMensagem(mensagem, `Saída registrada para o código ${registro.codigoRegistro}.`, "sucesso");
                      $("titulo-registros").focus();
                      atualizarDepoisDeAcao();
                    } catch (erro) {
                      liberar();
                      mostrarMensagem(mensagem, mensagemDoErro(erro), "erro");
                    }
                  },
                }, "Registrar saída")
              )
            : null
        );
      })
    )
  );
}

// =============================================================================
// Reservas: por data e todas (paginado)
// =============================================================================

function ligarReservas() {
  const campo = $("res-dia");
  campo.value = dataHoje();
  campo.addEventListener("change", () => {
    if (campo.value) carregarReservasDia(campo.value);
  });
  $("form-res-dia").addEventListener("submit", (evento) => evento.preventDefault());
}

let consultaReservasDia = 0;

async function carregarReservasDia(data) {
  if (!data) return;
  const id = ++consultaReservasDia;
  const alvo = $("agendamentos");
  alvo.setAttribute("aria-busy", "true");
  alvo.replaceChildren(el("p", { class: "carregando", role: "status" }, "Carregando reservas…"));

  try {
    const lista = (await api.agendamentosPorData(data)) ?? [];
    if (id !== consultaReservasDia) return;

    if (!Array.isArray(lista) || lista.length === 0) {
      alvo.replaceChildren(el("p", { class: "vazio" }, `Nenhuma reserva para ${formatarData(data)}.`));
      return;
    }

    const pessoas = lista
      .filter((r) => r.status !== "CANCELADO")
      .reduce((soma, r) => soma + (r.quantidadePessoas || 0), 0);

    alvo.replaceChildren(
      el("div", { class: "tabela-rolagem", tabindex: "0", role: "region", "aria-label": "Tabela de reservas da data" },
        el("table", { class: "tabela" },
          el("caption", {},
            `Reservas de ${formatarData(data)}: ${plural(lista.length, "reserva", "reservas")}, `
            + `${plural(pessoas, "pessoa", "pessoas")} sem contar as canceladas`
          ),
          el("thead", {},
            el("tr", {},
              el("th", { scope: "col" }, "Código"),
              el("th", { scope: "col" }, "Visitante"),
              el("th", { scope: "col" }, "Pessoas"),
              el("th", { scope: "col" }, "Status"),
              el("th", { scope: "col" }, el("span", { class: "visualmente-oculto" }, "Ações"))
            )
          ),
          el("tbody", {},
            lista.map((r) =>
              el("tr", {},
                el("th", { scope: "row", class: "codigo" }, r.codigoReserva || "—"),
                el("td", {}, r.nomeVisitante || "—"),
                el("td", {}, formatarNumero(r.quantidadePessoas)),
                el("td", {}, seloStatus(r.status)),
                el("td", {}, botaoAbrir(r.codigoReserva))
              )
            )
          )
        )
      )
    );
  } catch (erro) {
    if (id !== consultaReservasDia) return;
    alvo.replaceChildren(el("p", { class: "mensagem mensagem--erro", role: "alert" }, `Não foi possível carregar as reservas. ${mensagemDoErro(erro)}`));
  } finally {
    if (id === consultaReservasDia) alvo.removeAttribute("aria-busy");
  }
}

let todasPagina = 0;
let consultaTodas = 0;

async function carregarTodas(pagina) {
  const id = ++consultaTodas;
  const alvo = $("todas");
  const paginacao = $("todas-paginacao");
  todasPagina = pagina;

  alvo.setAttribute("aria-busy", "true");
  alvo.replaceChildren(el("p", { class: "carregando", role: "status" }, "Carregando reservas…"));

  try {
    const resultado = await api.listarAgendamentos(pagina, TAMANHO_PAGINA);
    if (id !== consultaTodas) return;
    const lista = resultado?.content ?? [];

    // Página ficou vazia (ex.: dados mudaram): volta uma.
    if (lista.length === 0 && pagina > 0) {
      carregarTodas(pagina - 1);
      return;
    }

    if (lista.length === 0) {
      alvo.replaceChildren(el("p", { class: "vazio" }, "Nenhuma reserva feita ainda."));
    } else {
      const total = resultado?.totalElements ?? lista.length;
      alvo.replaceChildren(
        el("div", { class: "tabela-rolagem", tabindex: "0", role: "region", "aria-label": "Tabela de todas as reservas" },
          el("table", { class: "tabela" },
            el("caption", {}, `${plural(total, "reserva", "reservas")} no total`),
            el("thead", {},
              el("tr", {},
                el("th", { scope: "col" }, "Código"),
                el("th", { scope: "col" }, "Data"),
                el("th", { scope: "col" }, "Pessoas"),
                el("th", { scope: "col" }, "Status"),
                el("th", { scope: "col" }, el("span", { class: "visualmente-oculto" }, "Ações"))
              )
            ),
            el("tbody", {},
              lista.map((r) =>
                el("tr", {},
                  el("th", { scope: "row", class: "codigo" }, r.codigoReserva || "—"),
                  el("td", {}, formatarData(r.data)),
                  el("td", {}, formatarNumero(r.quantidadePessoas)),
                  el("td", {}, seloStatus(r.status)),
                  el("td", {}, botaoAbrir(r.codigoReserva))
                )
              )
            )
          )
        )
      );
    }
    renderizarPaginacao(paginacao, resultado, (nova) => {
      carregarTodas(nova);
      $("titulo-todas").focus();
    });
  } catch (erro) {
    if (id !== consultaTodas) return;
    alvo.replaceChildren(
      el("p", { class: "mensagem mensagem--erro", role: "alert" }, `Não foi possível carregar as reservas. ${mensagemDoErro(erro)}`)
    );
    paginacao.hidden = true;
  } finally {
    if (id === consultaTodas) alvo.removeAttribute("aria-busy");
  }
}

// =============================================================================
// Visitantes: lista paginada, só consulta, com filtro na página carregada
// =============================================================================

let consultaVisitantes = 0;
let linhasVisitantes = []; // { linha: <tr>, texto: "nome email" sem acentos }

/** Minúsculas e sem acentos, para o filtro achar "joao" em "João". */
function normalizar(texto) {
  return String(texto ?? "").normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase().trim();
}

function ligarVisitantes() {
  $("vis-filtro").addEventListener("input", aplicarFiltroVisitantes);
  $("form-vis-filtro").addEventListener("submit", (evento) => evento.preventDefault());
}

async function carregarVisitantes(pagina) {
  const id = ++consultaVisitantes;
  const alvo = $("vis-lista");
  const paginacao = $("vis-paginacao");

  linhasVisitantes = [];
  $("vis-contagem").textContent = "";
  alvo.setAttribute("aria-busy", "true");
  alvo.replaceChildren(el("p", { class: "carregando", role: "status" }, "Carregando visitantes…"));

  try {
    const resultado = await api.listarVisitantes(pagina, TAMANHO_PAGINA);
    if (id !== consultaVisitantes) return;
    const lista = resultado?.content ?? [];

    if (lista.length === 0 && pagina > 0) {
      carregarVisitantes(pagina - 1);
      return;
    }

    if (lista.length === 0) {
      alvo.replaceChildren(el("p", { class: "vazio" }, "Nenhum visitante cadastrado ainda."));
    } else {
      linhasVisitantes = lista.map((v) => ({
        linha: el("tr", {},
          el("th", { scope: "row" }, v.nome || "—"),
          el("td", {}, v.email || "—")
        ),
        texto: normalizar(`${v.nome || ""} ${v.email || ""}`),
      }));
      const total = resultado?.totalElements ?? lista.length;
      alvo.replaceChildren(
        el("div", { class: "tabela-rolagem", id: "vis-tabela", tabindex: "0", role: "region", "aria-label": "Tabela de visitantes" },
          el("table", { class: "tabela" },
            el("caption", {}, plural(total, "visitante cadastrado", "visitantes cadastrados")),
            el("thead", {},
              el("tr", {},
                el("th", { scope: "col" }, "Nome"),
                el("th", { scope: "col" }, "E-mail")
              )
            ),
            el("tbody", {}, linhasVisitantes.map((item) => item.linha))
          )
        ),
        el("p", { class: "vazio", id: "vis-nenhum", hidden: true })
      );
      aplicarFiltroVisitantes();
    }
    renderizarPaginacao(paginacao, resultado, (nova) => {
      carregarVisitantes(nova);
      $("titulo-visitantes").focus();
    });
  } catch (erro) {
    if (id !== consultaVisitantes) return;
    // 403 traz "Você não tem permissão para acessar este recurso." (do servidor ou o padrão).
    alvo.replaceChildren(
      el("p", { class: "mensagem mensagem--erro", role: "alert" }, `Não foi possível carregar os visitantes. ${mensagemDoErro(erro)}`)
    );
    paginacao.hidden = true;
  } finally {
    if (id === consultaVisitantes) alvo.removeAttribute("aria-busy");
  }
}

function aplicarFiltroVisitantes() {
  const contagem = $("vis-contagem");
  if (linhasVisitantes.length === 0) {
    contagem.textContent = "";
    return;
  }

  const termoOriginal = $("vis-filtro").value.trim();
  const termo = normalizar(termoOriginal);
  let visiveis = 0;
  for (const { linha, texto } of linhasVisitantes) {
    const mostrar = !termo || texto.includes(termo);
    linha.hidden = !mostrar;
    if (mostrar) visiveis += 1;
  }

  const vazio = visiveis === 0;
  $("vis-tabela").hidden = vazio;
  const nenhum = $("vis-nenhum");
  nenhum.hidden = !vazio;
  nenhum.textContent = vazio ? `Nenhum visitante desta página tem "${termoOriginal}" no nome ou no e-mail.` : "";

  contagem.textContent = termo
    ? `Mostrando ${visiveis} de ${linhasVisitantes.length} visitantes desta página.`
    : "";
}

// =============================================================================
// Números: hoje e dia escolhido
// =============================================================================

function ligarNumeros() {
  const campo = $("dia");
  campo.value = dataHoje();
  campo.addEventListener("change", () => {
    if (campo.value) carregarNumerosDia(campo.value);
  });
  $("form-dia").addEventListener("submit", (evento) => evento.preventDefault());
}

// Rótulos de cada bloco: os dois usam os mesmos campos da API, mas contam coisas diferentes.
const ROTULOS_HOJE = ["Entradas registradas hoje", "Vagas restantes hoje", "Ocupação de hoje"];
const ROTULOS_DIA = ["Pessoas com reserva no dia", "Vagas para reserva no dia", "Ocupação reservada do dia"];

function blocoNumeros(dados, [rotuloPessoas, rotuloVagas, rotuloOcupacao]) {
  return el("dl", { class: "numeros" },
    el("div", {}, el("dt", {}, rotuloPessoas), el("dd", {}, formatarNumero(dados?.quantidadePessoas))),
    el("div", {}, el("dt", {}, rotuloVagas), el("dd", {}, formatarNumero(dados?.vagasRestantes))),
    el("div", {}, el("dt", {}, rotuloOcupacao), el("dd", {}, formatarPercentual(dados?.percentualOcupacao)))
  );
}

const consultasNumeros = new Map(); // id do alvo → número da última consulta

/** Mostra "Carregando…" (sem os valores antigos) e depois os números; ignora respostas atrasadas. */
async function preencherNumeros(alvo, buscar, rotulos) {
  const id = (consultasNumeros.get(alvo.id) ?? 0) + 1;
  consultasNumeros.set(alvo.id, id);
  const atual = () => consultasNumeros.get(alvo.id) === id;

  alvo.setAttribute("aria-busy", "true");
  alvo.replaceChildren(el("p", { class: "carregando", role: "status" }, "Carregando…"));
  try {
    const dados = await buscar();
    if (!atual()) return;
    alvo.replaceChildren(blocoNumeros(dados, rotulos));
  } catch (erro) {
    if (!atual()) return;
    alvo.replaceChildren(el("p", { class: "mensagem mensagem--erro", role: "alert" }, `Não foi possível carregar os números. ${mensagemDoErro(erro)}`));
  } finally {
    if (atual()) alvo.removeAttribute("aria-busy");
  }
}

function carregarNumerosHoje() {
  preencherNumeros($("numeros-hoje"), () => api.estatisticasHoje(), ROTULOS_HOJE);
}

function carregarNumerosDia(data) {
  if (!data) return;
  $("titulo-dia").textContent = `Dia escolhido: ${formatarData(data)}`;
  preencherNumeros($("numeros-dia"), () => api.estatisticasData(data), ROTULOS_DIA);
}

// Início: no fim do arquivo, depois de todas as declarações (let/const) usadas pela página.
montarLayout();
iniciar();
