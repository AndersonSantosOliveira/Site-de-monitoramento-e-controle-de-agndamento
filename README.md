\# Plataforma de Apoio à Gestão da Lagoa do Coroatá



\## Visão Geral



A plataforma de apoio à gestão da Lagoa do Coroatá é uma aplicação web desenvolvida como parte de um Trabalho de Conclusão de Curso do curso de Análise e Desenvolvimento de Sistemas (ADS EAD) da UEMA.



O projeto tem como objetivo apoiar a gestão comunitária da Lagoa do Coroatá, localizada no município de Cachoeira Grande, no Maranhão, por meio da organização das informações, da comunicação com os visitantes e do planejamento da visitação.



A proposta parte de um problema existente: embora a Lagoa do Coroatá já possua visibilidade turística e receba visitantes de diferentes localidades, sua gestão ocorre de maneira predominantemente informal e presencial, sem uma estrutura tecnológica centralizada para organização das informações e acompanhamento da visitação.



Atualmente, informações sobre o local encontram-se dispersas entre redes sociais, relatos de visitantes e conhecimentos mantidos pela própria comunidade. A ausência de um canal oficial dificulta a comunicação de orientações, avisos e informações atualizadas aos visitantes.



Além disso, períodos de maior procura podem gerar aumento significativo no fluxo de visitantes sem que a comunidade disponha de mecanismos adequados para acompanhar esse movimento ou planejar a visitação.



A plataforma foi concebida para funcionar como um instrumento de apoio à comunidade gestora, não tendo como objetivo substituir suas decisões, mas fornecer informações organizadas que possam auxiliar no processo de gestão.



\*\*Autores:\*\* Anderson Santos Oliveira, Brendo Míqueias Costa de Moraes e Deivid Juan Lima e Lima

\*\*Orientador:\*\* Prof. George Apolo



\## Objetivo



Desenvolver uma plataforma web de apoio à gestão comunitária da Lagoa do Coroatá, voltada à organização das informações, à comunicação com os visitantes e ao planejamento da visitação, contribuindo para a preservação ambiental e para o fortalecimento da gestão local.



\## Público-alvo



A plataforma possui dois públicos principais:



\- \*\*Visitantes:\*\* pessoas interessadas em conhecer e visitar a Lagoa do Coroatá.

\- \*\*Comunidade gestora:\*\* responsáveis pela organização, acompanhamento e gestão do espaço.



\## Principais objetivos da plataforma



\- Centralizar informações relevantes sobre a Lagoa do Coroatá;

\- Facilitar a comunicação entre a comunidade gestora e os visitantes;

\- Apoiar o planejamento da visitação;

\- Permitir o registro e acompanhamento do fluxo de visitantes;

\- Auxiliar no controle da capacidade de visitação;

\- Disponibilizar informações para apoiar decisões futuras da comunidade;

\- Contribuir para a preservação ambiental;

\- Fortalecer a organização da gestão comunitária.



\---



\## Regras de Negócio



\- Capacidade máxima de \*\*50 pessoas por dia\*\*.

\- Funcionamento das \*\*7h às 18h\*\*.

\- Valor de \*\*R$ 50,00 por pessoa\*\*, pago no local.

\- O \*\*agendamento\*\* representa o planejamento da visita; a \*\*ocupação real\*\* da lagoa é registrada pelo funcionário no check-in e no check-out.

\- O visitante só pode \*\*cancelar o agendamento até o dia anterior\*\* à visita e \*\*não após o check-in\*\*.

\- Agendamentos simultâneos para a mesma data são serializados por um bloqueio no banco de dados (advisory lock), evitando que a capacidade diária seja ultrapassada.

\- A aplicação usa o fuso horário `America/Fortaleza` (mesmo horário de Brasília), pois as regras de data e prazo dependem da data atual do servidor.



\## Escopo do Sistema



A plataforma contempla funcionalidades relacionadas à gestão da visitação e ao suporte às atividades da comunidade gestora.



Entre os principais componentes desenvolvidos estão:



\- Cadastro e autenticação de visitantes;

\- Cadastro de funcionários;

\- Perfis de acesso (visitante, funcionário e administrador);

\- Agendamento de visitas;

\- Consulta de vagas e disponibilidade por data;

\- Cancelamento de agendamento com regras de prazo;

\- Controle da ocupação da lagoa;

\- Registro de check-in e check-out;

\- Estatísticas relacionadas aos agendamentos;

\- Geração de QR Code para reservas e leitura pelo funcionário;

\- Envio de confirmação de agendamento por e-mail;

\- Painel administrativo e registro de acesso ao local;

