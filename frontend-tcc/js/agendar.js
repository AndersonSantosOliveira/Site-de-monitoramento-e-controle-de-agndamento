// Agendar visita (somente turista).

import { api } from "./api.js";
import { PERFIS } from "./auth.js";
import {
  montarLayout, protegerPagina, el, dataHoje, formatarData, formatarDataExtenso, plural,
  seloStatus, iniciarEnvio, exibirErrosValidacao, tratarErroFormulario, mostrarMensagem,
  mensagemDoErro, ocupar, lerDataDaUrl,
} from "./layout.js";

const MINIMO = 1;
const MAXIMO = 50;

montarLayout();
iniciar();

async function iniciar() {
  const perfil = await protegerPagina(PERFIS.TURISTA);
  if (!perfil) return;

  const form = document.getElementById("form-agendar");
  const campoData = document.getElementById("ag-data");
  const campoQuantidade = document.getElementById("ag-quantidade");
  const painelVagas = document.getElementById("ag-disponibilidade");
  const mensagem = document.getElementById("ag-mensagem");
  const botao = document.getElementById("ag-botao");
  const confirmacao = document.getElementById("ag-confirmacao");

  const hoje = dataHoje();
  campoData.min = hoje;

  // ?data=AAAA-MM-DD (vindo da página de disponibilidade): só aceita data real, de hoje em diante.
  const dataDaUrl = lerDataDaUrl(hoje);
  if (dataDaUrl) campoData.value = dataDaUrl;

  // Disponibilidade -------------------------------------------------------------

  let consulta = 0;          // descarta respostas antigas
  let ultimaConsulta = null; // { data, quantidade, diaLivre, disponivel, vagasRestantes }
  let espera = null;

  function lerQuantidade() {
    const n = Number(campoQuantidade.value);
    return Number.isInteger(n) ? n : NaN;
  }

  function dadosValidos(data, quantidade) {
    return Boolean(data) && data >= hoje && quantidade >= MINIMO && quantidade <= MAXIMO;
  }

  function mostrarVagas(...filhos) {
    painelVagas.replaceChildren(...filhos);
  }

  async function verificar() {
    const data = campoData.value;
    const quantidade = lerQuantidade();
    ultimaConsulta = null;

    if (!dadosValidos(data, quantidade)) {
      mostrarVagas(el("p", { class: "nota" }, "Escolha o dia (a partir de hoje) e de 1 a 50 pessoas para ver as vagas."));
      return;
    }

    const id = ++consulta;
    mostrarVagas(el("p", { class: "carregando" }, "Consultando vagas…"));

    try {
      const [diaLivre, capacidade] = await Promise.all([
        api.disponibilidade(data),
        api.capacidade(data, quantidade),
      ]);
      if (id !== consulta) return;

      ultimaConsulta = { data, quantidade, diaLivre, ...capacidade };
      const restantes = capacidade?.vagasRestantes;
      const dia = formatarDataExtenso(data);

      if (diaLivre === false || restantes === 0) {
        mostrarVagas(
          el("p", { class: "item__titulo" }, "Reservas esgotadas"),
          el("p", {}, `As reservas para ${dia} se esgotaram. Escolha outra data.`)
        );
      } else if (!capacidade?.disponivel) {
        mostrarVagas(
          el("p", { class: "item__titulo" }, "Vagas insuficientes"),
          el("p", {}, `Restam ${plural(restantes ?? 0, "vaga", "vagas")} para ${dia}: não dá para ${plural(quantidade, "pessoa", "pessoas")}.`)
        );
      } else {
        mostrarVagas(
          el("p", { class: "item__titulo" }, "Há vagas"),
          el("p", {}, `Restam ${plural(restantes ?? 0, "vaga", "vagas")} para ${dia}. Depois da sua reserva, ficarão ${plural(capacidade.vagasAposReserva ?? 0, "vaga", "vagas")}.`)
        );
      }
    } catch (erro) {
      if (id !== consulta) return;
      mostrarVagas(el("p", { class: "mensagem mensagem--erro" }, `Não foi possível consultar as vagas. ${mensagemDoErro(erro)}`));
    }
  }

  campoData.addEventListener("change", verificar);
  if (dataDaUrl) verificar();
  campoQuantidade.addEventListener("input", () => {
    clearTimeout(espera);
    espera = setTimeout(verificar, 400);
  });

  // Enviar ----------------------------------------------------------------------

  form.addEventListener("submit", async (evento) => {
    evento.preventDefault();
    iniciarEnvio(form, mensagem);

    const data = campoData.value;
    const quantidade = lerQuantidade();
    const erros = {};
    if (!data) erros.data = "Escolha o dia da visita.";
    else if (data < hoje) erros.data = "Escolha uma data a partir de hoje.";
    if (Number.isNaN(quantidade)) erros.quantidadePessoas = "Informe um número inteiro de pessoas.";
    else if (quantidade < MINIMO || quantidade > MAXIMO) erros.quantidadePessoas = "Informe de 1 a 50 pessoas.";
    if (exibirErrosValidacao(form, mensagem, erros)) return;

    const mesmaConsulta = ultimaConsulta && ultimaConsulta.data === data && ultimaConsulta.quantidade === quantidade;
    if (mesmaConsulta && (ultimaConsulta.diaLivre === false || ultimaConsulta.vagasRestantes === 0)) {
      mostrarMensagem(mensagem, "As reservas para esse dia se esgotaram. Escolha outra data.", "erro");
      return;
    }
    if (mesmaConsulta && !ultimaConsulta.disponivel) {
      mostrarMensagem(mensagem, "Não há vagas suficientes nesse dia. Escolha outra data ou menos pessoas.", "erro");
      return;
    }

    const liberar = ocupar(botao, "Reservando…");
    try {
      const reserva = await api.criarAgendamento(data, quantidade);
      liberar();
      mostrarConfirmacao(reserva);
    } catch (erro) {
      liberar();
      tratarErroFormulario(form, mensagem, erro); // 409 mostra a mensagem do servidor
    }
  });

  // Confirmação -----------------------------------------------------------------

  function mostrarConfirmacao(reserva) {
    document.getElementById("conf-codigo").textContent = reserva?.codigoReserva || "—";
    document.getElementById("conf-data").textContent =
      `${formatarDataExtenso(reserva?.data)} (${formatarData(reserva?.data)})`;
    document.getElementById("conf-quantidade").textContent = plural(reserva?.quantidadePessoas ?? 0, "pessoa", "pessoas");
    document.getElementById("conf-status").replaceChildren(seloStatus(reserva?.status));

    form.hidden = true;
    confirmacao.hidden = false;
    document.getElementById("conf-titulo").focus();
  }

  document.getElementById("conf-nova").addEventListener("click", () => {
    form.reset();
    campoQuantidade.value = "1";
    ultimaConsulta = null;
    verificar();
    confirmacao.hidden = true;
    form.hidden = false;
    campoData.focus();
  });
}
