// Fotos do site (arquivos em assets/img/).
//
// CRÉDITO: fica em INFO.creditoFotos (js/config.js), o mesmo texto usado no banner e em A Lagoa.
import { INFO } from "./config.js";

export const CREDITO_FOTOS = INFO.creditoFotos;

// Para adicionar uma foto: coloque o arquivo em assets/img/ (até 300 KB) e acrescente um item
// com as dimensões reais (largura e altura em pixels), local, legenda e alt.
// "local" vira um filtro automaticamente: só aparecem filtros de locais que têm foto.
export const FOTOS = [
  {
    arquivo: "assets/img/lagoa-01.jpg",
    largura: 1280,
    altura: 960,
    local: "A lagoa",
    legenda: "Águas verdes da Lagoa do Coroatá cercadas pela mata",
    alt: "Lagoa de águas verdes cercada por mata densa e palmeiras",
    credito: CREDITO_FOTOS,
  },
  {
    arquivo: "assets/img/lagoa-02.jpg",
    largura: 960,
    altura: 1280,
    local: "Margens",
    legenda: "Margem da lagoa com deck de madeira",
    alt: "Margem da lagoa com um deck de madeira e a mata ao fundo",
    credito: CREDITO_FOTOS,
  },
  {
    arquivo: "assets/img/lagoa-03.jpg",
    largura: 960,
    altura: 1280,
    local: "Visitação",
    legenda: "Deck e área de apoio sobre a lagoa",
    alt: "Deck de madeira e pergolado sobre a água da lagoa, com palmeiras refletidas",
    credito: CREDITO_FOTOS,
  },
  {
    arquivo: "assets/img/lagoa-04.jpg",
    largura: 960,
    altura: 1280,
    local: "A lagoa",
    legenda: "Águas claras da lagoa vistas do deck",
    alt: "Água verde e transparente da lagoa vista de um deck de madeira, com mata alta e céu azul",
    credito: CREDITO_FOTOS,
  },
  {
    arquivo: "assets/img/lagoa-05.jpg",
    largura: 960,
    altura: 1280,
    local: "Margens",
    legenda: "Caminho de acesso à lagoa entre as árvores",
    alt: "Cerca de arame e estacas de madeira, caminho de terra e a lagoa vista entre as árvores",
    credito: CREDITO_FOTOS,
  },
  {
    arquivo: "assets/img/lagoa-06.jpg",
    largura: 810,
    altura: 1440,
    local: "Visitação",
    legenda: "Visitantes na lagoa",
    alt: "Visitantes na água verde da lagoa, com plataformas de madeira, palmeiras ao fundo e dois patos pretos na água",
    credito: CREDITO_FOTOS,
  },
];
