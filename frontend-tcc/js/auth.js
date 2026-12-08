// Token, perfil do usuário e proteção das páginas.

import { CHAVES } from "./config.js";
import { api, ApiError } from "./api.js";

export const PERFIS = Object.freeze({
  TURISTA: "TURISTA",
  COLABORADOR: "COLABORADOR",
  ADMINISTRADOR: "ADMINISTRADOR",
});

const MARGEM_EXPIRACAO_MS = 30 * 1000; // considera vencido 30 s antes, para não falhar no meio da ação

// Armazenamento seguro (o navegador pode bloquear o storage) ---------------

function ler(storage, chave) {
  try { return storage.getItem(chave); } catch { return null; }
}
function gravar(storage, chave, valor) {
  try { storage.setItem(chave, valor); } catch { /* sem armazenamento: segue sem guardar */ }
}
function remover(storage, chave) {
  try { storage.removeItem(chave); } catch { /* nada a fazer */ }
}

// Token --------------------------------------------------------------------

function lerPayload(token) {
  try {
    const parte = token.split(".")[1];
    const base64 = parte.replace(/-/g, "+").replace(/_/g, "/");
    const binario = atob(base64.padEnd(base64.length + ((4 - (base64.length % 4)) % 4), "="));
    const bytes = Uint8Array.from(binario, (c) => c.charCodeAt(0));
    return JSON.parse(new TextDecoder().decode(bytes));
  } catch {
    return null;
  }
}

/** true se o token não puder ser lido ou já tiver vencido. Sem "exp", confia no servidor (401). */
function tokenExpirado(token) {
  const payload = lerPayload(token);
  if (!payload) return true;
  if (typeof payload.exp !== "number") return false;
  return Date.now() >= payload.exp * 1000 - MARGEM_EXPIRACAO_MS;
}

function salvarToken(token) {
  gravar(localStorage, CHAVES.token, token);
}

/** Devolve o token válido ou null. Se estiver vencido, limpa a sessão. */
export function obterToken() {
  const token = ler(localStorage, CHAVES.token);
  if (!token) return null;
  if (tokenExpirado(token)) {
    limparSessao();
    return null;
  }
  return token;
}

export function estaLogado() {
  return obterToken() !== null;
}

/** Limpa token, perfil, códigos de registro local e a opção de check-in automático do painel. */
export function limparSessao() {
  remover(localStorage, CHAVES.token);
  remover(localStorage, CHAVES.perfil);
  remover(sessionStorage, CHAVES.registros);
  remover(sessionStorage, CHAVES.checkinAuto); // a próxima pessoa que entrar começa com a opção desligada
}

// Perfil -------------------------------------------------------------------

/** Perfil guardado (cópia do último /auth/me), sem chamar a API. Útil para o cabeçalho. */
export function perfilSalvo() {
  if (!estaLogado()) return null;
  try {
    return JSON.parse(ler(localStorage, CHAVES.perfil)) || null;
  } catch {
    return null;
  }
}

/**
 * Busca o perfil em /auth/me e guarda uma cópia.
 * Formato: { idUsuario, idPerfil, nome, email, telefone, perfil, ativo }
 */
export async function carregarPerfil({ forcar = false } = {}) {
  if (!estaLogado()) return null;
  if (!forcar) {
    const guardado = perfilSalvo();
    if (guardado) return guardado;
  }
  const perfil = await api.me();
  gravar(localStorage, CHAVES.perfil, JSON.stringify(perfil));
  return perfil;
}

/** Página inicial de cada perfil depois de entrar. */
export function paginaInicialDoPerfil(perfil) {
  return perfil === PERFIS.TURISTA ? "minha-area.html" : "painel.html";
}

// Aviso de uma vez (mensagem levada para a próxima página) -----------------

function definirAviso(texto) {
  gravar(sessionStorage, CHAVES.aviso, texto);
}

