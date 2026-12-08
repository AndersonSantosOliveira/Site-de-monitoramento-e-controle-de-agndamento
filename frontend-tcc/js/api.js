// Todas as chamadas à API passam por aqui.
// requisicao() é a função única de chamada; o objeto `api` traz um atalho por rota.

import { API_URL, TAMANHO_PAGINA } from "./config.js";
import { obterToken, limparSessao, irParaEntrar } from "./auth.js";

export const MENSAGEM_PADRAO = "Algo deu errado. Tente novamente em instantes.";
const MENSAGEM_REDE = "Não foi possível falar com o servidor";
const MENSAGEM_SESSAO = "Sua sessão terminou. Entre de novo para continuar.";

// Mensagens usadas quando a API não manda "erro". Status fora da lista usa MENSAGEM_PADRAO.
const PADRAO_POR_STATUS = Object.freeze({
  400: "Confira os dados informados e tente de novo.",
  401: "E-mail ou senha inválidos.",
  403: "Você não tem permissão para acessar este recurso.",
  404: "Não encontramos o que você procurou.",
  409: "Não foi possível concluir porque já existe um registro igual ou há um conflito.",
  500: "Erro inesperado no servidor. Tente novamente em instantes.",
});

/** Mensagem padrão em português para um status HTTP. */
function mensagemPadraoDoStatus(status) {
  return PADRAO_POR_STATUS[status] || MENSAGEM_PADRAO;
}

export class ApiError extends Error {
  /**
   * @param {number} status  código HTTP (0 em falha de rede)
   * @param {string} mensagem texto pronto para mostrar ao usuário
   * @param {Object<string,string>} campos erros por campo (400 de validação)
   */
  constructor(status, mensagem, campos = {}) {
    super(mensagem);
    this.name = "ApiError";
    this.status = status;
    this.mensagem = mensagem;
    this.campos = campos;
  }
}

function textoValido(valor) {
  return typeof valor === "string" && valor.trim() !== "";
}

/**
 * Extrai a mensagem e os erros por campo de um corpo de erro.
 * Usa só "erro" (mensagem geral) e "mensagens" (objeto campo -> mensagem).
 * "error" e "message" do Spring são ignorados de propósito: vêm em inglês ou são técnicos.
 * Sem "erro", usa o texto padrão recebido.
 */
function extrairErro(corpo, padrao = MENSAGEM_PADRAO) {
  const campos = {};
  let mensagem = "";

  if (corpo && typeof corpo === "object") {
    if (textoValido(corpo.erro)) mensagem = corpo.erro;

    const mensagens = corpo.mensagens;
    if (mensagens && typeof mensagens === "object" && !Array.isArray(mensagens)) {
      for (const [campo, texto] of Object.entries(mensagens)) {
        if (textoValido(texto)) campos[campo] = texto;
      }
    }
  }

  return { mensagem: mensagem || padrao, campos };
}

function montarUrl(caminho, query) {
  const url = new URL(API_URL + caminho);
  if (query) {
    for (const [chave, valor] of Object.entries(query)) {
      if (valor !== undefined && valor !== null && valor !== "") {
        url.searchParams.set(chave, String(valor));
      }
    }
  }
  return url;
}

// Lê o corpo sem quebrar quando vier vazio (check-in, check-out, saída, exclusão) ou não for JSON.
async function lerCorpo(resposta) {
  const texto = await resposta.text();
  if (!texto) return null;
  try {
    return JSON.parse(texto);
  } catch {
    return texto;
  }
}

/**
 * Função única de chamada à API.
 * @param {string} caminho ex.: "/agendamento/meus"
 * @param {object} [opcoes]
 * @param {string} [opcoes.metodo="GET"]
 * @param {any}    [opcoes.corpo]            enviado como JSON
 * @param {object} [opcoes.query]            parâmetros da URL
 * @param {boolean}[opcoes.autenticar=true]  envia o token, se houver
 * @param {boolean}[opcoes.redirecionar401=true] em 401, limpa a sessão e vai para entrar.html
 * @param {AbortSignal} [opcoes.sinal]
 * @returns {Promise<any>} corpo da resposta (null quando vazio)
 */
