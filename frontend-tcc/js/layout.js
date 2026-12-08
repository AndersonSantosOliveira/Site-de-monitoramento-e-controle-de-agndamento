// Cabeçalho, rodapé e utilitários compartilhados por todas as páginas.
// Tudo é montado com createElement/textContent: nada de innerHTML.

import { api, ApiError, MENSAGEM_PADRAO } from "./api.js";
import { perfilSalvo, sair, consumirAviso, exigirPerfil, PERFIS } from "./auth.js";
import { INFO } from "./config.js";

const TEXTO_A_PREENCHER = "[TEXTO A PREENCHER]";

const LINKS_PRINCIPAIS = [
  ["a-lagoa.html", "A Lagoa"],
  ["galeria.html", "Galeria"],
  ["disponibilidade.html", "Disponibilidade"],
  ["agendar.html", "Agendar visita"],
];

// =============================================================================
// DOM
// =============================================================================

/**
 * Cria um elemento. Filhos em texto viram nós de texto (seguros).
 * Atributos "on..." com função viram event listeners. false/null/undefined são ignorados.
 */
export function el(tag, atributos = {}, ...filhos) {
  const elemento = document.createElement(tag);
  for (const [nome, valor] of Object.entries(atributos)) {
    if (valor === false || valor === null || valor === undefined) continue;
    if (nome === "class") elemento.className = valor;
    else if (nome.startsWith("on") && typeof valor === "function") {
      elemento.addEventListener(nome.slice(2), valor);
    } else elemento.setAttribute(nome, valor === true ? "" : String(valor));
  }
  for (const filho of filhos.flat()) {
    if (filho === null || filho === undefined || filho === false) continue;
    elemento.append(filho instanceof Node ? filho : String(filho));
  }
  return elemento;
}

export function textoValido(valor) {
  return typeof valor === "string" && valor.trim() !== "";
}

/** Texto limpo ou o marcador [TEXTO A PREENCHER]. */
export function textoOuMarcador(valor) {
  return textoValido(valor) ? valor.trim() : TEXTO_A_PREENCHER;
}

/** Quebra um texto da API em parágrafos <p> (uma linha = um parágrafo). */
/** Divide o texto em parágrafos pela linha em branco (\n\n). Sem linha em branco: uma parte só. */
export function partesDoTexto(texto) {
  if (typeof texto !== "string") return [];
  return texto.split(/\r?\n[ \t]*\r?\n/).map((parte) => parte.trim()).filter(Boolean);
}

export function paragrafos(texto, vazio = TEXTO_A_PREENCHER) {
  const fragmento = document.createDocumentFragment();
  const partes = partesDoTexto(texto);
  if (partes.length === 0) partes.push(vazio);
  for (const parte of partes) fragmento.append(el("p", {}, parte));
  return fragmento;
}

function paginaAtual() {
  return location.pathname.split("/").pop() || "index.html";
}

// =============================================================================
// Formatação
// =============================================================================

const fmtNumero = new Intl.NumberFormat("pt-BR");
const fmtPercentual = new Intl.NumberFormat("pt-BR", { style: "percent", maximumFractionDigits: 0 });
const fmtExtenso = new Intl.DateTimeFormat("pt-BR", {
  weekday: "long", day: "numeric", month: "long", year: "numeric",
});