\- Páginas institucionais (sobre a lagoa, galeria e política de privacidade);

\- Frontend web completo;

\- Tratamento global de exceções da API;

\- Documentação da API com Swagger;

\- Empacotamento com Docker.



\## Arquitetura



O sistema é dividido em três partes, que rodam em containers separados:



```

Navegador  ->  Frontend (Nginx, porta 3000)  ->  Backend (Spring Boot, porta 8080)  ->  PostgreSQL

```



O backend é desenvolvido em Java com Spring Boot, seguindo uma organização modular, na qual cada funcionalidade do sistema fica em um pacote próprio. Cada módulo mantém responsabilidades bem definidas entre:



\- Controllers;

\- Services;

\- Repositories;

\- Entities;

\- DTOs;

\- Infraestrutura;

\- Migrations do banco de dados.



O frontend é feito em HTML, CSS e JavaScript puro (módulos ES), sem framework, e consome a API REST do backend. A autenticação usa token JWT enviado pelo frontend nas requisições.



\## Módulos do Sistema



| Módulo | Pacote | Responsabilidade |

|---|---|---|

| Visitante | `visitante` | Gerenciamento dos dados dos visitantes. |

| Funcionário | `funcionario` | Gerenciamento dos funcionários envolvidos na gestão. |

| Segurança | `seguranca` | Login, registro de usuários, geração e validação do token JWT, perfis de acesso e usuário administrador. |

| Agendamento | `agendamento` | Registro, consulta, disponibilidade, vagas e cancelamento das visitas. |

| Controle da Lagoa | `controlelagoa` | Ocupação, percentual de ocupação, check-in e check-out. |

| QR Code | `qrcode` | Geração do QR Code associado às reservas. |

| E-mail | `email` | Envio das confirmações de agendamento aos visitantes. |

| Estatísticas | `estatisticas` | Informações estatísticas e tráfego do dia. |

| Administrativo | `administrativo` | Registro de entrada e saída de pessoas no local. |

| Institucional | `institucional` | Informações, avisos e orientações sobre a lagoa. |

| Infraestrutura | `infra`, `config` | Tratamento global de exceções, bloqueio por data, CORS e OpenAPI. |



\## Segurança



\- Autenticação com \*\*Spring Security\*\* e \*\*JWT\*\* (biblioteca java-jwt, assinatura HMAC256).

\- Filtro de segurança que valida o token em cada requisição protegida.

\- Rotas separadas por perfil: visitante, funcionário e administrador.

\- Senhas armazenadas com hash.

\- Usuário administrador criado na inicialização, a partir de variáveis de ambiente.

\- Segredos (senha do banco, chave JWT, senha de e-mail e credenciais do administrador) ficam em variáveis de ambiente, nunca no código.

\- CORS restrito às origens do frontend.

\- Respostas de erro de autenticação e autorização padronizadas.



\## Frontend



Páginas disponíveis na pasta `frontend-tcc`:



| Página | Finalidade |

|---|---|

| `index.html` | Página inicial |

| `a-lagoa.html` | Informações sobre a lagoa |

| `galeria.html` | Galeria de fotos |

| `agendar.html` | Agendamento de visita |

| `disponibilidade.html` | Consulta de vagas por data |

| `entrar.html` | Login e cadastro |

| `minha-area.html` | Área do visitante (seus agendamentos e QR Code) |

| `funcionarios.html` | Gerenciamento de funcionários |

| `painel.html` | Painel do funcionário e do administrador (ocupação, check-in, check-out, estatísticas e leitor de QR Code) |

| `politica-privacidade.html` | Política de privacidade |



O leitor de QR Code usa a biblioteca jsQR, incluída em `assets/vendor`.



\## Estrutura do repositório



```

.

├── docker-compose.yml     # sobe banco, backend e frontend

├── .gitignore

├── turismo/               # backend (Spring Boot)

│   ├── Dockerfile

│   ├── pom.xml

│   └── src/main/

│       ├── java/com/tcc/lagoadecoroata/turismo/

│       │   ├── administrativo/

│       │   ├── agendamento/

│       │   ├── controlelagoa/

│       │   ├── email/

│       │   ├── estatisticas/

│       │   ├── funcionario/

│       │   ├── institucional/

│       │   ├── qrcode/

│       │   ├── seguranca/

│       │   ├── visitante/

│       │   ├── config/

│       │   └── infra/

│       └── resources/

│           ├── application.yaml

│           └── db/migration/   # migrações Flyway V1 a V14

└── frontend-tcc/          # frontend (HTML/CSS/JS + Nginx)

&#x20;   ├── Dockerfile

&#x20;   ├── nginx.conf

&#x20;   ├── \*.html

&#x20;   ├── css/

&#x20;   ├── js/

&#x20;   └── assets/

```



