# Site da Lagoa do Coroatá (front-end do TCC)

## Contexto
Plataforma de gestão de visitação da Lagoa do Coroatá, em Cachoeira Grande, Maranhão.
O município não tem site próprio. Este projeto é só o front-end.
O back-end (Spring Boot) roda em http://localhost:8080 e NÃO está nesta pasta: nunca altere o back-end.
A especificação da API está em docs/swagger.json. A planilha de planejamento está em docs/planilha.csv.

## Regras técnicas
- HTML, CSS e JavaScript puros (ES modules). Sem frameworks, sem build, sem dependências obrigatórias.
- Várias páginas .html que compartilham um único CSS e os mesmos módulos JS.
- Estrutura: index.html, a-lagoa.html, galeria.html, entrar.html, agendar.html,
  minha-area.html, painel.html, funcionarios.html; pastas css/, js/ e assets/img/.
- js/config.js guarda a URL da API; js/api.js faz todas as chamadas; js/auth.js cuida do token e do perfil;
  js/layout.js monta o cabeçalho e o rodapé iguais em todas as páginas.
- Trabalhe UMA tela por vez. Ao terminar, pare e espere minha aprovação antes da próxima.
- Entregue arquivos completos, não trechos soltos.
- Nunca invente fatos sobre a lagoa. Use os textos de /consultar/institucional ou deixe o marcador [TEXTO A PREENCHER].
- Para testar: abrir com a extensão Live Server do VS Code. A API precisa liberar essa origem no CORS (ajuste feito no back-end por mim, não por você).

