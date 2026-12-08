// A Lagoa: os quatro blocos de /consultar/institucional.
// Os textos do servidor não são alterados. Quando o título do servidor repete o título da seção
// (ex.: "Sobre a Lagoa do Coroatá" sob "Sobre a lagoa"), mostra só o da seção.

import {
  montarLayout, carregarInstitucional, el, paragrafos, textoValido,
  mostrarMensagem, mensagemDoErro,
} from "./layout.js";

montarLayout();
carregar();

const BLOCOS = [
  { id: "bloco-sobre", chave: "sobreLagoaResponseDto", titulo: "sec-sobre" },
  { id: "bloco-orientacoes", chave: "orientacoesVisitantes", titulo: "sec-orientacoes" },
  { id: "bloco-avisos", chave: "avisosResponseDto", titulo: "sec-avisos", vazio: "Nenhum aviso no momento.", cartao: "cartao-avisos" },
  { id: "bloco-informacoes", chave: "informacoesResponseDto", titulo: "sec-informacoes" },
];

// Palavras que não contam na comparação de títulos.
const PALAVRAS_VAZIAS = new Set(["a", "o", "as", "os", "de", "da", "do", "das", "dos", "e", "para", "aos", "ao", "na", "no"]);

/** Palavras significativas, sem acento, minúsculas e no singular simples ("avisos" → "aviso"). */
function palavras(texto) {
  return String(texto ?? "")
    .normalize("NFD").replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((p) => p && !PALAVRAS_VAZIAS.has(p))
    .map((p) => (p.length > 3 && p.endsWith("s") ? p.slice(0, -1) : p));
}

/** Parecido = todas as palavras do título da seção aparecem no título do servidor. */
function tituloRepetido(tituloSecao, tituloServidor) {
  const secao = palavras(tituloSecao);
  const servidor = new Set(palavras(tituloServidor));
  return secao.length > 0 && secao.every((p) => servidor.has(p));
}

function preencher({ id, titulo, vazio, cartao }, secao) {
  const alvo = document.getElementById(id);
  const tituloSecao = document.getElementById(titulo)?.textContent;
  const filhos = [];
  if (textoValido(secao?.titulo) && !tituloRepetido(tituloSecao, secao.titulo)) {
    filhos.push(el("h3", {}, secao.titulo.trim()));
  }
  filhos.push(paragrafos(secao?.conteudo, vazio));
  alvo.replaceChildren(...filhos);
  alvo.removeAttribute("aria-busy");

  // Avisos: destaque suave só quando há conteúdo.
  if (cartao) {
    document.getElementById(cartao).classList.toggle("lagoa-cartao--aviso", textoValido(secao?.conteudo));
  }
}

async function carregar() {
  try {
    const dados = await carregarInstitucional();
    for (const bloco of BLOCOS) preencher(bloco, dados?.[bloco.chave]);
  } catch (erro) {
    mostrarMensagem(
      document.getElementById("lagoa-mensagem"),
      `Não foi possível carregar as informações da lagoa. ${mensagemDoErro(erro)}`,
      "erro"
    );
    for (const { id } of BLOCOS) {
      const alvo = document.getElementById(id);
      alvo.replaceChildren(el("p", { class: "nota" }, "Indisponível no momento."));
      alvo.removeAttribute("aria-busy");
    }
  }
}