\## Banco de Dados



O banco é o PostgreSQL 18, e o esquema é versionado pelo Flyway, com migrações de `V1` a `V14` na pasta `db/migration`. As migrações são aplicadas automaticamente ao iniciar o backend.



Evolução do esquema:



\- Tabelas de visitante, funcionário (inicialmente usuário), agendamento, controle da lagoa e registro do local;

\- Tabela de usuários para autenticação, relacionada aos visitantes e funcionários;

\- Ajustes de colunas e remoção de campos que deixaram de ser necessários (como o horário do agendamento e a senha nos perfis).



\## Tecnologias



\### Backend



\- Java 21

\- Spring Boot 4.1.0

\- Spring Web MVC

\- Spring Data JPA

\- Spring Validation

\- Spring Security

\- Lombok



\### Autenticação



\- JWT com a biblioteca java-jwt 4.6.2



\### Banco de dados



\- PostgreSQL 18

\- Flyway para gerenciamento e versionamento das migrações do banco de dados



\### Recursos adicionais



\- ZXing 3.5.3: geração de QR Codes

\- Spring Mail: envio de e-mails

\- SpringDoc OpenAPI 3.0.3: documentação da API e interface Swagger



\### Frontend



\- HTML, CSS e JavaScript puro (módulos ES)

\- jsQR: leitura de QR Code pela câmera



\### Infraestrutura



\- Docker e Docker Compose

\- Nginx para servir o frontend



\### Gerenciamento do projeto



\- Maven

\- Maven Wrapper

\- Git e GitHub



\## Principais dependências



| Tecnologia | Finalidade |

|---|---|

| Spring Boot | Base da aplicação |

| Spring Web MVC | Desenvolvimento da API REST |

| Spring Data JPA | Persistência e acesso aos dados |

| Spring Validation | Validação dos dados recebidos pela API |

| Spring Security | Proteção das rotas e controle de acesso |

| java-jwt | Geração e validação do token JWT |

| PostgreSQL | Banco de dados relacional |

| Flyway | Controle e versionamento das migrações |

| ZXing | Geração de QR Codes |

| Spring Mail | Envio de e-mails |

| SpringDoc OpenAPI | Documentação da API |

| Lombok | Redução de código boilerplate |



\## Principais endpoints



A documentação completa está no Swagger. Os grupos principais são:



| Prefixo | Descrição |

|---|---|

| `/auth` | Login, registro de visitante e dados do usuário logado (`/me`) |

| `/visitantes` | Consulta e atualização de visitantes |

| `/funcionarios` | Gerenciamento de funcionários |

| `/agendamento` | Criação e consulta de agendamentos (`/meus`, `/codigo/{codigo}`, `/data/{data}`), vagas, disponibilidade e cancelamento (`/{id}/cancelar`) |

| `/controle` | Ocupação, percentual de ocupação, check-in e check-out |

| `/estatisticas` | Estatísticas de agendamento e tráfego do dia |

| `/admin` | Registro de acesso ao local |

| `/consultar` | Informações institucionais |



\## Como executar com Docker