/** Lê e apaga o aviso pendente. Mostrar sempre com textContent. */
export function consumirAviso() {
  const texto = ler(sessionStorage, CHAVES.aviso);
  remover(sessionStorage, CHAVES.aviso);
  return texto;
}

// Navegação ----------------------------------------------------------------

function paginaAtual() {
  return location.pathname.split("/").pop() || "index.html";
}

/** Leva para entrar.html, guardando a página atual para voltar depois do login. */
export function irParaEntrar(aviso) {
  if (aviso) definirAviso(aviso);
  const atual = paginaAtual();
  if (atual === "entrar.html") return;
  // Guarda só um ?data=AAAA-MM-DD (ex.: agendar.html vindo da disponibilidade); outros parâmetros são descartados.
  const data = new URLSearchParams(location.search).get("data");
  const destino = data && /^\d{4}-\d{2}-\d{2}$/.test(data) ? `${atual}?data=${data}` : atual;
  location.href = `entrar.html?volta=${encodeURIComponent(destino)}`;
}

/**
 * Página para onde ir depois do login: o ?volta= (só arquivos .html locais, com no máximo ?data=AAAA-MM-DD)
 * ou a inicial do perfil.
 */
export function destinoAposLogin(perfil) {
  const volta = new URLSearchParams(location.search).get("volta");
  if (volta && /^[\w-]+\.html(\?data=\d{4}-\d{2}-\d{2})?$/.test(volta) && !volta.startsWith("entrar.html")) return volta;
  return paginaInicialDoPerfil(perfil);
}

// Ações --------------------------------------------------------------------

/** Faz login, guarda o token e devolve o perfil. Erros chegam como ApiError. */
export async function entrar(login, senha) {
  limparSessao();
  const resposta = await api.login(login, senha);
  if (!resposta || !textoOk(resposta.token)) {
    throw new ApiError(500, "O servidor não devolveu o acesso. Tente de novo.");
  }
  salvarToken(resposta.token);
  // null aqui quer dizer que o token já nasceu "vencido" para o navegador: relógio do computador errado.
  const perfil = await carregarPerfil({ forcar: true });
  if (!perfil) {
    throw new ApiError(500, "Não foi possível concluir o login. Confira a data e a hora do seu computador.");
  }
  return perfil;
}

function textoOk(valor) {
  return typeof valor === "string" && valor !== "";
}

/**
 * Cadastra o turista e entra automaticamente, indo para agendar.html.
 * Erros do cadastro (400, 409...) são lançados para o formulário mostrar.
 * Se só o login automático falhar, vai para entrar.html com aviso.
 */
export async function cadastrarTurista(dados) {
  await api.cadastrarVisitante(dados);
  try {
    await entrar(dados.email, dados.senha);
  } catch {
    limparSessao();
    definirAviso("Cadastro feito. Entre com seu e-mail e senha.");
    location.href = "entrar.html";
    return;
  }
  location.href = "agendar.html";
}

/** Sai da conta: limpa token, perfil e códigos de registro local. */
export function sair(destino = "index.html") {
  limparSessao();
  location.href = destino;
}

/**
 * Protege uma página. Uso: const perfil = await exigirPerfil(PERFIS.TURISTA);
 * Sem argumentos, basta estar logado. Devolve o perfil ou null (quando redirecionou).
 * Falhas que não sejam 401 (ex.: rede) são lançadas para a página mostrar.
 */
export async function exigirPerfil(...permitidos) {
  if (!estaLogado()) {
    irParaEntrar("Entre na sua conta para continuar.");
    return null;
  }

  let perfil;
  try {
    perfil = await carregarPerfil({ forcar: true });
  } catch (erro) {
    if (erro instanceof ApiError && erro.status === 401) return null; // api.js já redirecionou
    throw erro;
  }

  if (permitidos.length > 0 && !permitidos.includes(perfil.perfil)) {
    definirAviso("Você não tem permissão para acessar aquela página.");
    location.href = paginaInicialDoPerfil(perfil.perfil);
    return null;
  }

  return perfil;
}
