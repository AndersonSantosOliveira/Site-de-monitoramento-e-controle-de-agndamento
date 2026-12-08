// Entrar e criar conta.

import {
  entrar, cadastrarTurista, estaLogado, perfilSalvo, carregarPerfil,
  paginaInicialDoPerfil, destinoAposLogin,
} from "./auth.js";
import {
  montarLayout, iniciarEnvio, exibirErrosValidacao, tratarErroFormulario, ocupar,
  validarEmail, validarNomePessoa, validarSenha, somenteDigitos, formatarTelefone,
  ligarRequisitosSenha, ligarMostrarSenha,
} from "./layout.js";

iniciar();

async function iniciar() {
  // Já logado: vai direto para a página do perfil.
  if (estaLogado()) {
    try {
      const perfil = perfilSalvo() || (await carregarPerfil());
      if (perfil) {
        location.replace(paginaInicialDoPerfil(perfil.perfil));
        return;
      }
    } catch {
      // Se não deu para confirmar o perfil, mostra o formulário normalmente.
    }
  }

  montarLayout();
  ligarAlternador();
  ligarEntrar();
  ligarCadastro();
}

// Alternar entre Entrar e Criar conta (#entrar / #cadastro) ---------------------

function ligarAlternador() {
  const paineis = {
    entrar: { secao: document.getElementById("entrar"), aba: document.getElementById("aba-entrar"), titulo: document.getElementById("titulo-entrar") },
    cadastro: { secao: document.getElementById("cadastro"), aba: document.getElementById("aba-cadastro"), titulo: document.getElementById("titulo-cadastro") },
  };

  const mostrar = (focar) => {
    const ativo = location.hash === "#cadastro" ? "cadastro" : "entrar";
    for (const [nome, { secao, aba }] of Object.entries(paineis)) {
      const visivel = nome === ativo;
      secao.hidden = !visivel;
      if (visivel) aba.setAttribute("aria-current", "true");
      else aba.removeAttribute("aria-current");
    }
    if (focar) paineis[ativo].titulo.focus();
  };

  // Só reage a #entrar e #cadastro (o link "pular para o conteúdo" também muda o hash).
  window.addEventListener("hashchange", () => {
    if (location.hash === "#entrar" || location.hash === "#cadastro") mostrar(true);
  });
  mostrar(false);
}

// Entrar ----------------------------------------------------------------------

function ligarEntrar() {
  const form = document.getElementById("form-entrar");
  const email = document.getElementById("login-email");
  const senha = document.getElementById("login-senha");
  const mensagem = document.getElementById("entrar-mensagem");
  const botao = document.getElementById("entrar-botao");

  ligarMostrarSenha(document.getElementById("login-mostrar"), senha);

  form.addEventListener("submit", async (evento) => {
    evento.preventDefault();
    iniciarEnvio(form, mensagem);

    const valorEmail = email.value.trim();
    const erros = {};
    if (!valorEmail) erros.login = "Informe seu e-mail.";
    else if (!validarEmail(valorEmail)) erros.login = "Digite um e-mail válido, como nome@exemplo.com.";
    if (!senha.value) erros.senha = "Informe sua senha.";
    if (exibirErrosValidacao(form, mensagem, erros)) return;

    const liberar = ocupar(botao, "Entrando…");
    try {
      const perfil = await entrar(valorEmail, senha.value);
      location.href = destinoAposLogin(perfil.perfil);
    } catch (erro) {
      liberar();
      tratarErroFormulario(form, mensagem, erro);
    }
  });
}

// Criar conta -------------------------------------------------------------------

function ligarCadastro() {
  const form = document.getElementById("form-cadastro");
  const nome = document.getElementById("cad-nome");
  const email = document.getElementById("cad-email");
  const telefone = document.getElementById("cad-telefone");
  const senha = document.getElementById("cad-senha");
  const confirmacao = document.getElementById("cad-confirmacao");
  const mensagem = document.getElementById("cadastro-mensagem");
  const botao = document.getElementById("cadastro-botao");

  ligarRequisitosSenha(senha, document.getElementById("cad-senha-requisitos"));
  ligarMostrarSenha(document.getElementById("cad-mostrar"), senha);

  telefone.addEventListener("input", () => {
    telefone.value = formatarTelefone(telefone.value);
  });

  form.addEventListener("submit", async (evento) => {
    evento.preventDefault();
    iniciarEnvio(form, mensagem);

    const dados = {
      nome: nome.value.trim().replace(/\s+/g, " "),
      email: email.value.trim(),
      telefone: somenteDigitos(telefone.value),
      senha: senha.value,
    };

    const erros = {};
    if (!dados.nome) erros.nome = "Informe seu nome.";
    else if (!validarNomePessoa(dados.nome)) erros.nome = "Use só letras e espaços, sem números ou símbolos.";

    if (!dados.email) erros.email = "Informe seu e-mail.";
    else if (!validarEmail(dados.email)) erros.email = "Digite um e-mail válido, como nome@exemplo.com.";

    if (!dados.telefone) erros.telefone = "Informe seu celular com DDD.";
    else if (dados.telefone.length !== 11) erros.telefone = "O celular precisa ter 11 números, contando o DDD.";

    if (!dados.senha) erros.senha = "Crie uma senha.";
    else if (!validarSenha(dados.senha)) erros.senha = "A senha ainda não atende a todos os requisitos da lista.";

    if (!confirmacao.value) erros.confirmacao = "Repita a senha.";
    else if (confirmacao.value !== dados.senha) erros.confirmacao = "As duas senhas não são iguais.";

    if (exibirErrosValidacao(form, mensagem, erros)) return;

    const liberar = ocupar(botao, "Criando conta…");
    try {
      await cadastrarTurista(dados); // em caso de sucesso, já leva para agendar.html
    } catch (erro) {
      liberar();
      tratarErroFormulario(form, mensagem, erro);
    }
  });
}
