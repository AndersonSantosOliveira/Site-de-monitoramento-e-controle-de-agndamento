# Inventário do front-end · Lagoa do Coroatá

Levantamento feito em 06/12/2026 a partir dos arquivos desta pasta e do contrato da API (`docs/swagger.json`, igual ao `GET /v3/api-docs` do back-end ligado). Nenhum arquivo do projeto foi alterado para fazer este inventário.

---

## 1. Tecnologias

| Item | O que é usado | Versão |
|---|---|---|
| Marcação | HTML5, uma página `.html` por tela (10 páginas) | — |
| Estilo | CSS3 puro, um único arquivo (`css/estilo.css`), com variáveis CSS (`:root`), Grid, Flexbox, `clamp()` e media queries | — |
| Lógica | JavaScript puro (ES modules, `<script type="module">`), sem framework, sem TypeScript | ES2020+ |
| Build e dependências | Não há: sem npm, sem bundler, sem transpilação. Os arquivos são servidos como estão (em desenvolvimento, pela extensão Live Server do VS Code) | — |
| Comunicação com a API | `fetch` nativo do navegador | — |

### Bibliotecas e serviços externos

| Recurso | Como é usado | Origem | Versão |
|---|---|---|---|
| **jsQR** (leitura de QR code) | Decodifica o QR code da reserva no painel da equipe, a partir da câmera ou de uma foto. Só é carregado quando o navegador **não** tem a API nativa `BarcodeDetector` | Arquivo local `assets/vendor/jsQR.js` (licença Apache 2.0 em `assets/vendor/jsQR.LICENSE.txt`) | Não indicada no arquivo |
| **BarcodeDetector** | API nativa do navegador, usada primeiro para ler o QR code | Navegador (Chrome, Edge e Android) | — |
| **getUserMedia** (câmera) | Abre a câmera traseira para ler o QR code (só em https ou localhost) | Navegador | — |
| **Google Fonts** | Fontes *Fraunces* (títulos, peso 600) e *Source Sans 3* (texto, pesos 400 e 600) | CDN `fonts.googleapis.com` / `fonts.gstatic.com` | — |
| **Google Maps** | Apenas um **link** "Abrir no Google Maps" na página A Lagoa (abre em nova aba). Mapa embutido: **não implementado** | Link externo | — |
| Ícones | Desenhados no próprio projeto: SVG inline no HTML e SVG em `data:` URI nas variáveis do CSS. Nenhuma biblioteca de ícones | Local | — |
| `Intl` | Datas, números e porcentagens em pt-BR (`Intl.DateTimeFormat`, `Intl.NumberFormat`) | Navegador | — |

- **Geração** de QR code no front: **não implementado**. O QR code só chega por e-mail, enviado pelo back-end, que não tem endpoint de QR.
- Gráficos, mapas embutidos, analytics e testes automatizados: **não implementados**.

---

## 2. Estrutura de pastas e arquivos

