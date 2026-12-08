// Funcionários (somente administrador): listar, criar, editar e excluir.

import { api } from "./api.js";
import { PERFIS } from "./auth.js";
import {
  montarLayout, protegerPagina, el, validarEmail, validarSenha, iniciarEnvio, exibirErrosValidacao,
  tratarErroFormulario, mostrarMensagem, mensagemDoErro, ocupar, confirmar, renderizarPaginacao,
  ligarRequisitosSenha, ligarMostrarSenha,
} from "./layout.js";

const TAMANHO = 10;

let paginaAtual = 0;
let editando = null; // funcionário em edição ou null (modo "novo")

const $ = (id) => document.getElementById(id);


async function iniciar() {
  const perfil = await protegerPagina(PERFIS.ADMINISTRADOR);
  if (!perfil) return;

  ligarFormulario();
  carregarLista(0);
}

// Lista -------------------------------------------------------------------------

async function carregarLista(pagina) {
  const alvo = $("lista");
  const paginacao = $("lista-paginacao");
  paginaAtual = pagina;

  alvo.setAttribute("aria-busy", "true");
  alvo.replaceChildren(el("p", { class: "carregando", role: "status" }, "Carregando…"));

  try {
    const resultado = await api.listarFuncionarios(pagina, TAMANHO);
    const funcionarios = resultado?.content ?? [];

    if (funcionarios.length === 0 && pagina > 0) {
      await carregarLista(pagina - 1);
      return;
    }

    if (funcionarios.length === 0) {
      alvo.replaceChildren(el("p", { class: "vazio" }, "Nenhum funcionário cadastrado ainda."));
    } else {
      alvo.replaceChildren(tabela(funcionarios, resultado));
    }
    renderizarPaginacao(paginacao, resultado, (nova) => {
      carregarLista(nova);
      $("titulo-lista").focus();
    });
  } catch (erro) {
    alvo.replaceChildren(
      el("p", { class: "mensagem mensagem--erro", role: "alert" }, `Não foi possível carregar a lista. ${mensagemDoErro(erro)}`)
    );
    paginacao.hidden = true;
  } finally {
    alvo.removeAttribute("aria-busy");
  }
}

function tabela(funcionarios, pagina) {
  const total = pagina?.totalElements ?? funcionarios.length;
  return el("div", { class: "tabela-rolagem", tabindex: "0", role: "region", "aria-label": "Tabela de funcionários" },
    el("table", { class: "tabela" },
      el("caption", {}, `${total} ${total === 1 ? "funcionário cadastrado" : "funcionários cadastrados"}`),
      el("thead", {},
        el("tr", {},
          el("th", { scope: "col" }, "Nome"),
          el("th", { scope: "col" }, "E-mail"),
          el("th", { scope: "col" }, el("span", { class: "visualmente-oculto" }, "Ações"))
        )
      ),
      el("tbody", {},
        funcionarios.map((f) =>
          el("tr", {},
            el("th", { scope: "row" }, f.nome || "—"),
            el("td", {}, f.email || "—"),
            el("td", {},
              el("div", { class: "acoes" },
                el("button", {
                  type: "button", class: "botao-link",
                  "aria-label": `Editar ${f.nome || f.email || "funcionário"}`,
                  onclick: () => entrarEmEdicao(f),
                }, "Editar"),
                el("button", {
                  type: "button", class: "botao-link",
                  "aria-label": `Excluir ${f.nome || f.email || "funcionário"}`,
                  onclick: (evento) => excluir(f, evento.currentTarget),
                }, "Excluir")
              )
            )
          )
        )
      )
    )
  );
}

