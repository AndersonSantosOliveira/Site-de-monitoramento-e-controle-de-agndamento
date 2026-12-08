// Galeria: grade com filtro por local e foto ampliada em <dialog>.

import { FOTOS } from "./galeria-dados.js";
import { montarLayout, el, textoValido } from "./layout.js";

montarLayout();

const TODOS = "";
const filtros = document.getElementById("filtros");
const grade = document.getElementById("galeria");
const contagem = document.getElementById("galeria-contagem");

const dialogo = document.getElementById("ampliada");
const midia = document.getElementById("ampliada-midia");
const legenda = document.getElementById("ampliada-legenda");
const credito = document.getElementById("ampliada-credito");
const posicao = document.getElementById("ampliada-posicao");
const botaoAnterior = document.getElementById("ampliada-anterior");
const botaoProxima = document.getElementById("ampliada-proxima");

// Só entram itens com arquivo; os filtros saem dos locais dessas fotos (local sem foto não vira filtro).
const fotos = FOTOS
  .filter((foto) => textoValido(foto.arquivo))
  .map((foto, indice) => ({ ...foto, numero: indice + 1 }));
const locais = [...new Set(fotos.map((f) => f.local).filter(textoValido))];

let filtroAtual = TODOS;
let visiveis = fotos;
let indiceAberto = -1;
let botaoDeOrigem = null;

// Imagem -------------------------------------------------------------------------

/**
 * Na grade, o alt fica vazio: o nome do botão já descreve a foto (evita leitura dupla).
 * Na ampliação, o alt descreve a foto. width/height reais evitam salto de layout.
 * Só a primeira foto da lista carrega sem "lazy" (aparece logo ao abrir a página).
 */
function midiaDaFoto(foto, { ampliada = false } = {}) {
  return el("img", {
    src: foto.arquivo,
    alt: ampliada ? (foto.alt || foto.legenda) : "",
    width: foto.largura,
    height: foto.altura,
    loading: ampliada || foto.numero === 1 ? null : "lazy",
    decoding: "async",
  });
}

/** O crédito já vem pronto de INFO.creditoFotos (ex.: "Foto: Anderson"). */
function textoCredito(foto) {
  return textoValido(foto.credito) ? foto.credito.trim() : "";
}

// Filtros ----------------------------------------------------------------------

function renderizarFiltros() {
  const opcoes = [[TODOS, "Todos"], ...locais.map((l) => [l, l])];
  const botoes = opcoes.map(([valor, rotulo]) =>
    el("button", {
      type: "button",
      class: "filtro",
      "aria-pressed": String(valor === filtroAtual),
      onclick: () => {
        filtroAtual = valor;
        // Atualiza só o estado (sem recriar os botões, para o foco não se perder).
        botoes.forEach((b, i) => b.setAttribute("aria-pressed", String(opcoes[i][0] === filtroAtual)));
        renderizarGrade();
      },
    }, rotulo)
  );
  filtros.replaceChildren(...botoes);
}

// Grade -------------------------------------------------------------------------

function renderizarGrade() {
  visiveis = filtroAtual === TODOS ? fotos : fotos.filter((f) => f.local === filtroAtual);

  if (visiveis.length === 0) {
    grade.replaceChildren();
    contagem.textContent = "Nenhuma foto neste local ainda.";
    return;
  }

  contagem.textContent = filtroAtual === TODOS
    ? `${visiveis.length} ${visiveis.length === 1 ? "foto" : "fotos"}`
    : `${visiveis.length} ${visiveis.length === 1 ? "foto" : "fotos"} em ${filtroAtual}`;

  grade.replaceChildren(
    ...visiveis.map((foto, indice) =>
      el("li", {},
        el("figure", {},
          el("button", {
            type: "button",
            class: "galeria__abrir",
            "aria-label": `Ampliar foto: ${foto.alt || foto.legenda}`,
            onclick: (evento) => abrir(indice, evento.currentTarget),
          }, midiaDaFoto(foto)),
          el("figcaption", {},
            el("p", { class: "galeria__legenda" }, foto.legenda),
            el("p", { class: "galeria__credito" }, [textoCredito(foto), foto.local].filter(Boolean).join(" · "))
          )
        )
      )
    )
  );
}

// Foto ampliada -----------------------------------------------------------------

function mostrarAmpliada() {
  const foto = visiveis[indiceAberto];
  midia.replaceChildren(midiaDaFoto(foto, { ampliada: true }));
  legenda.textContent = foto.legenda;
  credito.textContent = [textoCredito(foto), foto.local].filter(Boolean).join(" · ");
  posicao.textContent = `${indiceAberto + 1} de ${visiveis.length}`;
  const sozinha = visiveis.length <= 1;
  botaoAnterior.hidden = sozinha;
  botaoProxima.hidden = sozinha;
}

function abrir(indice, origem) {
  indiceAberto = indice;
  botaoDeOrigem = origem;
  mostrarAmpliada();
  dialogo.showModal();
  document.getElementById("ampliada-fechar").focus();
}

function mover(passo) {
  if (visiveis.length <= 1) return;
  indiceAberto = (indiceAberto + passo + visiveis.length) % visiveis.length;
  mostrarAmpliada();
}

botaoAnterior.addEventListener("click", () => mover(-1));
botaoProxima.addEventListener("click", () => mover(1));
document.getElementById("ampliada-fechar").addEventListener("click", () => dialogo.close());

dialogo.addEventListener("keydown", (evento) => {
  if (evento.key === "ArrowLeft") { evento.preventDefault(); mover(-1); }
  if (evento.key === "ArrowRight") { evento.preventDefault(); mover(1); }
});

// Clique no fundo escuro (fora da caixa) fecha.
dialogo.addEventListener("click", (evento) => {
  if (evento.target !== dialogo) return;
  const caixa = dialogo.getBoundingClientRect();
  const fora = evento.clientX < caixa.left || evento.clientX > caixa.right
    || evento.clientY < caixa.top || evento.clientY > caixa.bottom;
  if (fora) dialogo.close();
});

dialogo.addEventListener("close", () => {
  midia.replaceChildren();
  if (botaoDeOrigem && document.contains(botaoDeOrigem)) botaoDeOrigem.focus();
});

renderizarFiltros();
renderizarGrade();