```
frontend-tcc/
├── index.html                  Início: banner, ocupação ao vivo, como funciona, antes de vir, perguntas frequentes
├── a-lagoa.html                A Lagoa: resumo da visita, textos institucionais, orientações, avisos, como chegar e contato
├── galeria.html                Galeria de fotos com filtro por local e foto ampliada
├── disponibilidade.html        Vagas para reserva por data (consulta de um dia e lista dos próximos 30 dias)
├── entrar.html                 Login e cadastro de turista
├── agendar.html                Agendamento de visita (turista)
├── minha-area.html             Reservas e dados do turista (cancelar, editar nome)
├── painel.html                 Painel da equipe: atendimento, reservas, visitantes e números
├── funcionarios.html           Cadastro, edição e exclusão de funcionários (administrador)
├── politica-privacidade.html   Política de privacidade
├── css/
│   └── estilo.css              Único CSS do site: tokens (cores, fontes, espaços), componentes e responsividade
├── js/
│   ├── config.js               URL da API, chaves do armazenamento, tamanho de página e dados fixos do local (INFO)
│   ├── api.js                  Função única de chamada à API (fetch, token, erros) e um atalho por endpoint
│   ├── auth.js                 Token JWT, perfil (/auth/me), login, cadastro, logout e proteção das páginas
│   ├── layout.js               Cabeçalho, rodapé, menu, utilitários (el, datas, validações, mensagens, paginação, diálogo)
│   ├── inicio.js               Início: ocupação ao vivo (atualiza a cada 60 s) e resumo de "Antes de vir"
│   ├── a-lagoa.js              A Lagoa: preenche os textos de /consultar/institucional
│   ├── galeria.js              Galeria: filtro, grade e foto ampliada em <dialog>
│   ├── galeria-dados.js        Lista das fotos (arquivo, legenda, texto alternativo, local, tamanho)
│   ├── disponibilidade.js      Disponibilidade: consulta por data e lista dos próximos 30 dias
│   ├── entrar.js               Formulários de login e de cadastro, com validação
│   ├── agendar.js              Formulário de agendamento, checagem de vagas e confirmação
│   ├── minha-area.js           Lista de reservas, cancelamento e edição do nome
│   ├── painel.js               Painel da equipe: abas, busca por código/QR, check-in/out, registro local, listas e números
│   ├── leitor-qr.js            Câmera e leitura de QR (BarcodeDetector ou jsQR); extrai o código da reserva do texto lido
│   ├── funcionarios.js         Lista, cadastro, edição e exclusão de funcionários
│   └── politica-privacidade.js Só monta cabeçalho e rodapé
├── assets/
│   ├── img/lagoa-01.jpg … lagoa-06.jpg   Fotos da lagoa (banner, A Lagoa, galeria), de 218 a 296 KB cada
│   └── vendor/jsQR.js, jsQR.LICENSE.txt  Biblioteca de leitura de QR e sua licença
├── docs/
│   └── swagger.json            Contrato da API (OpenAPI), cópia do back-end
├── CLAUDE.md                   Regras e decisões do projeto (instruções de desenvolvimento)
├── textos-do-site.md           Levantamento dos textos do site (gerado antes de mudanças recentes: pode estar desatualizado)
└── INVENTARIO_FRONTEND.md      Este arquivo
```

O `CLAUDE.md` cita `docs/planilha.csv`, mas esse arquivo **não está na pasta**.

---

## 3. Telas

Públicos:
- **Visitante**: qualquer pessoa, sem login.
- **Turista**: visitante com conta, perfil `TURISTA`.
- **Funcionário**: perfis `COLABORADOR` e `ADMINISTRADOR`.
- **Administrador**: só o perfil `ADMINISTRADOR`.

| Arquivo | Público | O que o usuário faz |
|---|---|---|
| `index.html` | Visitante | Vê a ocupação da lagoa **ao vivo**: pessoas presentes, vagas e porcentagem, atualizadas a cada minuto. Também vê como funciona a reserva, o resumo das orientações e informações, e as perguntas frequentes. Daqui vai para agendar, disponibilidade ou A Lagoa |
| `a-lagoa.html` | Visitante | Lê o resumo da visita (horário, valor, limite, pagamento), os textos do servidor (Sobre, Orientações, Avisos, Informações), como chegar (link para o Google Maps) e o contato |
| `galeria.html` | Visitante | Filtra as fotos por local, amplia uma foto e navega entre elas (botões ou setas do teclado) |
| `disponibilidade.html` | Visitante | Consulta as vagas para reserva de uma data, também pela URL `?data=AAAA-MM-DD`, e vê a situação dos próximos 30 dias (Vagas disponíveis, Poucas vagas, Lotado). Daqui vai para o agendamento daquela data |
| `entrar.html` | Visitante | Entra com e-mail e senha, ou cria conta de turista (nome, e-mail, celular, senha). Depois do cadastro, entra automaticamente e vai para o agendamento |
| `agendar.html` | Turista | Escolhe a data e a quantidade de pessoas (1 a 50), vê as vagas antes de enviar e confirma a reserva. Recebe na tela o código, a data, as pessoas e o status |
| `minha-area.html` | Turista | Vê as suas reservas (paginadas, com status), cancela uma reserva até a véspera, vê os seus dados e edita o nome |
| `painel.html` | Funcionário | Tem 4 abas: <ul><li>**Atendimento:** ocupação ao vivo (a cada 30 s); busca da reserva por código, leitor USB, câmera ou foto do QR; check-in e check-out, com opção de check-in automático ao ler o QR; registro de entrada sem reserva e registro de saída.</li><li>**Reservas:** por data e todas, paginadas.</li><li>**Visitantes:** lista paginada com filtro.</li><li>**Números:** tráfego de hoje e números de uma data.</li></ul> |
| `funcionarios.html` | Administrador | Lista os funcionários, cadastra um novo (sempre como colaborador), edita nome, e-mail e senha (opcional) e exclui com confirmação |
| `politica-privacidade.html` | Visitante | Lê quais dados são guardados, para que, com quem são compartilhados, por quanto tempo, os direitos e os serviços externos |