export async function requisicao(caminho, opcoes = {}) {
  const {
    metodo = "GET",
    corpo,
    query,
    autenticar = true,
    redirecionar401 = true,
    sinal,
  } = opcoes;

  const headers = { Accept: "application/json" };
  if (corpo !== undefined) headers["Content-Type"] = "application/json";

  if (autenticar) {
    const token = obterToken();
    if (token) headers.Authorization = `Bearer ${token}`;
  }

  let resposta;
  try {
    resposta = await fetch(montarUrl(caminho, query), {
      method: metodo,
      headers,
      body: corpo !== undefined ? JSON.stringify(corpo) : undefined,
      signal: sinal,
    });
  } catch (erro) {
    if (erro && erro.name === "AbortError") throw erro;
    throw new ApiError(0, MENSAGEM_REDE);
  }

  const dados = await lerCorpo(resposta);
  if (resposta.ok) return dados;

  const { mensagem, campos } = extrairErro(dados, mensagemPadraoDoStatus(resposta.status));

  if (resposta.status === 401 && redirecionar401) {
    limparSessao();
    irParaEntrar(MENSAGEM_SESSAO);
    throw new ApiError(401, MENSAGEM_SESSAO, campos);
  }

  throw new ApiError(resposta.status, mensagem, campos);
}

// Atalhos ------------------------------------------------------------------

const seg = (valor) => encodeURIComponent(String(valor));
const pagina = (page = 0, size = TAMANHO_PAGINA) => ({ page, size });
const publico = { autenticar: false, redirecionar401: false };

export const api = {
  // Autenticação
  login: (login, senha) =>
    requisicao("/auth/login", { metodo: "POST", corpo: { login, senha }, ...publico }),
  me: () => requisicao("/auth/me"),

  // Público
  institucional: () => requisicao("/consultar/institucional", publico),
  ocupacao: () => requisicao("/controle/ocupacao", publico),
  vagas: () => requisicao("/controle/vagas", publico),
  percentual: () => requisicao("/controle/percentual", publico),
  estatisticasHoje: () => requisicao("/estatisticas/trafego/hoje", publico),
  estatisticasData: (data) => requisicao(`/estatisticas/data/${seg(data)}`, publico),
  disponibilidade: (data) => requisicao(`/estatisticas/disponibilidade/${seg(data)}`, publico),
  capacidade: (data, quantidadePessoas) =>
    requisicao("/agendamento/capacidade", { query: { data, quantidadePessoas }, ...publico }),
  cadastrarVisitante: ({ nome, email, telefone, senha }) =>
    requisicao("/visitantes", { metodo: "POST", corpo: { nome, email, telefone, senha }, ...publico }),

  // Turista
  criarAgendamento: (data, quantidadePessoas) =>
    requisicao("/agendamento", { metodo: "POST", corpo: { data, quantidadePessoas } }),
  meusAgendamentos: (page, size) => requisicao("/agendamento/meus", { query: pagina(page, size) }),
  cancelarAgendamento: (id) => requisicao(`/agendamento/${seg(id)}/cancelar`, { metodo: "PUT" }),
  atualizarNomeVisitante: (id, nome) =>
    requisicao(`/visitantes/${seg(id)}`, { metodo: "PUT", corpo: { nome } }),

  // Equipe (colaborador e administrador)
  buscarPorCodigo: (codigo) => requisicao(`/admin/codigo/${seg(codigo)}`),
  checkIn: (codigo) => requisicao(`/admin/check-in/${seg(codigo)}`, { metodo: "PUT" }),
  checkOut: (codigo) => requisicao(`/admin/check-out/${seg(codigo)}`, { metodo: "PUT" }),
  registrarLocal: (nomeResponsavel, quantidadePessoas) =>
    requisicao("/admin/registro", { metodo: "POST", corpo: { nomeResponsavel, quantidadePessoas } }),
  registrarSaida: (codigo) => requisicao(`/admin/registro/${seg(codigo)}/saida`, { metodo: "PUT" }),
  listarAgendamentos: (page, size) => requisicao("/agendamento", { query: pagina(page, size) }),
  agendamentosPorData: (data) => requisicao(`/agendamento/data/${seg(data)}`),
  listarVisitantes: (page, size) => requisicao("/visitantes", { query: pagina(page, size) }),

  // Somente administrador
  listarFuncionarios: (page, size) => requisicao("/funcionarios", { query: pagina(page, size) }),
  criarFuncionario: ({ nome, email, senha }) =>
    requisicao("/funcionarios", { metodo: "POST", corpo: { nome, email, senha } }),
  atualizarFuncionario: (id, { nome, email, senha }) => {
    const corpo = { nome, email };
    if (textoValido(senha)) corpo.senha = senha; // senha só vai se preenchida
    return requisicao(`/funcionarios/${seg(id)}`, { metodo: "PUT", corpo });
  },
  excluirFuncionario: (id) => requisicao(`/funcionarios/${seg(id)}`, { metodo: "DELETE" }),
};
