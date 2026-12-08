// Disponibilidade por data (pública, sem login).
//
// Privacidade: esta página usa SOMENTE /estatisticas/data/{data}, que devolve números agregados
// ({ data, quantidadePessoas, vagasRestantes, percentualOcupacao }). Nada de rotas da equipe,
// nada de nome, e-mail ou código de visitante.

import { api } from "./api.js";
import {
  montarLayout, el, dataHoje, formatarData, formatarDataExtenso, formatarNumero, formatarPercentual,
  iniciarEnvio, exibirErrosValidacao, mensagemDoErro, lerDataDaUrl,
} from "./layout.js";

const DIAS = 30;
const PARALELO = 4;
const POUCAS_VAGAS = 10;

const $ = (id) => document.getElementById(id);
const diaSemana = new Intl.DateTimeFormat("pt-BR", { weekday: "long" });
const hora = new Intl.DateTimeFormat("pt-BR", { hour: "2-digit", minute: "2-digit" });

/** Resultados já recebidos, por data (só sucessos; falhas são consultadas de novo). */
const memoria = new Map();

function iniciar() {
  const campo = $("disp-data");
  const hoje = dataHoje();
  campo.min = hoje;

  $("form-consulta").addEventListener("submit", (evento) => {
    evento.preventDefault();
    consultar(campo.value);
  });

  $("prox-atualizar").addEventListener("click", () => {
    memoria.clear();
    carregarProximos();
  });

  // ?data=AAAA-MM-DD abre já consultando essa data (se for válida e de hoje em diante)
  const inicial = lerDataDaUrl(hoje) || hoje;
  campo.value = inicial;
  consultar(inicial, { focar: false });
  carregarProximos();
}

// Datas ------------------------------------------------------------------------

function paraData(iso) {
  const [a, m, d] = iso.split("-").map(Number);
  return new Date(a, m - 1, d);
}

function paraIso(data) {
  const a = data.getFullYear();
  const m = String(data.getMonth() + 1).padStart(2, "0");
  const d = String(data.getDate()).padStart(2, "0");
  return `${a}-${m}-${d}`;
}

function somarDias(iso, n) {
  const data = paraData(iso);
  data.setDate(data.getDate() + n);
  return paraIso(data);
}

// Situação em palavras (a partir de vagasRestantes, que vem do servidor) --------

function situacao(dados) {
  const vagas = dados?.vagasRestantes;
  if (typeof vagas !== "number" || Number.isNaN(vagas)) return null;
  if (vagas <= 0) return { chave: "lotado", texto: "Lotado" };
  if (vagas <= POUCAS_VAGAS) return { chave: "poucas", texto: "Poucas vagas" };
  return { chave: "livre", texto: "Vagas disponíveis" };
}

function seloSituacao(dados) {
  const s = situacao(dados);
  if (!s) return el("span", {}, "—");
  return el("span", { class: `status status--${s.chave}` }, s.texto);
}

async function obter(data, { novo = false } = {}) {
  if (!novo && memoria.has(data)) return memoria.get(data);
  const dados = await api.estatisticasData(data);
  memoria.set(data, dados);
  return dados;
}

// Consulta de uma data ----------------------------------------------------------

let consultaAtual = 0;

async function consultar(data, { focar = true } = {}) {
  const form = $("form-consulta");
  const mensagem = $("disp-mensagem");
  const alvo = $("disp-resultado");
  const hoje = dataHoje();

  iniciarEnvio(form, mensagem);
  const erros = {};
  if (!data) erros.data = "Escolha uma data.";
  else if (!/^\d{4}-\d{2}-\d{2}$/.test(data)) erros.data = "Digite uma data válida.";
  else if (data < hoje) erros.data = "Escolha uma data a partir de hoje.";
  if (exibirErrosValidacao(form, mensagem, erros)) {
    alvo.replaceChildren();
    return;
  }

  const id = ++consultaAtual;
  marcarSelecionado(data);
  alvo.setAttribute("aria-busy", "true");
  alvo.replaceChildren(el("p", { class: "carregando", role: "status" }, `Consultando ${formatarData(data)}…`));

  try {
    const dados = await obter(data, { novo: true }); // a consulta direta sempre busca de novo
    if (id !== consultaAtual) return;
    alvo.replaceChildren(resultado(data, dados, hoje));
    atualizarLinha(data, dados); // mantém a lista coerente com o número mais novo
    if (focar) $("res-titulo").focus();
  } catch (erro) {
    if (id !== consultaAtual) return;
    alvo.replaceChildren(
      el("p", { class: "mensagem mensagem--erro", role: "alert" }, `Não foi possível consultar ${formatarData(data)}. ${mensagemDoErro(erro)}`)
    );
  } finally {
    if (id === consultaAtual) alvo.removeAttribute("aria-busy");
  }
}

