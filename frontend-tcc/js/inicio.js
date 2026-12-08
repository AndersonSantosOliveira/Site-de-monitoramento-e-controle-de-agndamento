// Página inicial: textos institucionais e ocupação ao vivo.

import { api } from "./api.js";
import { montarLayout, carregarInstitucional, el, textoValido, textoOuMarcador, partesDoTexto } from "./layout.js";

const INTERVALO_MS = 60 * 1000;
const numero = new Intl.NumberFormat("pt-BR");
const porcentagem = new Intl.NumberFormat("pt-BR", { style: "percent", maximumFractionDigits: 0 });
const hora = new Intl.DateTimeFormat("pt-BR", { hour: "2-digit", minute: "2-digit" });

montarLayout();
carregarTextos();
iniciarOcupacao();

// Textos -----------------------------------------------------------------------

/**
 * Primeira frase do texto do servidor (até o primeiro ".", "!", "?" ou "…" seguido de espaço ou fim).
 * Sem pontuação, fica o primeiro parágrafo inteiro. O texto não é reescrito, só cortado.
 */
function primeiraFrase(texto) {
  if (!textoValido(texto)) return "";
  const linha = (partesDoTexto(texto)[0] || "").replace(/\s+/g, " ");
  const frase = /^.+?[.!?…](?=\s|$)/.exec(linha);
  return frase ? frase[0] : linha;
}

/** "Antes de vir": título e só a primeira frase (o texto completo fica em a-lagoa.html). */
function preencherResumo(alvo, secao) {
  alvo.replaceChildren(
    el("h3", {}, textoOuMarcador(secao?.titulo)),
    el("p", {}, textoOuMarcador(primeiraFrase(secao?.conteudo)))
  );
  alvo.removeAttribute("aria-busy");
}

function mostrarFalha(alvo) {
  alvo.replaceChildren(el("p", { class: "mensagem-erro" }, "Não foi possível carregar este texto agora."));
  alvo.removeAttribute("aria-busy");
}

async function carregarTextos() {
  const orientacoes = document.getElementById("orientacoes");
  const informacoes = document.getElementById("informacoes");

  try {
    const dados = await carregarInstitucional();
    preencherResumo(orientacoes, dados?.orientacoesVisitantes);
    preencherResumo(informacoes, dados?.informacoesResponseDto);
  } catch {
    [orientacoes, informacoes].forEach(mostrarFalha);
  }
}

// Ocupação ao vivo -------------------------------------------------------------

/** /controle/percentual vem de 0 a 100; garante que fique nesse intervalo. */
function normalizarPercentual(valor) {
  if (typeof valor !== "number" || Number.isNaN(valor)) return null;
  return Math.min(100, Math.max(0, valor));
}

function iniciarOcupacao() {
  const campoOcupacao = document.getElementById("agora-ocupacao");
  const campoVagas = document.getElementById("agora-vagas");
  const campoPercentual = document.getElementById("agora-percentual");
  const campoHora = document.getElementById("agora-hora");
  const campoErro = document.getElementById("agora-erro");
  const barra = document.getElementById("agora-barra");
  const preenchimento = barra.querySelector(".barra__preenchimento");

  let temporizador = null;
  let buscando = false;

  async function atualizar() {
    if (buscando) return;
    buscando = true;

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

    // Se só o percentual falhar, calcula a partir dos outros dois.
    if (percentual === null && typeof ocupacao === "number" && typeof vagas === "number" && ocupacao + vagas > 0) {
      percentual = (ocupacao / (ocupacao + vagas)) * 100;
    }

    campoOcupacao.textContent = typeof ocupacao === "number" ? numero.format(ocupacao) : "—";
    campoVagas.textContent = typeof vagas === "number" ? numero.format(vagas) : "—";

    if (percentual !== null) {
      const arredondado = Math.round(percentual);
      campoPercentual.textContent = porcentagem.format(percentual / 100);
      barra.setAttribute("aria-valuenow", String(arredondado));
      barra.setAttribute("aria-valuetext", `${arredondado}% da capacidade ocupada`);
      preenchimento.style.width = `${percentual}%`;
    } else {
      campoPercentual.textContent = "—";
      barra.removeAttribute("aria-valuenow");
      barra.setAttribute("aria-valuetext", "Ocupação indisponível");
      preenchimento.style.width = "0";
    }

    const tudoFalhou = [rOcupacao, rVagas, rPercentual].every((r) => r.status === "rejected");
    if (tudoFalhou) {
      campoErro.textContent = rOcupacao.reason?.mensagem || "Não foi possível carregar a ocupação agora.";
      campoErro.hidden = false;
      campoHora.textContent = "Sem atualização";
    } else {
      campoErro.hidden = true;
      campoErro.textContent = "";
      campoHora.textContent = `Atualizado às ${hora.format(new Date())}`;
    }

    buscando = false;
  }

  function comecar() {
    parar();
    atualizar();
    temporizador = setInterval(atualizar, INTERVALO_MS);
  }

  function parar() {
    if (temporizador) clearInterval(temporizador);
    temporizador = null;
  }

  // Não consulta a API com a aba escondida; ao voltar, atualiza na hora.
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) parar();
    else comecar();
  });

  comecar();
}