**Não implementado:**
- "Esqueci a senha";
- troca de e-mail, celular ou senha pelo próprio usuário;
- exclusão da própria conta;
- ver o QR code no site;
- edição dos textos institucionais pelo administrador (a API não tem endpoint para isso);
- promover um colaborador a administrador.

---

## 4. Comunicação com a API

- **Forma de chamada:** todas as chamadas passam pela função única `requisicao()` em `js/api.js` (linhas 104-147). Ela:
  - usa `fetch`;
  - envia e recebe JSON;
  - coloca o token no cabeçalho;
  - lê corpo vazio sem quebrar (check-in, check-out e saída não devolvem corpo);
  - transforma erros em `ApiError` com a mensagem em português.
- **Atalhos:** o objeto `api`, em `js/api.js`, traz um atalho por endpoint.
- **URL base:** `API_URL = "http://localhost:8080"` em `js/config.js` (linha 4).
- **Paginação:** `?page=0&size=10` (`TAMANHO_PAGINA = 10`).
- **Erros:**
  - O front usa só o campo `erro` e o objeto `mensagens` (erros por campo) da resposta.
  - Sem `erro`, mostra uma mensagem padrão por status (400, 401, 403, 404, 409, 500).
  - Falha de rede: "Não foi possível falar com o servidor".
  - Erro 401 em rota protegida: limpa a sessão e leva para `entrar.html`.

### Endpoints consumidos (27 de 32 do contrato)

| Método e rota | Tela que usa | Arquivo que chama |
|---|---|---|
| POST `/auth/login` | Entrar (login e login automático após o cadastro) | auth.js |
| GET `/auth/me` | Entrar e todas as páginas restritas (verificação do perfil) | auth.js |
| GET `/consultar/institucional` | Início ("Antes de vir") e A Lagoa | layout.js (`carregarInstitucional`), inicio.js, a-lagoa.js |
| GET `/controle/ocupacao` | Início e Painel (Atendimento) | inicio.js, painel.js |
| GET `/controle/vagas` | Início e Painel (Atendimento) | inicio.js, painel.js |
| GET `/controle/percentual` | Início e Painel (Atendimento) | inicio.js, painel.js |
| GET `/estatisticas/trafego/hoje` | Painel (Números, "Hoje") | painel.js |
| GET `/estatisticas/data/{data}` | Disponibilidade e Painel (Números, "Dia escolhido") | disponibilidade.js, painel.js |
| GET `/estatisticas/disponibilidade/{data}` | Agendar | agendar.js |
| GET `/agendamento/capacidade?data=&quantidadePessoas=` | Agendar | agendar.js |
| POST `/visitantes` | Entrar (cadastro) | auth.js |
| POST `/agendamento` | Agendar | agendar.js |
| GET `/agendamento/meus` | Minha área | minha-area.js |
| PUT `/agendamento/{id}/cancelar` | Minha área | minha-area.js |
| PUT `/visitantes/{id}` | Minha área (só o nome) | minha-area.js |
| GET `/admin/codigo/{codigo}` | Painel (Atendimento) | painel.js |
| PUT `/admin/check-in/{codigo}` | Painel (Atendimento) | painel.js |
| PUT `/admin/check-out/{codigo}` | Painel (Atendimento) | painel.js |
| POST `/admin/registro` | Painel (registro na entrada sem reserva) | painel.js |
| PUT `/admin/registro/{codigo}/saida` | Painel (registrar saída) | painel.js |
| GET `/agendamento` | Painel (Reservas, todas) | painel.js |
| GET `/agendamento/data/{data}` | Painel (Reservas por data) | painel.js |
| GET `/visitantes` | Painel (Visitantes) | painel.js |
| GET `/funcionarios` | Funcionários | funcionarios.js |
| POST `/funcionarios` | Funcionários | funcionarios.js |
| PUT `/funcionarios/{id}` | Funcionários (a senha só vai se preenchida) | funcionarios.js |
| DELETE `/funcionarios/{id}` | Funcionários | funcionarios.js |