Pré-requisito: \[Docker Desktop](https://www.docker.com/products/docker-desktop/) instalado.



\### 1. Criar o arquivo `.env`



Na raiz do projeto (mesma pasta do `docker-compose.yml`), crie um arquivo chamado `.env`:



```env

DB\_PASSWORD=defina\_uma\_senha

JWT\_SECRET=defina\_um\_segredo\_longo\_e\_aleatorio

MAIL\_PASSWORD=senha\_de\_app\_do\_gmail

ADMIN\_EMAIL=email\_do\_administrador

ADMIN\_SENHA=senha\_do\_administrador

```



\- `DB\_PASSWORD` e `JWT\_SECRET` são obrigatórios.

\- `MAIL\_PASSWORD` é a senha de app do Gmail usada no envio de e-mails.

\- `ADMIN\_EMAIL` e `ADMIN\_SENHA` definem o usuário administrador criado na primeira execução.

\- O arquivo `.env` contém segredos e \*\*não deve ser enviado ao GitHub\*\* (já está no `.gitignore`).



\### 2. Subir tudo



```bash

docker compose up -d --build

```



\### 3. Acessar



| Serviço | Endereço |

|---|---|

| Site (frontend) | http://localhost:3000 |

| API (backend) | http://localhost:8080 |

| Swagger | http://localhost:8080/swagger-ui/index.html |

| Banco de dados | 127.0.0.1:5433 (usuário e banco `turismo`) |



\### Comandos úteis



```bash

docker compose logs -f backend   # acompanhar os logs do backend

docker compose down              # parar os containers (mantém os dados)

docker compose down -v           # parar e apagar os dados do banco

```



Os dados do PostgreSQL ficam no volume `pgdata` e permanecem entre reinícios.



\### Como o Docker foi montado



\- \*\*Backend:\*\* build em duas etapas. A primeira usa Maven com Java 21 para gerar o `.jar`; a segunda usa apenas o JRE 21 para executá-lo, com usuário sem privilégios de administrador.

\- \*\*Frontend:\*\* imagem Nginx servindo os arquivos estáticos.

\- \*\*Banco:\*\* imagem oficial do PostgreSQL 18, com volume para persistência e verificação de saúde. O backend só inicia depois que o banco estiver pronto.

\- \*\*Configuração:\*\* a conexão com o banco, o segredo JWT e as credenciais são lidas de variáveis de ambiente definidas no `.env`.



\## Executar sem Docker (desenvolvimento)



1\. Tenha o PostgreSQL rodando e um banco chamado `turismo`.

2\. Defina as variáveis de ambiente `DB\_URL`, `DB\_USER`, `DB\_PASSWORD`, `JWT\_SECRET`, `MAIL\_PASSWORD`, `ADMIN\_EMAIL` e `ADMIN\_SENHA`.

3\. Na pasta `turismo/`, execute `./mvnw spring-boot:run`.

4\. Sirva a pasta `frontend-tcc/` com qualquer servidor estático (por exemplo, a extensão Live Server do VS Code). O CORS aceita `localhost` e `127.0.0.1` nas portas 3000 e 5500.



\## Status do Desenvolvimento



O projeto está funcional e em fase de finalização.



| Módulo / Componente | Status |

|---|---|

| Cadastro de visitantes | Implementado |

| Cadastro de funcionários | Implementado |

| Autenticação JWT e perfis de acesso | Implementado |

| Agendamento | Implementado |

| Controle de concorrência no agendamento | Implementado |

| Cancelamento com regras de prazo | Implementado |

| Controle da Lagoa (check-in e check-out) | Implementado |

| QR Code | Implementado |

| E-mail de confirmação | Implementado |

| Estatísticas de agendamento | Implementado |

| Painel administrativo | Implementado |

| Frontend | Implementado |

| Documentação da API (Swagger) | Implementado |

| Tratamento global de exceções | Implementado |

| Empacotamento com Docker | Implementado |

| Testes unitários automatizados | Pendente |



\## Testes



Ainda não há testes unitários automatizados no projeto. Eles estão previstos para uma etapa posterior e devem ser aplicados principalmente sobre os métodos e regras de negócio dos serviços de cada módulo, validando os diferentes cenários de funcionamento.



Durante o desenvolvimento, a segurança e o funcionamento da aplicação foram verificados com scripts próprios (`SmokeSeguranca` e `SmokeFuncional`), que fazem chamadas reais à API em execução. Esses scripts são de uso local e não fazem parte do repositório.



\## Evolução do Projeto



1\. \*\*Base do backend:\*\* cadastro de visitantes e funcionários, agendamento, controle da lagoa, QR Code, e-mail, estatísticas e tratamento global de exceções.

2\. \*\*Segurança:\*\* inclusão de Spring Security com JWT, perfis de acesso e usuário administrador.

3\. \*\*Regras de negócio:\*\* limite diário de vagas, cancelamento com prazo, check-in e check-out e bloqueio por data para evitar agendamentos simultâneos acima da capacidade.

4\. \*\*Documentação:\*\* configuração do OpenAPI e do Swagger.

5\. \*\*Frontend:\*\* desenvolvimento das páginas em HTML, CSS e JavaScript puro, integradas à API.

6\. \*\*Docker:\*\* empacotamento do backend, do frontend e do banco em containers, com um único `docker-compose.yml`.

7\. \*\*Organização do código:\*\* reorganização do repositório em um único projeto (backend e frontend) e padronização dos nomes dos pacotes por módulo.



\## Contexto do Projeto



A plataforma não pretende substituir a gestão realizada pela comunidade da Lagoa do Coroatá. Seu propósito é fornecer uma estrutura tecnológica capaz de organizar informações e apoiar decisões relacionadas à visitação e ao funcionamento do espaço.



Dessa forma, o sistema atua como uma ferramenta de apoio à gestão comunitária, contribuindo para uma organização mais estruturada das informações e para o acompanhamento do fluxo de visitantes.