## API (resumo)
- Datas no formato yyyy-MM-dd. Listas paginadas: ?page=0&size=10.
- Login: POST /auth/login com {login, senha} devolve {token}. Enviar "Authorization: Bearer <token>" nas rotas protegidas.
- GET /auth/me devolve o perfil: ADMINISTRADOR, COLABORADOR ou TURISTA. O token vale 2 horas.
- 401: limpar o token e voltar ao login. 403: mostrar "sem permissão". 409: mostrar a mensagem de conflito.
- Rotas públicas: /consultar/institucional, /controle/ocupacao, /controle/vagas, /controle/percentual,
  /estatisticas/*, /agendamento/capacidade, POST /visitantes (cadastro de turista).
- Turista: POST /agendamento (data, quantidadePessoas), GET /agendamento/meus, PUT /agendamento/{id}/cancelar.
- Equipe (colaborador e administrador): GET /admin/codigo/{codigo}, PUT /admin/check-in/{codigo},
  PUT /admin/check-out/{codigo}, POST /admin/registro, PUT /admin/registro/{codigo}/saida,
  GET /agendamento, GET /agendamento/data/{data}, GET /visitantes.
- Somente administrador: POST, PUT e DELETE em /funcionarios.
- Status da reserva: CONFIRMADO, CHECK_IN, CANCELADO, FINALIZADO.
- Capacidade diária de 50 pessoas. Check-in e check-out só no dia da reserva. Cancelar só até a véspera.
- Limitações da API (não tente contornar): não há endpoint de QR code (ele só vai por e-mail);
  não há endpoint de fotos (ficam em assets/img); check-in, check-out e saída não devolvem corpo
  (buscar a reserva de novo depois); o turista só edita o nome; não existe "esqueci a senha".

## Regras dos formulários (validar no front antes de enviar)
- Cadastro de turista: nome só com letras e espaços; e-mail válido; telefone com 11 dígitos;
  senha de 8 a 20 caracteres com maiúscula, minúscula, número e um destes símbolos: @ $ ! % * ? &
- Funcionário: nome, e-mail válido e a mesma regra de senha.

## Design
O site tem que parecer um produto real, não algo gerado por IA.
- Evitar: degradês roxo ou azul, emojis como ícones, cards todos iguais com sombra pesada,
  tudo centralizado, textos genéricos como "bem-vindo à nossa plataforma inovadora".
- Usar: fotos reais da lagoa (assets/img), paleta curta tirada das fotos (duas cores principais e uma de destaque),
  no máximo duas fontes (uma com serifa para títulos, uma sem serifa para o texto), bastante espaço em branco,
  hierarquia clara. Paleta e fontes: a definir depois de eu enviar as fotos.
- Tom dos textos: caloroso, local e direto, em português do Brasil.
- Acessibilidade e celular: layout responsivo (celular primeiro), alt nas imagens, bom contraste, foco visível.
- Referência de organização (não copiar nada, nem texto, nem imagem, nem logo): site ChamaTur. Faixa fina no topo,
  hero com foto grande, cards padronizados, galeria com filtro e crédito, dicas numeradas e perguntas frequentes.

## Páginas (ordem de construção)
1. js/api.js, js/auth.js, js/layout.js e css base
2. Início: hero com foto, ocupação e vagas de hoje ao vivo, atrativos, dicas
3. Entrar e cadastrar
4. A Lagoa (textos de /consultar/institucional) e Galeria
5. Agendar visita
6. Minha área (minhas reservas, cancelar)
7. Painel da equipe (buscar por código, check-in, check-out, registro local, estatísticas)
8. Funcionários (somente administrador)

## Formato dos erros da API
- Corpo comum: { timestamp, status, erro }. "erro" é a mensagem para mostrar ao usuário.
- 400 de validação: além disso vem "mensagens", objeto { nomeDoCampo: mensagem }. Os campos usam os nomes dos DTOs
  (nome, email, senha, telefone, data, quantidadePessoas).
- 401 no login: erro = "E-mail ou senha inválidos."
- 401 em outras rotas: erro = "Autenticação necessária: token ausente, inválido ou expirado."
- 403: erro = "Você não tem permissão para acessar este recurso."
- 404 e 409: "erro" traz o motivo.
- Erros não tratados (JSON malformado, data inválida na URL, falha do servidor) vêm no formato padrão do Spring,
  com "error" e "message".
- O front usa só "erro" (e "mensagens" como erros por campo). "error" e "message" do Spring são ignorados.
  Sem "erro", usar a mensagem padrão em português do status:
  400 "Confira os dados informados e tente de novo." / 401 "E-mail ou senha inválidos." /
  403 "Você não tem permissão para acessar este recurso." / 404 "Não encontramos o que você procurou." /
  409 "Não foi possível concluir porque já existe um registro igual ou há um conflito." /
  500 "Erro inesperado no servidor. Tente novamente em instantes." /
  outros "Algo deu errado. Tente novamente em instantes."
- Falha de rede: "Não foi possível falar com o servidor".

## Decisões
- Token JWT guardado no localStorage. Verificar a expiração (campo exp do token) e limpar tudo em caso de 401.
- Em 401 fora do login: limpar token, perfil e códigos de registro local, e levar para entrar.html.
- Sair (logout) também limpa os códigos de registro local guardados no sessionStorage.
- Depois do cadastro de turista: login automático e ir para agendar.html. Se o login automático falhar,
  ir para entrar.html com a mensagem "Cadastro feito. Entre com seu e-mail e senha."
- O id do visitante em /visitantes/{id} é o idPerfil devolvido por /auth/me. A edição do nome fica na Minha área.
- /controle/ocupacao = pessoas presentes agora (check-in + registro local ativo). /controle/vagas = 50 menos a ocupação.
  O registro local conta dentro das 50. Para reservar, usar /agendamento/capacidade e /estatisticas/disponibilidade/{data}.
- Códigos de registro local criados ficam no sessionStorage, com aviso de que só aparecem enquanto a aba estiver aberta.
- Todo funcionário novo é COLABORADOR. A tela de funcionários só aparece para o ADMINISTRADOR.
  Na edição de funcionário, enviar a senha somente se o campo estiver preenchido.
- Segurança: nunca colocar texto vindo da API em innerHTML. Usar textContent (e createElement).