Endpoints do contrato que o front **não usa**:
- `GET /visitantes/{id}`: os dados já vêm de `/auth/me`.
- `DELETE /visitantes/{id}`: excluir conta ou visitante não está implementado.
- `GET /funcionarios/{id}`: a lista já traz os dados.
- `GET /estatisticas/vagas/{data}` e `GET /estatisticas/percentual/{data}`: os mesmos números já vêm em `/estatisticas/data/{data}`.

---

## 5. Autenticação no front

- **Onde fica o token:**
  - O JWT devolvido por `POST /auth/login` fica no `localStorage`, chave `lagoa.token` (`js/auth.js`, `salvarToken`).
  - Uma cópia do perfil de `/auth/me` (id, nome, e-mail, telefone, perfil) fica em `lagoa.perfil`.
  - No `sessionStorage` ficam: os códigos de registro local do painel (`lagoa.registros`), a opção de check-in automático (`lagoa.checkinAuto`) e um aviso de uma vez para a próxima página (`lagoa.aviso`).
- **Validade:**
  - Antes de cada uso, `obterToken()` lê o campo `exp` do token e o considera vencido 30 s antes.
  - Token vencido: a sessão é limpa, sem chamar a API. O token vale 2 horas, definido no back-end.
- **Como é enviado:** `requisicao()` acrescenta `Authorization: Bearer <token>` em toda chamada, exceto nas rotas públicas, que usam `autenticar: false` (`js/api.js`, linhas 117-120).
- **Proteção das páginas restritas:**
  - Cada página restrita chama, logo ao abrir, `protegerPagina(...)` (`js/layout.js`, 373-386), que usa `exigirPerfil(...)` (`js/auth.js`, 198-219):
    - `agendar.html` e `minha-area.html`: `TURISTA`.
    - `painel.html`: `COLABORADOR` ou `ADMINISTRADOR`.
    - `funcionarios.html`: `ADMINISTRADOR`.
  - Sem login, leva para `entrar.html?volta=<página>` com o aviso "Entre na sua conta para continuar.". Depois do login, volta para a página pedida.
  - Com perfil errado, leva para a página inicial do perfil com o aviso "Você não tem permissão para acessar aquela página.".
  - O conteúdo da página fica escondido (`hidden`) até a verificação terminar.
- **Menu:** o cabeçalho mostra só os links do perfil: "Minha área" (turista), "Painel" (equipe), "Funcionários" (administrador).
- **Sair:** limpa o token, o perfil, os códigos de registro local e a opção de check-in automático.
- **401 fora do login:** a mesma limpeza, e a pessoa vai para `entrar.html` com "Sua sessão terminou. Entre de novo para continuar.".
- **Limite:** a proteção no front é só de navegação. Quem garante o acesso é o back-end, que recusa a rota com 401 ou 403.

---

## 6. Responsividade e acessibilidade

### Responsividade
- **Celular primeiro:** o CSS base é de uma coluna, e as colunas aparecem em media queries por largura mínima: 30em (480px), 40em, 48em, 56em, 60em e 64em (1024px).
- **Menu no celular:**
  - Até 60em (960px), os links ficam atrás de um botão "Menu".
  - O botão tem `aria-expanded` e alterna entre "Menu" e "Fechar". A tecla **Esc** fecha o menu.
- **Banner da Início:** no celular a foto fica em cima e o texto embaixo. A partir de 56em, ficam lado a lado.
- **Tabelas largas:** a tabela da disponibilidade e as do painel ficam dentro de um contêiner com rolagem horizontal (`overflow-x: auto`).
- **Tamanhos fluidos:** tipografia e espaçamentos usam `clamp()`. As imagens têm `width` e `height`, o que evita saltos de layout.
- **Galeria:** só a primeira foto carrega sem `loading="lazy"`.

### Acessibilidade
- `lang="pt-BR"` nas 10 páginas, e um `<title>` próprio em cada.
- Link "Pular para o conteúdo" no início de todas as páginas.
- **Textos alternativos:**
  - Todas as fotos têm `alt` descritivo.
  - As miniaturas da galeria têm `alt=""` dentro de um botão com `aria-label` ("Ampliar foto: …").
  - Os ícones decorativos têm `aria-hidden="true"`.
- **Formulários:**
  - Todo campo tem `<label>`.
  - Os erros por campo usam `aria-invalid` e `aria-describedby`, e o foco vai para o primeiro campo com erro.
  - As mensagens gerais usam `role="alert"` (erro) ou `role="status"` (sucesso e informação).
  - Os requisitos da senha são uma lista que marca cada regra cumprida enquanto a pessoa digita.
  - Há um botão "Mostrar senha".