/** Data de hoje no fuso do computador, em yyyy-MM-dd. */
export function dataHoje() {
  const d = new Date();
  const mes = String(d.getMonth() + 1).padStart(2, "0");
  const dia = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${mes}-${dia}`;
}

/** Lê ?data=AAAA-MM-DD. Devolve a data se for real e de hoje em diante; senão, null. */
export function lerDataDaUrl(hoje) {
  const valor = new URLSearchParams(location.search).get("data");
  if (!valor || !/^\d{4}-\d{2}-\d{2}$/.test(valor)) return null;
  const [a, m, d] = valor.split("-").map(Number);
  const data = new Date(a, m - 1, d);
  const real = data.getFullYear() === a && data.getMonth() === m - 1 && data.getDate() === d;
  return real && valor >= hoje ? valor : null;
}

function partesData(iso) {
  return /^(\d{4})-(\d{2})-(\d{2})/.exec(typeof iso === "string" ? iso : "");
}

/** "2026-12-05" -> "05/12/2026" */
export function formatarData(iso) {
  const m = partesData(iso);
  return m ? `${m[3]}/${m[2]}/${m[1]}` : "—";
}

/** "2026-12-05" -> "sábado, 5 de dezembro de 2026" */
export function formatarDataExtenso(iso) {
  const m = partesData(iso);
  if (!m) return "—";
  return fmtExtenso.format(new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3])));
}

export function formatarNumero(valor) {
  return typeof valor === "number" && !Number.isNaN(valor) ? fmtNumero.format(valor) : "—";
}

/** Percentual de 0 a 100 (limitado) -> "32%" */
export function formatarPercentual(valor) {
  if (typeof valor !== "number" || Number.isNaN(valor)) return "—";
  return fmtPercentual.format(Math.min(100, Math.max(0, valor)) / 100);
}

/** plural(1, "vaga", "vagas") -> "1 vaga" */
export function plural(n, singular, pluralTexto) {
  return `${formatarNumero(n)} ${n === 1 ? singular : pluralTexto}`;
}

export function somenteDigitos(valor) {
  return String(valor ?? "").replace(/\D/g, "");
}

/** Máscara de telefone: (99) 99999-9999. Aceita digitação parcial. */
export function formatarTelefone(valor) {
  let d = somenteDigitos(valor);
  if (d.length > 11 && d.startsWith("55")) d = d.slice(2); // colou com +55
  d = d.slice(0, 11);
  if (d.length === 0) return "";
  if (d.length <= 2) return `(${d}`;
  if (d.length <= 7) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

// Status ---------------------------------------------------------------------

const STATUS_TEXTO = {
  CONFIRMADO: "Confirmada",
  CHECK_IN: "Check-in feito",
  CANCELADO: "Cancelada",
  FINALIZADO: "Finalizada",
  ATIVO: "Na lagoa",
};

/** Selo de status: sempre com texto, a cor só reforça. */
export function seloStatus(status, textos = STATUS_TEXTO) {
  const chave = String(status ?? "");
  const classe = chave.toLowerCase().replace(/_/g, "-");
  return el("span", { class: `status status--${classe}` }, textos[chave] || chave || "—");
}

// =============================================================================
// Mensagens, formulários e validação
// =============================================================================

export function mensagemDoErro(erro) {
  return erro instanceof ApiError ? erro.mensagem : MENSAGEM_PADRAO;
}

/**
 * Mostra uma mensagem dentro de um contêiner. tipo: "erro" (role=alert), "sucesso" ou "info" (role=status).
 * Texto vazio esconde o contêiner.
 */
export function mostrarMensagem(alvo, texto, tipo = "info") {
  if (!alvo) return;
  if (!texto) {
    alvo.replaceChildren();
    alvo.hidden = true;
    return;
  }
  alvo.hidden = false;
  alvo.replaceChildren(
    el("p", { class: `mensagem mensagem--${tipo}`, role: tipo === "erro" ? "alert" : "status" }, texto)
  );
}

/** Coloca (ou tira) a mensagem de erro de um campo. O <p> de erro tem id "<id do input>-erro". */
function definirErroCampo(input, mensagem) {
  const alvo = document.getElementById(`${input.id}-erro`);
  if (mensagem) input.setAttribute("aria-invalid", "true");
  else input.removeAttribute("aria-invalid");
  if (alvo) alvo.textContent = mensagem || "";
}

function limparErros(form) {
  form.querySelectorAll("[aria-invalid]").forEach((input) => definirErroCampo(input, ""));
}

/**
 * Aplica erros { nomeDoCampo: mensagem } aos inputs com esse name e foca o primeiro.
 * Devolve as mensagens sem campo correspondente.
 */
function aplicarErros(form, erros) {
  const sobras = [];
  let primeiro = null;
  for (const [nome, mensagem] of Object.entries(erros || {})) {
    const input = form.elements.namedItem(nome);
    if (input && input.id) {
      definirErroCampo(input, mensagem);
      if (!primeiro) primeiro = input;
    } else {
      sobras.push(mensagem);
    }
  }
  if (primeiro) primeiro.focus();
  return sobras;
}

/** Começo de todo envio: limpa erros de campo e a mensagem geral. */
export function iniciarEnvio(form, alvoMensagem) {
  limparErros(form);
  mostrarMensagem(alvoMensagem, "");
}

/** Erros de validação do front. Devolve true se havia erro (e já mostrou). */
export function exibirErrosValidacao(form, alvoMensagem, erros) {
  if (Object.keys(erros).length === 0) return false;
  aplicarErros(form, erros);
  mostrarMensagem(alvoMensagem, "Confira os campos destacados.", "erro");
  return true;
}

/** Erro vindo da API: mensagem geral + erros por campo (ApiError.campos). */
export function tratarErroFormulario(form, alvoMensagem, erro) {
  const campos = erro instanceof ApiError ? erro.campos : {};
  const sobras = aplicarErros(form, campos);
  mostrarMensagem(alvoMensagem, [mensagemDoErro(erro), ...sobras].join(" "), "erro");
}

/** Desabilita o botão com um texto de espera. Devolve a função que o libera. */
export function ocupar(botao, texto) {
  const original = botao.textContent;
  botao.disabled = true;
  botao.textContent = texto;
  return () => {
    botao.disabled = false;
    botao.textContent = original;
  };
}

// Regras (iguais às do back-end) ------------------------------------------------

const REGRAS_SENHA = [
  { texto: "De 8 a 20 caracteres", teste: (s) => s.length >= 8 && s.length <= 20 },
  { texto: "Uma letra maiúscula", teste: (s) => /[A-Z]/.test(s) },
  { texto: "Uma letra minúscula", teste: (s) => /[a-z]/.test(s) },
  { texto: "Um número", teste: (s) => /\d/.test(s) },
  { texto: "Um destes símbolos: @ $ ! % * ? &", teste: (s) => /[@$!%*?&]/.test(s) },
  {
    texto: "Só letras sem acento, números e esses símbolos (sem espaço)",
    teste: (s) => s.length > 0 && /^[A-Za-z\d@$!%*?&]+$/.test(s),
  },
];

export function validarSenha(senha) {
  return REGRAS_SENHA.every((regra) => regra.teste(senha));
}

export function validarEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/** Nome de turista: só letras (com acento) e espaços. */
export function validarNomePessoa(nome) {
  return textoValido(nome) && /^[A-Za-zÀ-ÿ ]+$/.test(nome);
}

/** Lista de requisitos da senha que acende conforme a pessoa digita. */
export function ligarRequisitosSenha(input, lista) {
  const itens = REGRAS_SENHA.map((regra) => {
    const estado = el("span", { class: "visualmente-oculto" });
    return { regra, estado, item: el("li", { class: "requisito" }, estado, regra.texto) };
  });
  lista.replaceChildren(...itens.map((i) => i.item));

  const atualizar = () => {
    for (const { regra, estado, item } of itens) {
      const ok = regra.teste(input.value);
      item.classList.toggle("requisito--ok", ok);
      estado.textContent = ok ? "Atendido: " : "Pendente: ";
    }
  };
  input.addEventListener("input", atualizar);
  atualizar();
  return atualizar;
}

/** Botão "Mostrar senha" (aria-pressed indica o estado). */
export function ligarMostrarSenha(botao, input) {
  botao.setAttribute("aria-pressed", "false");
  botao.setAttribute("aria-controls", input.id);
  botao.addEventListener("click", () => {
    const mostrar = input.type === "password";
    input.type = mostrar ? "text" : "password";
    botao.setAttribute("aria-pressed", String(mostrar));
  });
}

// =============================================================================
// Componentes
// =============================================================================

/** Paginação a partir de um Page do Spring. aoIr(numeroDaPagina) começa em 0. */
export function renderizarPaginacao(alvo, pagina, aoIr) {
  const total = pagina?.totalPages ?? 0;
  if (total <= 1) {
    alvo.replaceChildren();
    alvo.hidden = true;
    return;
  }
  const atual = pagina.number ?? 0;
  alvo.hidden = false;
  alvo.replaceChildren(
    el("button", {
      type: "button", class: "botao botao--pequeno botao--contorno",
      disabled: pagina.first, onclick: () => aoIr(atual - 1),
    }, "Anterior"),
    el("span", {}, `Página ${atual + 1} de ${total}`),
    el("button", {
      type: "button", class: "botao botao--pequeno botao--contorno",
      disabled: pagina.last, onclick: () => aoIr(atual + 1),
    }, "Próxima")
  );
}

let contadorDialogos = 0;

/** Pergunta de confirmação em <dialog>. Resolve true se a pessoa confirmar. */
export function confirmar({ titulo, texto, confirmar: textoConfirmar = "Confirmar", cancelar = "Voltar", perigo = false }) {
  return new Promise((resolve) => {
    const origem = document.activeElement;
    const idTitulo = `dialogo-titulo-${++contadorDialogos}`;
    let resultado = false;

    const botaoVoltar = el("button", { type: "button", class: "botao botao--contorno" }, cancelar);
    const botaoOk = el("button", { type: "button", class: perigo ? "botao botao--perigo" : "botao" }, textoConfirmar);
    const dialogo = el("dialog", { class: "dialogo", "aria-labelledby": idTitulo },
      el("h2", { id: idTitulo }, titulo),
      el("p", {}, texto),
      el("div", { class: "dialogo__acoes" }, botaoVoltar, botaoOk)
    );

    botaoVoltar.addEventListener("click", () => dialogo.close());
    botaoOk.addEventListener("click", () => {
      resultado = true;
      dialogo.close();
    });
    dialogo.addEventListener("close", () => {
      dialogo.remove();
      if (origem && document.contains(origem)) origem.focus();
      resolve(resultado);
    });

    document.body.append(dialogo);
    dialogo.showModal();
    botaoVoltar.focus();
  });
}

/**
 * Protege páginas logadas. A página tem #acesso (mensagem de "verificando") e #area (conteúdo, hidden).
 * Devolve o perfil ou null (redirecionou ou deu erro, que já fica na tela).
 */
export async function protegerPagina(...perfis) {
  const acesso = document.getElementById("acesso");
  const area = document.getElementById("area");
  try {
    const perfil = await exigirPerfil(...perfis);
    if (!perfil) return null;
    acesso?.remove();
    if (area) area.hidden = false;
    return perfil;
  } catch (erro) {
    mostrarMensagem(acesso, `${mensagemDoErro(erro)} Recarregue a página para tentar de novo.`, "erro");
    return null;
  }
}

// =============================================================================
// Textos institucionais (uma única chamada por página, compartilhada)
// =============================================================================

let institucionalPromessa = null;
export function carregarInstitucional() {
  if (!institucionalPromessa) {
    institucionalPromessa = api.institucional().catch((erro) => {
      institucionalPromessa = null; // permite tentar de novo depois
      throw erro;
    });
  }
  return institucionalPromessa;
}

// =============================================================================
// Cabeçalho e rodapé
// =============================================================================

function link(href, texto, atributos = {}) {
  const atual = paginaAtual() === href ? "page" : null;
  return el("a", { href, "aria-current": atual, ...atributos }, texto);
}

function criarPular() {
  return el("a", { class: "pular", href: "#conteudo" }, "Pular para o conteúdo");
}

function nomeExibido(perfil) {
  return textoValido(perfil?.nome) ? perfil.nome.trim() : perfil?.email || "";
}

function criarConta() {
  const lista = el("ul", { class: "conta" });
  const perfil = perfilSalvo();

  if (!perfil) {
    lista.append(
      el("li", {}, link("entrar.html", "Entrar")),
      el("li", {}, link("entrar.html#cadastro", "Cadastrar", { class: "botao botao--pequeno botao--contorno" }))
    );
    return lista;
  }

  const tipo = perfil.perfil;
  if (tipo === PERFIS.TURISTA) lista.append(el("li", {}, link("minha-area.html", "Minha área")));
  if (tipo === PERFIS.COLABORADOR || tipo === PERFIS.ADMINISTRADOR) {
    lista.append(el("li", {}, link("painel.html", "Painel")));
  }
  if (tipo === PERFIS.ADMINISTRADOR) {
    lista.append(el("li", {}, link("funcionarios.html", "Funcionários")));
  }

  const nome = nomeExibido(perfil);
  lista.append(
    el("li", { class: "conta__nome", title: nome },
      el("span", { class: "visualmente-oculto" }, "Conectado como "),
      nome
    ),
    el("li", {}, el("button", { type: "button", class: "botao-link", onclick: () => sair() }, "Sair"))
  );
  return lista;
}

/** Atualiza o nome mostrado no cabeçalho (ex.: depois de editar o nome). */
export function atualizarNomeCabecalho(nome) {
  const alvo = document.querySelector(".conta__nome");
  if (!alvo || !textoValido(nome)) return;
  alvo.title = nome;
  alvo.replaceChildren(el("span", { class: "visualmente-oculto" }, "Conectado como "), nome);
}

function criarCabecalho() {
  const botao = el("button", {
    type: "button",
    class: "menu-botao",
    "aria-expanded": "false",
    "aria-controls": "menu-principal",
  }, "Menu");

  const menu = el("div", { class: "menu", id: "menu-principal" },
    el("nav", { "aria-label": "Principal" },
      el("ul", { class: "menu__links" },
        LINKS_PRINCIPAIS.map(([href, texto]) => el("li", {}, link(href, texto)))
      )
    ),
    criarConta()
  );

  const cabecalho = el("header", { class: "topo" },
    el("div", { class: "container topo__barra" },
      el("a", { class: "marca", href: "index.html" },
        el("span", { class: "marca__nome" }, "Lagoa do Coroatá"),
        el("span", { class: "marca__local" }, "Cachoeira Grande · MA")
      ),
      botao,
      menu
    )
  );

  const alternar = (abrir) => {
    cabecalho.classList.toggle("topo--aberto", abrir);
    botao.setAttribute("aria-expanded", String(abrir));
    botao.textContent = abrir ? "Fechar" : "Menu";
  };

  botao.addEventListener("click", () => {
    alternar(botao.getAttribute("aria-expanded") !== "true");
  });

  cabecalho.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape" && botao.getAttribute("aria-expanded") === "true") {
      alternar(false);
      botao.focus();
    }
  });

  return cabecalho;
}

function criarRodape() {
  const ano = new Date().getFullYear();
  return el("footer", { class: "rodape" },
    el("div", { class: "container" },
      el("div", { class: "rodape__grade" },
        el("div", {},
          el("span", { class: "marca__nome" }, "Lagoa do Coroatá"),
          el("p", {}, "Cachoeira Grande · Maranhão")
        ),
        el("div", {},
          el("p", { class: "rodape__titulo" }, "Contato"),
          listaContato()
        ),
        el("div", {},
          el("p", { class: "rodape__titulo" }, "Privacidade"),
          el("p", {}, link("politica-privacidade.html", "Política de privacidade"))
        )
      ),
      el("div", { class: "rodape__base" },
        el("p", {}, `© ${ano} Lagoa do Coroatá`),
        el("p", { class: "rodape__aviso" }, INFO.avisoProjeto)
      )
    )
  );
}

function mostrarAvisoPendente(principal) {
  const aviso = consumirAviso();
  if (!aviso || !principal) return;
  principal.prepend(
    el("div", { class: "container" },
      el("p", { class: "aviso-pagina", role: "status" }, aviso)
    )
  );
}

/** Monta pular-link, cabeçalho e rodapé. Chamar uma vez em cada página. */
export function montarLayout() {
  const principal = document.querySelector("main");
  if (principal) {
    if (!principal.id) principal.id = "conteudo";
    if (!principal.hasAttribute("tabindex")) principal.setAttribute("tabindex", "-1");
  }

  const cabecalho = criarCabecalho();
  document.body.prepend(criarPular(), cabecalho);
  document.body.append(criarRodape());

  mostrarAvisoPendente(principal);
  preencherInformacoes();
}

/** Contato (rodapé e blocos com data-contato). WhatsApp só em texto; e-mail com mailto:. */
function listaContato() {
  return el("ul", { class: "contato" },
    el("li", {}, "WhatsApp: ", INFO.whatsapp),
    el("li", {}, "E-mail: ", el("a", { href: `mailto:${INFO.email}` }, INFO.email)),
    el("li", {}, "Atendimento: ", INFO.atendimento)
  );
}

/**
 * Dados do local escritos uma vez só (INFO, em config.js):
 * - data-info="chave": recebe o texto INFO[chave]; num <a data-info="email">, também o mailto:.
 * - data-contato: recebe a lista de contato.
 */
function preencherInformacoes() {
  document.querySelectorAll("[data-info]").forEach((alvo) => {
    const chave = alvo.dataset.info;
    if (!Object.hasOwn(INFO, chave)) return;
    alvo.textContent = INFO[chave];
    if (chave === "email" && alvo.tagName === "A") alvo.href = `mailto:${INFO.email}`;
  });
  document.querySelectorAll("[data-contato]").forEach((alvo) => {
    alvo.replaceChildren(listaContato());
  });
}