async function excluir(funcionario, botao) {
  const mensagem = $("lista-mensagem");
  mostrarMensagem(mensagem, "");

  const nome = funcionario.nome || funcionario.email || "este funcionário";
  const ok = await confirmar({
    titulo: "Excluir funcionário?",
    texto: `${nome} perderá o acesso ao painel. Essa ação não pode ser desfeita.`,
    confirmar: "Excluir",
    cancelar: "Voltar",
    perigo: true,
  });
  if (!ok) return;

  const liberar = ocupar(botao, "Excluindo…");
  try {
    await api.excluirFuncionario(funcionario.id);
    if (editando?.id === funcionario.id) sairDaEdicao();
    mostrarMensagem(mensagem, `${nome} foi excluído(a).`, "sucesso");
    await carregarLista(paginaAtual);
    $("titulo-lista").focus();
  } catch (erro) {
    liberar();
    mostrarMensagem(mensagem, mensagemDoErro(erro), "erro");
  }
}

// Formulário (novo / editar) ----------------------------------------------------------

let atualizarRequisitos = () => {};

function ligarFormulario() {
  const form = $("form-funcionario");
  const nome = $("func-nome");
  const email = $("func-email");
  const senha = $("func-senha");
  const botao = $("func-salvar");
  const mensagem = $("form-mensagem");

  atualizarRequisitos = ligarRequisitosSenha(senha, $("func-senha-requisitos"));
  ligarMostrarSenha($("func-mostrar"), senha);
  $("func-cancelar").addEventListener("click", () => {
    sairDaEdicao();
    $("titulo-form").focus();
  });

  form.addEventListener("submit", async (evento) => {
    evento.preventDefault();
    iniciarEnvio(form, mensagem);

    const dados = {
      nome: nome.value.trim().replace(/\s+/g, " "),
      email: email.value.trim(),
      senha: senha.value,
    };

    const erros = {};
    if (!dados.nome) erros.nome = "Informe o nome.";
    if (!dados.email) erros.email = "Informe o e-mail.";
    else if (!validarEmail(dados.email)) erros.email = "Digite um e-mail válido, como nome@exemplo.com.";
    if (!editando && !dados.senha) erros.senha = "Crie uma senha.";
    else if (dados.senha && !validarSenha(dados.senha)) erros.senha = "A senha ainda não atende a todos os requisitos da lista.";
    if (exibirErrosValidacao(form, mensagem, erros)) return;

    const liberar = ocupar(botao, "Salvando…");
    try {
      if (editando) {
        await api.atualizarFuncionario(editando.id, dados); // a senha só vai se preenchida
        liberar(); // antes de trocar o texto do botão para o modo "novo"
        sairDaEdicao();
        mostrarMensagem(mensagem, "Dados atualizados.", "sucesso");
      } else {
        await api.criarFuncionario(dados);
        liberar();
        form.reset();
        atualizarRequisitos();
        mostrarMensagem(mensagem, `${dados.nome} foi cadastrado(a) como colaborador(a).`, "sucesso");
      }
      await carregarLista(paginaAtual);
    } catch (erro) {
      liberar();
      tratarErroFormulario(form, mensagem, erro); // 409: e-mail já usado, por exemplo
    }
  });
}

function entrarEmEdicao(funcionario) {
  const form = $("form-funcionario");
  editando = funcionario;
  iniciarEnvio(form, $("form-mensagem"));

  $("titulo-form").textContent = "Editar funcionário";
  $("form-nota").textContent = `Editando ${funcionario.nome || funcionario.email || ""}.`;
  $("func-nome").value = funcionario.nome || "";
  $("func-email").value = funcionario.email || "";
  $("func-senha").value = "";
  $("func-senha-dica").hidden = false;
  $("func-salvar").textContent = "Salvar alterações";
  $("func-cancelar").hidden = false;
  atualizarRequisitos();

  $("func-nome").focus();
}

function sairDaEdicao() {
  const form = $("form-funcionario");
  editando = null;
  form.reset();
  iniciarEnvio(form, $("form-mensagem"));

  $("titulo-form").textContent = "Novo funcionário";
  $("form-nota").textContent = "Todo funcionário novo entra como colaborador.";
  $("func-senha-dica").hidden = true;
  $("func-salvar").textContent = "Cadastrar funcionário";
  $("func-cancelar").hidden = true;
  atualizarRequisitos();
}

// Início: no fim do arquivo, depois de todas as declarações (let/const) usadas pela página.
montarLayout();
iniciar();
