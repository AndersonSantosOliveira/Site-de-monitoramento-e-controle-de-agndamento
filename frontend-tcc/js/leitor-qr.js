// Leitor de QR code (câmera e foto). Não chama a API: só devolve o texto lido.
// Decodificação: BarcodeDetector quando o navegador tem; senão, jsQR local (assets/vendor/jsQR.js).

/** Código da reserva: 8 hex, hífen, 4 hex, hífen e, nas reservas novas, mais 4 hex. */
const PADRAO_CODIGO = /[0-9A-Fa-f]{8}-[0-9A-Fa-f]{4}-(?:[0-9A-Fa-f]{4})?/;

/**
 * Extrai o primeiro trecho do texto lido que pareça um código de reserva.
 * Não assume o formato do QR (texto puro, URL, JSON...). Devolve o trecho como foi lido, ou null.
 */
export function extrairCodigo(texto) {
  const achado = String(texto ?? "").match(PADRAO_CODIGO);
  return achado ? achado[0] : null;
}

// Ambiente e câmera --------------------------------------------------------------

/** null se a câmera pode ser pedida; senão, o motivo ("inseguro" ou "sem-suporte"). */
export function motivoSemCamera() {
  if (!window.isSecureContext) return "inseguro";
  if (!navigator.mediaDevices?.getUserMedia) return "sem-suporte";
  return null;
}

/** Abre a câmera traseira quando houver ("ideal" cai para a frontal sozinho). */
export function abrirCamera() {
  return navigator.mediaDevices.getUserMedia({
    audio: false,
    video: { facingMode: { ideal: "environment" }, width: { ideal: 1280 }, height: { ideal: 720 } },
  });
}

export function pararCamera(fluxo) {
  fluxo?.getTracks().forEach((trilha) => trilha.stop());
}

/** Tradução dos erros do getUserMedia para um tipo simples. */
export function tipoErroCamera(erro) {
  switch (erro?.name) {
    case "NotAllowedError":
    case "SecurityError":
    case "PermissionDeniedError":
      return "negada";
    case "NotFoundError":
    case "OverconstrainedError":
    case "DevicesNotFoundError":
      return "sem-camera";
    case "NotReadableError":
    case "TrackStartError":
    case "AbortError":
      return "ocupada";
    default:
      return "desconhecido";
  }
}

// Decodificação ------------------------------------------------------------------

let promessaJsQR = null;

/** Carrega assets/vendor/jsQR.js uma vez (script clássico que define window.jsQR). */
function carregarJsQR() {
  if (window.jsQR) return Promise.resolve(window.jsQR);
  if (!promessaJsQR) {
    promessaJsQR = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = "assets/vendor/jsQR.js";
      script.async = true;
      script.onload = () => (window.jsQR ? resolve(window.jsQR) : reject(new Error("jsQR indisponível")));
      script.onerror = () => reject(new Error("jsQR não carregou"));
      document.head.append(script);
    }).catch((erro) => {
      promessaJsQR = null; // deixa tentar de novo depois
      throw erro;
    });
  }
  return promessaJsQR;
}

let promessaDecodificador = null;

/**
 * Devolve uma função async (canvas, { insistir }) => texto | null.
 * "insistir" (fotos) tenta também a imagem invertida no jsQR; nos quadros da câmera fica desligado, por velocidade.
 */
export function obterDecodificador() {
  if (!promessaDecodificador) {
    promessaDecodificador = criarDecodificador().catch((erro) => {
      promessaDecodificador = null;
      throw erro;
    });
  }
  return promessaDecodificador;
}

async function criarDecodificador() {
  if ("BarcodeDetector" in window) {
    try {
      const formatos = await window.BarcodeDetector.getSupportedFormats();
      if (formatos.includes("qr_code")) {
        const detector = new window.BarcodeDetector({ formats: ["qr_code"] });
        return async (canvas) => {
          const achados = await detector.detect(canvas);
          return achados.length ? achados[0].rawValue : null;
        };
      }
    } catch {
      // Cai para o jsQR.
    }
  }

  const jsQR = await carregarJsQR();
  return async (canvas, { insistir = false } = {}) => {
    const contexto = canvas.getContext("2d", { willReadFrequently: true });
    const imagem = contexto.getImageData(0, 0, canvas.width, canvas.height);
    const resultado = jsQR(imagem.data, imagem.width, imagem.height, {
      inversionAttempts: insistir ? "attemptBoth" : "dontInvert",
    });
    return resultado ? resultado.data : null;
  };
}

/** Desenha a fonte (vídeo ou imagem) num canvas reduzido, mantendo a proporção. */
function desenharReduzido(canvas, fonte, largura, altura, ladoMaximo) {
  const escala = Math.min(1, ladoMaximo / Math.max(largura, altura));
  canvas.width = Math.max(1, Math.round(largura * escala));
  canvas.height = Math.max(1, Math.round(altura * escala));
  canvas.getContext("2d", { willReadFrequently: true }).drawImage(fonte, 0, 0, canvas.width, canvas.height);
  return canvas;
}

/** Lê o texto de um QR numa foto escolhida pela pessoa. Devolve o texto ou null. */
export async function lerFoto(arquivo) {
  const decodificar = await obterDecodificador();
  const url = URL.createObjectURL(arquivo);
  try {
    const imagem = new Image();
    imagem.decoding = "async";
    imagem.src = url;
    await imagem.decode();
    const canvas = document.createElement("canvas");
    // Primeiro em tamanho moderado; se não achar, tenta maior (QR pequeno numa foto grande).
    for (const lado of [1024, 2048]) {
      desenharReduzido(canvas, imagem, imagem.naturalWidth, imagem.naturalHeight, lado);
      const texto = await decodificar(canvas, { insistir: true });
      if (texto) return texto;
      if (Math.max(imagem.naturalWidth, imagem.naturalHeight) <= lado) break;
    }
    return null;
  } finally {
    URL.revokeObjectURL(url);
  }
}

/**
 * Laço de leitura da câmera com requestAnimationFrame num canvas reduzido.
 * aoLer(texto) é chamado a cada QR decodificado; devolva true para parar o laço.
 * Devolve uma função que para o laço.
 */
export function iniciarLeitura(video, decodificar, aoLer, ladoMaximo = 640) {
  const canvas = document.createElement("canvas");
  let ativo = true;
  let quadro = 0;
  let ocupado = false;

  async function passo() {
    if (!ativo) return;
    quadro = requestAnimationFrame(passo);
    if (ocupado || video.readyState < 2 || !video.videoWidth) return;
    ocupado = true;
    try {
      desenharReduzido(canvas, video, video.videoWidth, video.videoHeight, ladoMaximo);
      const texto = await decodificar(canvas);
      if (ativo && texto && aoLer(texto) === true) parar();
    } catch {
      // Quadro ruim: segue para o próximo.
    } finally {
      ocupado = false;
    }
  }

  function parar() {
    ativo = false;
    cancelAnimationFrame(quadro);
  }

  quadro = requestAnimationFrame(passo);
  return parar;
}
