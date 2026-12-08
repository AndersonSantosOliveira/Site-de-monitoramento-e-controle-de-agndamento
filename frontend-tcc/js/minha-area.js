// Minha área (somente turista): dados, edição do nome e reservas.

import { api } from "./api.js";
import { PERFIS, carregarPerfil } from "./auth.js";
import {
  montarLayout, protegerPagina, el, dataHoje, formatarData, formatarDataExtenso, formatarTelefone,
  plural, seloStatus, textoValido, validarNomePessoa, iniciarEnvio, exibirErrosValidacao,
  tratarErroFormulario, mostrarMensagem, mensagemDoErro, ocupar, confirmar, renderizarPaginacao,
  atualizarNomeCabecalho,
} from "./layout.js";

const TAMANHO = 10;


async function iniciar() {
  const perfil = await protegerPagina(PERFIS.TURISTA);
  if (!perfil) return;

  mostrarDados(perfil);
  ligarEdicaoNome(perfil);
  carregarReservas(0);
}

// Dados -------------------------------------------------------------------------

function mostrarDados(perfil) {
  document.getElementById("dado-nome").textContent = textoValido(perfil.nome) ? perfil.nome : "—";
  document.getElementById("dado-email").textContent = perfil.email || "—";
  document.getElementById("dado-telefone").textContent = perfil.telefone ? formatarTelefone(perfil.telefone) : "—";
}

function ligarEdicaoNome(perfil) {
  const botaoEditar = document.getElementById("editar-nome");
  const form = document.getElementById("form-nome");
  const campo = document.getElementById("novo-nome");
  const botaoSalvar = document.getElementById("salvar-nome");
  const mensagem = document.getElementById("nome-mensagem");

  const abrir = (aberto) => {
    form.hidden = !aberto;
    botaoEditar.setAttribute("aria-expanded", String(aberto));
    if (aberto) {
      iniciarEnvio(form, mensagem);
      campo.value = perfil.nome || "";
      campo.focus();
    } else {
      botaoEditar.focus();
    }
  };

  botaoEditar.addEventListener("click", () => abrir(form.hidden));
  document.getElementById("cancelar-nome").addEventListener("click", () => abrir(false));

  form.addEventListener("submit", async (evento) => {
    evento.preventDefault();
    iniciarEnvio(form, mensagem);

    const nome = campo.value.trim().replace(/\s+/g, " ");
    const erros = {};
    if (!nome) erros.nome = "Informe seu nome.";
    else if (!validarNomePessoa(nome)) erros.nome = "Use só letras e espaços, sem números ou símbolos.";
    if (exibirErrosValidacao(form, mensagem, erros)) return;

    const liberar = ocupar(botaoSalvar, "Salvando…");
    try {
      const resposta = await api.atualizarNomeVisitante(perfil.idPerfil, nome);
      perfil.nome = textoValido(resposta?.nome) ? resposta.nome : nome;
      mostrarDados(perfil);
      atualizarNomeCabecalho(perfil.nome);
      carregarPerfil({ forcar: true }).catch(() => {}); // atualiza a cópia guardada
      liberar();
      abrir(false);
      mostrarMensagem(mensagem, "Nome atualizado.", "sucesso");
    } catch (erro) {
      liberar();
      tratarErroFormulario(form, mensagem, erro);
    }
  });
}

// Reservas ----------------------------------------------------------------------

let paginaAtual = 0;

function podeCancelar(reserva) {
  return reserva.status === "CONFIRMADO" && typeof reserva.data === "string" && reserva.data > dataHoje();
}

function itemReserva(reserva) {
  const acoes = [];
  if (podeCancelar(reserva)) {
    acoes.push(el("button", {
      type: "button",
      class: "botao botao--pequeno botao--contorno",
      "aria-label": `Cancelar a reserva ${reserva.codigoReserva || ""} de ${formatarData(reserva.data)}`,
      onclick: (evento) => cancelar(reserva, evento.currentTarget),
    }, "Cancelar"));
  } else if (reserva.status === "CONFIRMADO" && reserva.data === dataHoje()) {
    acoes.push(el("p", { class: "nota" }, "A visita é hoje: não dá mais para cancelar."));
  }

  return el("li", { class: "item" },
    el("div", {},
      el("p", { class: "item__titulo" }, formatarDataExtenso(reserva.data)),
      el("p", { class: "item__meta" },
        el("span", {}, "Código ", el("span", { class: "codigo" }, reserva.codigoReserva || "—")),
        el("span", {}, plural(reserva.quantidadePessoas ?? 0, "pessoa", "pessoas")),
        seloStatus(reserva.status)
      )
    ),
    acoes.length ? el("div", { class: "acoes" }, acoes) : null
  );
}

async function carregarReservas(pagina) {
  const alvo = document.getElementById("reservas");
  const paginacao = document.getElementById("reservas-paginacao");
  paginaAtual = pagina;

  alvo.setAttribute("aria-busy", "true");
  alvo.replaceChildren(el("p", { class: "carregando", role: "status" }, "Carregando suas reservas…"));

  try {
    const resultado = await api.meusAgendamentos(pagina, TAMANHO);
    const reservas = resultado?.content ?? [];

    // Página ficou vazia (ex.: depois de mudanças): volta uma.
    if (reservas.length === 0 && pagina > 0) {
      carregarReservas(pagina - 1);
      return;
    }

    if (reservas.length === 0) {
      alvo.replaceChildren(
        el("p", { class: "vazio" }, "Você ainda não tem reservas. Que tal agendar a primeira visita?")
      );
    } else {
      alvo.replaceChildren(el("ul", { class: "lista-itens" }, reservas.map(itemReserva)));
    }
    renderizarPaginacao(paginacao, resultado, (nova) => {
      carregarReservas(nova);
      document.getElementById("titulo-reservas").focus();
    });
  } catch (erro) {
    alvo.replaceChildren(
      el("p", { class: "mensagem mensagem--erro", role: "alert" }, `Não foi possível carregar suas reservas. ${mensagemDoErro(erro)}`)
    );
    paginacao.hidden = true;
  } finally {
    alvo.removeAttribute("aria-busy");
  }
}

async function cancelar(reserva, botao) {
  const mensagem = document.getElementById("reservas-mensagem");
  mostrarMensagem(mensagem, "");

  const ok = await confirmar({
    titulo: "Cancelar esta reserva?",
    texto: `Reserva ${reserva.codigoReserva || ""} para ${formatarDataExtenso(reserva.data)}, `
      + `${plural(reserva.quantidadePessoas ?? 0, "pessoa", "pessoas")}. Depois de cancelada, ela não volta.`,
    confirmar: "Cancelar reserva",
    cancelar: "Manter reserva",
    perigo: true,
  });
  if (!ok) return;

  const liberar = ocupar(botao, "Cancelando…");
  try {
    await api.cancelarAgendamento(reserva.id);
    mostrarMensagem(mensagem, `Reserva de ${formatarData(reserva.data)} cancelada.`, "sucesso");
    await carregarReservas(paginaAtual);
    document.getElementById("titulo-reservas").focus();
  } catch (erro) {
    liberar();
    mostrarMensagem(mensagem, mensagemDoErro(erro), "erro"); // 409 traz o motivo do servidor
  }
}

// Início: no fim do arquivo, depois de todas as declarações (let/const) usadas pela página.
montarLayout();
iniciar();