- **Foco visível** (`:focus-visible`) com contorno de 3px. Nas áreas escuras, o contorno troca de cor para manter o contraste.
- **Abas do painel:** `role="tablist"`, `tab` e `tabpanel`, com navegação pelas setas do teclado.
- **Diálogos** com `<dialog>` e `showModal()`: foto ampliada, leitor de QR e confirmações de cancelar ou excluir.
- **Leitores de tela:**
  - A barra de ocupação tem `aria-valuetext` ("42% da capacidade ocupada").
  - A página atual no menu tem `aria-current="page"`.
  - Áreas em carregamento usam `aria-busy`.
- **Contraste:** as cores de texto foram calculadas para 4,5:1 ou mais, com a razão anotada ao lado de cada cor no `:root`. O botão desabilitado (opacidade 0,55) fica em cerca de 3:1.
- **Movimento:** animações só com `prefers-reduced-motion: no-preference`; com `reduce`, elas são desligadas.
- **Status:** os selos nunca são distinguidos só pela cor; cada um tem ponto e texto.
- **Não verificado:** teste com leitor de tela real e auditoria automática (por exemplo, Lighthouse ou axe).

---

## 7. Validações dos formulários

As validações rodam no JavaScript antes do envio (os formulários têm `novalidate`). Funções comuns ficam em `js/layout.js`:
- `validarEmail`: `texto@texto.texto`.
- `validarNomePessoa`: só letras, com acento, e espaços.
- `validarSenha`: 6 regras, linhas 252-266:
  - de 8 a 20 caracteres;
  - uma letra maiúscula;
  - uma letra minúscula;
  - um número;
  - um destes símbolos: `@ $ ! % * ? &`;
  - só letras sem acento, números e esses símbolos, sem espaço.

Com erro, aparece a mensagem geral **"Confira os campos destacados."** e a mensagem de cada campo embaixo dele.

| Formulário | Regra | Mensagem exibida |
|---|---|---|
| Login (`entrar.js`) | E-mail obrigatório e válido; senha obrigatória | "Informe seu e-mail." · "Digite um e-mail válido, como nome@exemplo.com." · "Informe sua senha." |
| Cadastro de turista (`entrar.js`) | Nome obrigatório, só letras e espaços | "Informe seu nome." · "Use só letras e espaços, sem números ou símbolos." |
| | E-mail obrigatório e válido | "Informe seu e-mail." · "Digite um e-mail válido, como nome@exemplo.com." |
| | Celular com 11 dígitos (máscara `(98) 91234-5678`; envia só os números) | "Informe seu celular com DDD." · "O celular precisa ter 11 números, contando o DDD." |
| | Senha com as 6 regras | "Crie uma senha." · "A senha ainda não atende a todos os requisitos da lista." |
| | Repetir a senha | "Repita a senha." · "As duas senhas não são iguais." |
| Agendar (`agendar.js`) | Data obrigatória, de hoje em diante; 1 a 50 pessoas, número inteiro | "Escolha o dia da visita." · "Escolha uma data a partir de hoje." · "Informe um número inteiro de pessoas." · "Informe de 1 a 50 pessoas." |
| | Vagas, conforme a última consulta | "As reservas para esse dia se esgotaram. Escolha outra data." · "Não há vagas suficientes nesse dia. Escolha outra data ou menos pessoas." |
| Disponibilidade (`disponibilidade.js`) | Data obrigatória, válida, de hoje em diante | "Escolha uma data." · "Digite uma data válida." · "Escolha uma data a partir de hoje." |
| Editar nome (`minha-area.js`) | Nome obrigatório, só letras e espaços | "Informe seu nome." · "Use só letras e espaços, sem números ou símbolos." |
| Cancelar reserva (`minha-area.js`) | Só até a véspera (no dia, o botão não aparece) | "A visita é hoje: não dá mais para cancelar." |
| Painel: buscar reserva | Código obrigatório | "Digite o código da reserva." |
| Painel: registro na entrada | Nome do responsável obrigatório; 1 a 50 pessoas | "Informe o nome do responsável." · "Informe de 1 a 50 pessoas." |
| Painel: registrar saída | Código obrigatório | "Digite o código do registro." |
| Painel: check-in e check-out | Só no dia da reserva (fora do dia, o botão não aparece) | "O check-in só pode ser feito no dia da reserva (dd/mm/aaaa)." · "O check-out só pode ser feito no dia da reserva (dd/mm/aaaa)." |
| Funcionários (`funcionarios.js`) | Nome e e-mail obrigatórios, e-mail válido; senha obrigatória só no cadastro (na edição, em branco mantém a atual) e com as 6 regras | "Informe o nome." · "Informe o e-mail." · "Digite um e-mail válido, como nome@exemplo.com." · "Crie uma senha." · "A senha ainda não atende a todos os requisitos da lista." |