function resultado(data, dados, hoje) {
  const s = situacao(dados);
  const lotado = s?.chave === "lotado";
  const percentual = typeof dados?.percentualOcupacao === "number" && !Number.isNaN(dados.percentualOcupacao)
    ? Math.min(100, Math.max(0, dados.percentualOcupacao))
    : null;

  const barra = el("div", {
    class: "barra barra--clara",
    role: "progressbar",
    "aria-label": "Ocupação das reservas na data",
    "aria-valuemin": "0",
    "aria-valuemax": "100",
    "aria-valuenow": percentual !== null ? String(Math.round(percentual)) : null,
    "aria-valuetext": percentual !== null ? `${Math.round(percentual)}% das vagas reservadas` : "Ocupação indisponível",
  }, el("span", { class: "barra__preenchimento" }));
  barra.firstChild.style.width = percentual !== null ? `${percentual}%` : "0";

  const acoes = lotado
    ? el("div", { class: "acoes" },
        el("button", { type: "button", class: "botao", disabled: true, "aria-describedby": "res-lotado" }, "Agendar para esta data"),
        el("p", { class: "nota", id: "res-lotado" }, "As reservas para este dia se esgotaram. Escolha outra data na lista abaixo.")
      )
    : el("div", { class: "acoes" },
        el("a", { class: "botao", href: `agendar.html?data=${encodeURIComponent(data)}` }, "Agendar para esta data")
      );

  return el("article", { class: "cartao", "aria-labelledby": "res-titulo" },
    el("h3", { id: "res-titulo", tabindex: "-1" }, `${formatarDataExtenso(data)} (${formatarData(data)})`),
    el("p", { class: "situacao" }, "Situação: ", seloSituacao(dados)),
    el("dl", { class: "numeros" },
      el("div", {}, el("dt", {}, "Pessoas com reserva na data"), el("dd", {}, formatarNumero(dados?.quantidadePessoas))),
      el("div", {}, el("dt", {}, "Vagas restantes"), el("dd", {}, formatarNumero(dados?.vagasRestantes))),
      el("div", {}, el("dt", {}, "Ocupação"), el("dd", {}, formatarPercentual(dados?.percentualOcupacao)))
    ),
    barra,
    data === hoje
      ? el("p", { class: "nota espaco-acima" },
          "Hoje também entram pessoas sem reserva; ",
          el("a", { href: "index.html#agora" }, "veja as vagas agora na página inicial"),
          "."
        )
      : null,
    el("div", { class: "espaco-acima" }, acoes)
  );
}

// Próximos 30 dias --------------------------------------------------------------

let geracao = 0;
const linhas = new Map(); // data → { celula, botao }

function marcarSelecionado(data) {
  for (const [dia, { botao }] of linhas) {
    if (dia === data) botao.setAttribute("aria-current", "date");
    else botao.removeAttribute("aria-current");
  }
}

function atualizarLinha(data, dados) {
  const linha = linhas.get(data);
  if (linha) linha.celula.replaceChildren(seloSituacao(dados));
}

async function carregarProximos() {
  const id = ++geracao;
  const alvo = $("prox-lista");
  const botaoAtualizar = $("prox-atualizar");
  const estado = $("prox-estado");
  const erro = $("prox-erro");

  const hoje = dataHoje();
  const datas = Array.from({ length: DIAS }, (_, i) => somarDias(hoje, i));

  erro.hidden = true;
  erro.textContent = "";
  estado.textContent = "Consultando os próximos 30 dias…";
  botaoAtualizar.disabled = true;
  alvo.setAttribute("aria-busy", "true");

  linhas.clear();
  const corpo = el("tbody", {},
    datas.map((data) => {
      const celula = el("td", {}, el("span", { class: "nota" }, "Consultando…"));
      const semana = diaSemana.format(paraData(data));
      const botao = el("button", {
        type: "button",
        class: "botao-link",
        "aria-label": `Ver detalhes de ${semana}, ${formatarData(data)}`,
        onclick: () => {
          $("disp-data").value = data;
          consultar(data);
        },
      }, formatarData(data));
      linhas.set(data, { celula, botao });
      return el("tr", {},
        el("th", { scope: "row" }, botao),
        el("td", {}, semana),
        celula
      );
    })
  );

  alvo.replaceChildren(
    el("div", { class: "tabela-rolagem", tabindex: "0", role: "region", "aria-label": "Situação dos próximos 30 dias" },
      el("table", { class: "tabela" },
        el("caption", {}, `Situação das reservas de ${formatarData(datas[0])} a ${formatarData(datas[datas.length - 1])}`),
        el("thead", {},
          el("tr", {},
            el("th", { scope: "col" }, "Data"),
            el("th", { scope: "col" }, "Dia da semana"),
            el("th", { scope: "col" }, "Situação")
          )
        ),
        corpo
      )
    )
  );
  marcarSelecionado($("disp-data").value);

  // No máximo PARALELO consultas ao mesmo tempo; a falha de um dia não derruba os outros.
  let proximo = 0;
  let falhas = 0;
  async function trabalhador() {
    while (proximo < datas.length) {
      const data = datas[proximo++];
      try {
        const dados = await obter(data);
        if (id !== geracao) return;
        atualizarLinha(data, dados);
      } catch {
        if (id !== geracao) return;
        falhas += 1;
        const linha = linhas.get(data);
        if (linha) linha.celula.replaceChildren("— (não foi possível consultar)");
      }
    }
  }
  await Promise.all(Array.from({ length: PARALELO }, trabalhador));
  if (id !== geracao) return;

  alvo.removeAttribute("aria-busy");
  botaoAtualizar.disabled = false;
  if (falhas > 0) {
    const dias = falhas === 1 ? "1 dia" : `${falhas} dias`;
    erro.textContent = `Não foi possível consultar ${dias} (marcados com —). Use "Atualizar" para tentar de novo.`;
    erro.hidden = false;
    estado.textContent = "";
  } else {
    estado.textContent = `Atualizado às ${hora.format(new Date())}.`;
  }
}

// Início: no fim do arquivo, depois de todas as declarações (let/const) usadas por iniciar().
montarLayout();
iniciar();
