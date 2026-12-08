// Configuração única do front-end.
// Para apontar para outro servidor, altere só a API_URL.

export const API_URL = "http://localhost:8080";

// Chaves usadas no armazenamento do navegador.
export const CHAVES = Object.freeze({
  token: "lagoa.token",            // localStorage: JWT
  perfil: "lagoa.perfil",          // localStorage: cópia do /auth/me
  registros: "lagoa.registros",    // sessionStorage: códigos de registro local criados
  aviso: "lagoa.aviso",            // sessionStorage: mensagem para mostrar na próxima página
  checkinAuto: "lagoa.checkinAuto", // sessionStorage: "1" = check-in automático ao ler QR (painel)
});

// Tamanho padrão das listas paginadas.
export const TAMANHO_PAGINA = 10;

// Dados do local: troque só aqui. O layout.js coloca estes textos em todo elemento com
// data-info="<chave>" (ex.: <span data-info="horario"></span>); em <a data-info="email"> também monta o mailto:.
// O rodapé e os blocos com data-contato usam whatsapp, email e atendimento.
export const INFO = Object.freeze({
  horario: "A lagoa funciona das 7h às 18h, todos os dias, inclusive feriados.",
  valor: "A visita custa R$ 50,00 por pessoa, pago no local, na entrada. Crianças pagam o mesmo valor. "
    + "Moradores da comunidade não pagam. O site não cobra nada.",
  // Versões curtas, para os cartões de "Informações rápidas" (a-lagoa.html).
  horarioCurto: "7h às 18h, todos os dias, inclusive feriados",
  valorCurto: "R$ 50,00 por pessoa (crianças pagam o mesmo valor, moradores da comunidade não pagam)",
  limiteCurto: "50 pessoas por dia",
  pagamentoCurto: "No local",
  creditoFotos: "Foto: Anderson",
  whatsapp: "(98) 90000-0000",       // só texto, sem link
  email: "lagoacoroata@gmail.com",
  atendimento: "equipe da lagoa",
  avisoProjeto: "Projeto acadêmico (TCC). Contatos de demonstração.",
});