**Erros vindos da API**, tratados por `tratarErroFormulario` em `js/layout.js`:
- A mensagem do campo `erro` aparece no topo do formulário.
- Cada item de `mensagens` (erro de validação 400) aparece embaixo do campo com o mesmo nome.
- Sem `erro`, aparece a mensagem padrão do status:
  - 400: "Confira os dados informados e tente de novo."
  - 401: "E-mail ou senha inválidos."
  - 403: "Você não tem permissão para acessar este recurso."
  - 404: "Não encontramos o que você procurou."
  - 409: "Não foi possível concluir porque já existe um registro igual ou há um conflito."
  - 500: "Erro inesperado no servidor. Tente novamente em instantes."
  - Outros: "Algo deu errado. Tente novamente em instantes."
- Falha de rede: "Não foi possível falar com o servidor".

---

## 8. Trechos de código representativos

### 8.1 Chamada à API com token e tratamento de erros — `js/api.js`, linhas 117-146

Mostra a função única de comunicação: token no cabeçalho, `fetch`, falha de rede, erro em português e 401 levando ao login.

```js
  if (autenticar) {
    const token = obterToken();
    if (token) headers.Authorization = `Bearer ${token}`;
  }

  let resposta;
  try {
    resposta = await fetch(montarUrl(caminho, query), {
      method: metodo,
      headers,
      body: corpo !== undefined ? JSON.stringify(corpo) : undefined,
      signal: sinal,
    });
  } catch (erro) {
    if (erro && erro.name === "AbortError") throw erro;
    throw new ApiError(0, MENSAGEM_REDE);
  }

  const dados = await lerCorpo(resposta);
  if (resposta.ok) return dados;

  const { mensagem, campos } = extrairErro(dados, mensagemPadraoDoStatus(resposta.status));

  if (resposta.status === 401 && redirecionar401) {
    limparSessao();
    irParaEntrar(MENSAGEM_SESSAO);
    throw new ApiError(401, MENSAGEM_SESSAO, campos);
  }

  throw new ApiError(resposta.status, mensagem, campos);
```

### 8.2 Agendamento: validação e envio — `js/agendar.js`, linhas 110-121 e 133-141

Valida data e quantidade no front, envia `POST /agendamento` e mostra a confirmação. Se der erro, como o 409 de vagas esgotadas, mostra a mensagem do servidor. As linhas 122-131, omitidas, repetem a checagem de vagas feita antes do envio.

```js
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
    // … (linhas 122-131: checagem de vagas da última consulta)
    const liberar = ocupar(botao, "Reservando…");
    try {
      const reserva = await api.criarAgendamento(data, quantidade);
      liberar();
      mostrarConfirmacao(reserva);
    } catch (erro) {
      liberar();
      tratarErroFormulario(form, mensagem, erro); // 409 mostra a mensagem do servidor
    }
```

### 8.3 Leitura do QR code — `js/leitor-qr.js`, linhas 96-121

Usa o leitor nativo do navegador (`BarcodeDetector`) quando existe. Se não existir, carrega a biblioteca local jsQR e decodifica os pixels do quadro da câmera ou da foto.

```js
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
```

### 8.4 Ocupação ao vivo — `js/inicio.js`, linhas 75-97

As três consultas públicas (pessoas presentes, vagas e porcentagem) rodam em paralelo, e a falha de uma não derruba as outras. Os números vão para a tela com `textContent`. A função roda a cada 60 s e pausa quando a aba fica oculta (linhas 129 e 138).

```js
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
```

Outros trechos que também servem bem ao texto do TCC:
- `exigirPerfil` em `js/auth.js` (linhas 198-219): proteção das páginas por perfil.
- `validarSenha` e `REGRAS_SENHA` em `js/layout.js` (linhas 252-266): regras da senha.
