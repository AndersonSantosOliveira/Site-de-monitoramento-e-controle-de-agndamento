# Textos do site

Levantamento dos textos que visitantes, turistas e equipe leem no front-end da Lagoa do Coroatá.
Gerado em 05/12/2026 a partir dos arquivos do projeto e de `GET /consultar/institucional` (API ligada). Nada foi reescrito: os textos estão como no código.

## Como ler

- **Linha**: linha aproximada no arquivo. `82-83` = texto escrito em duas partes no código, mostrado junto na tela.
- **`${...}`**: parte que o JS preenche na hora (data, nome, quantidade, código).
- **`[INFO.chave]`** ou **(preenchido com INFO.chave)**: o texto vem de `js/config.js` (seção “Dados fixos do local”).
- **Tipos**: título, parágrafo, descrição de seção, botão, rótulo de campo, dica, mensagem de sucesso, mensagem de erro, mensagem de lista vazia, aviso, texto de ajuda do painel.
  - *botão* inclui links de ação e de navegação (menu, “Ver orientações completas”).
  - *aviso* inclui selos de status (Confirmada, Lotado…), textos de “Carregando…”/“Consultando…”, horário de atualização e confirmações antes de excluir/cancelar.
  - *rótulo de campo* inclui rótulos de formulário, de números (dt), de colunas de tabela e de contato.
- Textos **só para leitor de tela** (aria-label, alt, texto visualmente oculto) estão numa seção própria no fim, fora da contagem principal.
- Ficaram de fora: nomes técnicos (classes, ids, rotas, nomes de erro do navegador), máscaras de data/telefone e o traço “—” de valor vazio.

## Cabeçalho

Montado por `js/layout.js` em todas as páginas. A faixa de aviso do topo mostra o texto “Avisos” do servidor (ver “Textos do servidor”).

| Arquivo | Linha | Tipo | Texto |
|---|---|---|---|
| js/layout.js | 11 | botão | A Lagoa |
| js/layout.js | 12 | botão | Galeria |
| js/layout.js | 13 | botão | Disponibilidade |
| js/layout.js | 14 | botão | Agendar visita |
| js/layout.js | 399 | botão | Pular para o conteúdo |
| js/layout.js | 412 | botão | Entrar |
| js/layout.js | 413 | botão | Cadastrar |
| js/layout.js | 419 | botão | Minha área |
| js/layout.js | 421 | botão | Painel |
| js/layout.js | 424 | botão | Funcionários |
| js/layout.js | 433 | botão | Sair |
| js/layout.js | 452 | botão | Menu |
| js/layout.js | 466 | título | Lagoa do Coroatá |
| js/layout.js | 467 | descrição de seção | Cachoeira Grande · MA |
| js/layout.js | 477 | botão | Fechar |
| js/layout.js | 477 | botão | Menu |
| js/layout.js | 526 | rótulo de campo | Aviso |

## Início

| Arquivo | Linha | Tipo | Texto |
|---|---|---|---|
| index.html | 6 | título | Lagoa do Coroatá · Cachoeira Grande, MA |
| index.html | 21 | título | Cachoeira Grande · Maranhão |
| index.html | 22 | título | Reserve seu dia na Lagoa do Coroatá |
| index.html | 23 | descrição de seção | As reservas têm limite de 50 pessoas por dia de visita. Agende pelo site e chegue com a vaga garantida. |
| index.html | 25 | botão | Agendar visita |
| index.html | 26 | botão | Consultar disponibilidade |
| index.html | 27 | botão | Conheça a lagoa |
| index.html | 35 | parágrafo | (preenchido com INFO.creditoFotos) |
| index.html | 47 | título | Ao vivo |
| index.html | 48 | título | Agora na lagoa |
| index.html | 51 | aviso | Carregando… |
| index.html | 56 | rótulo de campo | Pessoas na lagoa |
| index.html | 60 | rótulo de campo | Vagas restantes |
| index.html | 64 | rótulo de campo | Ocupação |
| index.html | 74 | dica | Os números se atualizam sozinhos a cada minuto. |
| index.html | 84 | título | Passo a passo |
| index.html | 85 | título | Como funciona |
| index.html | 91 | título | Passo 1 |
| index.html | 92 | título | Escolha a data e agende |
| index.html | 93 | parágrafo | Entre na sua conta, escolha o dia e diga quantas pessoas vão. Antes, você pode consultar a disponibilidade. |
| index.html | 97 | título | Passo 2 |
| index.html | 98 | título | Receba o QR code por e-mail |
| index.html | 99 | parágrafo | O código da reserva e o QR code chegam no seu e-mail. Se não encontrar, confira a caixa de spam. |
| index.html | 103 | título | Passo 3 |
| index.html | 104 | título | Apresente o código à equipe na entrada |
| index.html | 105 | parágrafo | No dia marcado, mostre o QR code ou informe o código da reserva à equipe. |
| index.html | 115 | título | Planeje a visita |
| index.html | 116 | título | Antes de vir |
| index.html | 123 | aviso | Carregando… |
| index.html | 129 | aviso | Carregando… |
| index.html | 133 | botão | Ver orientações completas |
| index.html | 142 | título | Dúvidas comuns |
| index.html | 143 | título | Perguntas frequentes |
| index.html | 144 | dica | Não achou sua dúvida? Veja os contatos no fim da página. |
| index.html | 149 | título | Quantas pessoas podem estar na lagoa? |
| index.html | 151 | parágrafo | As reservas têm limite de 50 pessoas por dia de visita. Além disso, a lagoa recebe no máximo 50 pessoas ao mesmo tempo, somando quem tem reserva e quem é registrado na entrada. |
| index.html | 155 | título | Posso ir sem reservar? |
| index.html | 157 | parágrafo | Quem não reservou pode chegar e fazer o registro na entrada com a equipe, desde que haja vagas naquele momento. A ocupação ao vivo mostra as vagas agora. |
| index.html | 161 | título | Como recebo minha reserva? |
| index.html | 163 | parágrafo | Depois de agendar, você recebe por e-mail o código da reserva e o QR code. No dia marcado, informe o código da reserva à equipe. |
| index.html | 167 | título | Posso cancelar? |
| index.html | 169 | parágrafo | Pode, até a véspera da visita, na sua Minha área. |
| index.html | 173 | título | Qual o horário e quanto custa a visita? |
| index.html | 175 | parágrafo | (preenchido com INFO.horario) |
| index.html | 176 | parágrafo | (preenchido com INFO.valor) |
| index.html | 187 | título | Quer visitar? |
| index.html | 188 | parágrafo | As reservas têm limite de 50 pessoas por dia de visita. Garanta a sua vaga pelo site. |
| index.html | 190 | botão | Agendar visita |
| js/inicio.js | 38 | mensagem de erro | Não foi possível carregar este texto agora. |
| js/inicio.js | 114 | mensagem de erro | Não foi possível carregar a ocupação agora. |
| js/inicio.js | 116 | aviso | Sem atualização |
| js/inicio.js | 120 | aviso | Atualizado às ${hora.format(new Date())} |

## A Lagoa

| Arquivo | Linha | Tipo | Texto |
|---|---|---|---|
| a-lagoa.html | 6 | título | A Lagoa · Lagoa do Coroatá |
| a-lagoa.html | 20 | título | Cachoeira Grande · Maranhão |
| a-lagoa.html | 21 | título | A Lagoa do Coroatá |
| a-lagoa.html | 22 | descrição de seção | Tudo o que você precisa saber antes de visitar. |
| a-lagoa.html | 30 | título | Resumo da visita |
| a-lagoa.html | 35 | título | Horário |
| a-lagoa.html | 36 | parágrafo | (preenchido com INFO.horarioCurto) |
| a-lagoa.html | 42 | título | Valor |
| a-lagoa.html | 43 | parágrafo | (preenchido com INFO.valorCurto) |
| a-lagoa.html | 49 | título | Limite |
| a-lagoa.html | 50 | parágrafo | (preenchido com INFO.limiteCurto) |
| a-lagoa.html | 56 | título | Pagamento |
| a-lagoa.html | 57 | parágrafo | (preenchido com INFO.pagamentoCurto) |
| a-lagoa.html | 71 | título | Sobre a lagoa |
| a-lagoa.html | 74 | aviso | Carregando… |
| a-lagoa.html | 82 | parágrafo | Margem da lagoa com deck de madeira · [INFO.creditoFotos] |
| a-lagoa.html | 88 | parágrafo | Deck e área de apoio sobre a lagoa · [INFO.creditoFotos] |
| a-lagoa.html | 99 | título | História |
| a-lagoa.html | 102 | parágrafo | A Lagoa do Coroatá fica em Cachoeira Grande, no Maranhão, cercada por mata e palmeiras. É um espaço cuidado por moradores da própria comunidade, que recebem os visitantes. Este site foi criado para organizar as visitas por agendamento e ajudar a cuidar do lugar. |
| a-lagoa.html | 113 | título | Orientações para visitantes |
| a-lagoa.html | 116 | aviso | Carregando… |
| a-lagoa.html | 122 | título | Avisos |
| a-lagoa.html | 125 | aviso | Carregando… |
| a-lagoa.html | 136 | título | Informações |
| a-lagoa.html | 139 | aviso | Carregando… |
| a-lagoa.html | 150 | título | Como chegar |
| a-lagoa.html | 152 | parágrafo | A Lagoa do Coroatá fica em Cachoeira Grande, no Maranhão. |
| a-lagoa.html | 154 | botão | Abrir no Google Maps (abre em nova aba) |
| a-lagoa.html | 161 | título | Contato |
| a-lagoa.html | 172 | título | Quer visitar? |
| a-lagoa.html | 173 | parágrafo | As reservas têm limite de 50 pessoas por dia de visita. Garanta a sua vaga pelo site. |
| a-lagoa.html | 175 | botão | Agendar visita |
| js/a-lagoa.js | 16 | mensagem de lista vazia | Nenhum aviso no momento. |
| js/a-lagoa.js | 64 | mensagem de erro | Não foi possível carregar as informações da lagoa. ${mensagemDoErro(erro)} |
| js/a-lagoa.js | 69 | aviso | Indisponível no momento. |

## Galeria

| Arquivo | Linha | Tipo | Texto |
|---|---|---|---|
| galeria.html | 6 | título | Galeria · Lagoa do Coroatá |
| galeria.html | 20 | título | Fotos |
| galeria.html | 21 | título | Galeria |
| galeria.html | 22 | descrição de seção | Escolha um local para filtrar. Clique em uma foto para ver maior. |
| galeria.html | 41 | botão | Anterior |
| galeria.html | 42 | botão | Próxima |
| galeria.html | 43 | botão | Fechar |
| js/galeria-dados.js | 16 | botão | A lagoa |
| js/galeria-dados.js | 17 | parágrafo | Águas verdes da Lagoa do Coroatá cercadas pela mata |
| js/galeria-dados.js | 25 | botão | Margens |
| js/galeria-dados.js | 26 | parágrafo | Margem da lagoa com deck de madeira |
| js/galeria-dados.js | 34 | botão | Visitação |
| js/galeria-dados.js | 35 | parágrafo | Deck e área de apoio sobre a lagoa |
| js/galeria-dados.js | 43 | botão | A lagoa |
| js/galeria-dados.js | 44 | parágrafo | Águas claras da lagoa vistas do deck |
| js/galeria-dados.js | 52 | botão | Margens |
| js/galeria-dados.js | 53 | parágrafo | Caminho de acesso à lagoa entre as árvores |
| js/galeria-dados.js | 61 | botão | Visitação |
| js/galeria-dados.js | 62 | parágrafo | Visitantes na lagoa |
| js/galeria.js | 58 | botão | Todos |
| js/galeria.js | 82 | mensagem de lista vazia | Nenhuma foto neste local ainda. |
| js/galeria.js | 87 | aviso | ${visiveis.length} ${visiveis.length === 1 ? "foto" : "fotos"} |
| js/galeria.js | 88 | aviso | ${visiveis.length} ${visiveis.length === 1 ? "foto" : "fotos"} em ${filtroAtual} |
| js/galeria.js | 117 | aviso | ${indiceAberto + 1} de ${visiveis.length} |

## Disponibilidade

| Arquivo | Linha | Tipo | Texto |
|---|---|---|---|
| disponibilidade.html | 6 | título | Disponibilidade · Lagoa do Coroatá |
| disponibilidade.html | 20 | título | Planeje a visita |
| disponibilidade.html | 21 | título | Disponibilidade |
| disponibilidade.html | 22 | descrição de seção | Veja quantas vagas ainda há para reservar em cada dia. As reservas têm limite de 50 pessoas por dia de visita. |
| disponibilidade.html | 31 | título | Consultar uma data |
| disponibilidade.html | 36 | rótulo de campo | Dia da visita |
| disponibilidade.html | 39 | botão | Consultar |
| disponibilidade.html | 50 | título | Próximos 30 dias |
| disponibilidade.html | 52 | dica | Escolha um dia da lista para ver os detalhes acima. |
| disponibilidade.html | 54 | botão | Atualizar |
| disponibilidade.html | 59 | aviso | Carregando… |
| js/disponibilidade.js | 72 | aviso | Lotado |
| js/disponibilidade.js | 73 | aviso | Poucas vagas |
| js/disponibilidade.js | 74 | aviso | Vagas disponíveis |
| js/disponibilidade.js | 102 | mensagem de erro | Escolha uma data. |
| js/disponibilidade.js | 103 | mensagem de erro | Digite uma data válida. |
| js/disponibilidade.js | 104 | mensagem de erro | Escolha uma data a partir de hoje. |
| js/disponibilidade.js | 113 | aviso | Consultando ${formatarData(data)}… |
| js/disponibilidade.js | 124 | mensagem de erro | Não foi possível consultar ${formatarData(data)}. ${mensagemDoErro(erro)} |
| js/disponibilidade.js | 151 | botão | Agendar para esta data |
| js/disponibilidade.js | 152 | aviso | As reservas para este dia se esgotaram. Escolha outra data na lista abaixo. |
| js/disponibilidade.js | 155 | botão | Agendar para esta data |
| js/disponibilidade.js | 159 | título | ${formatarDataExtenso(data)} (${formatarData(data)}) |
| js/disponibilidade.js | 160 | rótulo de campo | Situação: |
| js/disponibilidade.js | 162 | rótulo de campo | Pessoas com reserva na data |
| js/disponibilidade.js | 163 | rótulo de campo | Vagas restantes |
| js/disponibilidade.js | 164 | rótulo de campo | Ocupação |
| js/disponibilidade.js | 169-170 | parágrafo | Hoje também entram pessoas sem reserva; veja as vagas agora na página inicial. |
| js/disponibilidade.js | 207 | aviso | Consultando os próximos 30 dias… |
| js/disponibilidade.js | 214 | aviso | Consultando… |
| js/disponibilidade.js | 237 | descrição de seção | Situação das reservas de ${formatarData(datas[0])} a ${formatarData(datas[datas.length - 1])} |
| js/disponibilidade.js | 240 | rótulo de campo | Data |
| js/disponibilidade.js | 241 | rótulo de campo | Dia da semana |
| js/disponibilidade.js | 242 | rótulo de campo | Situação |
| js/disponibilidade.js | 265 | mensagem de erro | — (não foi possível consultar) |
| js/disponibilidade.js | 276 | mensagem de erro | Não foi possível consultar ${dias} (marcados com —). Use "Atualizar" para tentar de novo. |
| js/disponibilidade.js | 280 | aviso | Atualizado às ${hora.format(new Date())}. |

## Entrar e cadastro

| Arquivo | Linha | Tipo | Texto |
|---|---|---|---|
| entrar.html | 6 | título | Entrar ou criar conta · Lagoa do Coroatá |
| entrar.html | 20 | título | Sua conta |
| entrar.html | 21 | título | Entrar ou criar conta |
| entrar.html | 22 | descrição de seção | Com uma conta você agenda visitas e acompanha suas reservas. |
| entrar.html | 30 | botão | Entrar |
| entrar.html | 31 | botão | Criar conta |
| entrar.html | 36 | título | Entre com seu e-mail e senha |
| entrar.html | 39 | rótulo de campo | E-mail |
| entrar.html | 46 | rótulo de campo | Senha |
| entrar.html | 50 | botão | Mostrar senha |
| entrar.html | 58 | botão | Entrar |
| entrar.html | 59 | botão | Ainda não tenho conta |
| entrar.html | 66 | título | Cadastre-se para agendar |
| entrar.html | 69 | rótulo de campo | Nome completo |
| entrar.html | 72 | dica | Só letras e espaços. |
| entrar.html | 77 | rótulo de campo | E-mail |
| entrar.html | 84 | rótulo de campo | Celular com DDD |
| entrar.html | 85 | dica | (98) 91234-5678 |
| entrar.html | 88 | dica | 11 números, contando o DDD. |
| entrar.html | 93 | rótulo de campo | Senha |
| entrar.html | 97 | botão | Mostrar senha |
| entrar.html | 104 | rótulo de campo | Repita a senha |
| entrar.html | 113 | botão | Criar conta |
| entrar.html | 114 | botão | Já tenho conta |
| entrar.html | 123 | título | Como funciona |
| entrar.html | 126 | parágrafo | Crie sua conta com nome, e-mail e celular. |
| entrar.html | 127 | parágrafo | Escolha o dia e quantas pessoas vão. As reservas têm limite de 50 pessoas por dia de visita. |
| entrar.html | 128 | parágrafo | Você recebe por e-mail o código da reserva e o QR code. |
| entrar.html | 129 | parágrafo | No dia marcado, informe o código da reserva à equipe. |
| entrar.html | 131 | dica | Precisa desmarcar? Dá para cancelar até a véspera, na Minha área. |
| js/auth.js | 154 | mensagem de erro | O servidor não devolveu o acesso. Tente de novo. |
| js/auth.js | 160 | mensagem de erro | Não foi possível concluir o login. Confira a data e a hora do seu computador. |
| js/auth.js | 180 | mensagem de sucesso | Cadastro feito. Entre com seu e-mail e senha. |
| js/auth.js | 200 | aviso | Entre na sua conta para continuar. |
| js/entrar.js | 78 | mensagem de erro | Informe seu e-mail. |
| js/entrar.js | 79 | mensagem de erro | Digite um e-mail válido, como nome@exemplo.com. |
| js/entrar.js | 80 | mensagem de erro | Informe sua senha. |
| js/entrar.js | 83 | botão | Entrando… |
| js/entrar.js | 125 | mensagem de erro | Informe seu nome. |
| js/entrar.js | 126 | mensagem de erro | Use só letras e espaços, sem números ou símbolos. |
| js/entrar.js | 128 | mensagem de erro | Informe seu e-mail. |
| js/entrar.js | 129 | mensagem de erro | Digite um e-mail válido, como nome@exemplo.com. |
| js/entrar.js | 131 | mensagem de erro | Informe seu celular com DDD. |
| js/entrar.js | 132 | mensagem de erro | O celular precisa ter 11 números, contando o DDD. |
| js/entrar.js | 134 | mensagem de erro | Crie uma senha. |
| js/entrar.js | 135 | mensagem de erro | A senha ainda não atende a todos os requisitos da lista. |
| js/entrar.js | 137 | mensagem de erro | Repita a senha. |
| js/entrar.js | 138 | mensagem de erro | As duas senhas não são iguais. |
| js/entrar.js | 142 | botão | Criando conta… |

## Agendar visita

| Arquivo | Linha | Tipo | Texto |
|---|---|---|---|
| agendar.html | 6 | título | Agendar visita · Lagoa do Coroatá |
| agendar.html | 21 | título | Reserva |
| agendar.html | 22 | título | Agendar visita |
| agendar.html | 23 | descrição de seção | Escolha o dia e quantas pessoas vão. As reservas têm limite de 50 pessoas por dia de visita. |
| agendar.html | 29 | aviso | Verificando seu acesso… |
| agendar.html | 34 | botão | Ver a disponibilidade de outros dias |
| agendar.html | 37 | rótulo de campo | Dia da visita |
| agendar.html | 43 | rótulo de campo | Quantas pessoas, contando você |
| agendar.html | 46 | dica | De 1 a 50 pessoas. |
| agendar.html | 51 | dica | Escolha o dia e a quantidade de pessoas para ver as vagas. |
| agendar.html | 57 | botão | Confirmar reserva |
| agendar.html | 64 | título | Reserva confirmada |
| agendar.html | 68 | rótulo de campo | Código |
| agendar.html | 70 | rótulo de campo | Data |
| agendar.html | 72 | rótulo de campo | Pessoas |
| agendar.html | 74 | rótulo de campo | Status |
| agendar.html | 77 | parágrafo | Enviamos para o seu e-mail o QR code desta reserva. Se não encontrar, confira a caixa de spam. |
| agendar.html | 78 | parágrafo | No dia marcado, informe o código da reserva à equipe. |
| agendar.html | 79 | parágrafo | (preenchido com INFO.valor) |
| agendar.html | 82 | botão | Ver em Minha área |
| agendar.html | 83 | botão | Fazer outra reserva |
| agendar.html | 91 | título | Bom saber |
| agendar.html | 94 | parágrafo | O QR code e o código da reserva chegam por e-mail. |
| agendar.html | 95 | parágrafo | Você pode cancelar até a véspera, na Minha área. |
| agendar.html | 96 | parágrafo | O check-in é feito pela equipe no dia da reserva. |
| agendar.html | 97 | parágrafo | (preenchido com INFO.horario) |
| agendar.html | 98 | parágrafo | (preenchido com INFO.valor) |
| js/agendar.js | 61 | dica | Escolha o dia (a partir de hoje) e de 1 a 50 pessoas para ver as vagas. |
| js/agendar.js | 66 | aviso | Consultando vagas… |
| js/agendar.js | 81 | aviso | Reservas esgotadas |
| js/agendar.js | 82 | aviso | As reservas para ${dia} se esgotaram. Escolha outra data. |
| js/agendar.js | 86 | aviso | Vagas insuficientes |
| js/agendar.js | 87 | aviso | Restam ${plural(restantes ?? 0, "vaga", "vagas")} para ${dia}: não dá para ${plural(quantidade, "pessoa", "pessoas")}. |
| js/agendar.js | 91 | aviso | Há vagas |
| js/agendar.js | 92 | aviso | Restam ${plural(restantes ?? 0, "vaga", "vagas")} para ${dia}. Depois da sua reserva, ficarão ${plural(capacidade.vagasAposReserva ?? 0, "vaga", "vagas")}. |
| js/agendar.js | 97 | mensagem de erro | Não foi possível consultar as vagas. ${mensagemDoErro(erro)} |
| js/agendar.js | 117 | mensagem de erro | Escolha o dia da visita. |
| js/agendar.js | 118 | mensagem de erro | Escolha uma data a partir de hoje. |
| js/agendar.js | 119 | mensagem de erro | Informe um número inteiro de pessoas. |
| js/agendar.js | 120 | mensagem de erro | Informe de 1 a 50 pessoas. |
| js/agendar.js | 125 | mensagem de erro | As reservas para esse dia se esgotaram. Escolha outra data. |
| js/agendar.js | 129 | mensagem de erro | Não há vagas suficientes nesse dia. Escolha outra data ou menos pessoas. |
| js/agendar.js | 133 | botão | Reservando… |

## Minha área

| Arquivo | Linha | Tipo | Texto |
|---|---|---|---|
| minha-area.html | 6 | título | Minha área · Lagoa do Coroatá |
| minha-area.html | 20 | título | Sua conta |
| minha-area.html | 21 | título | Minha área |
| minha-area.html | 22 | descrição de seção | Seus dados e suas reservas. O QR code de cada reserva vai para o seu e-mail. |
| minha-area.html | 28 | aviso | Verificando seu acesso… |
| minha-area.html | 35 | título | Minhas reservas |
| minha-area.html | 39 | aviso | Carregando suas reservas… |
| minha-area.html | 42 | botão | Agendar nova visita |
| minha-area.html | 48 | título | Meus dados |
| minha-area.html | 51 | rótulo de campo | Nome |
| minha-area.html | 53 | rótulo de campo | E-mail |
| minha-area.html | 55 | rótulo de campo | Celular |
| minha-area.html | 58 | dica | Só o nome pode ser alterado por aqui. |
| minha-area.html | 60 | botão | Editar nome |
| minha-area.html | 65 | rótulo de campo | Nome completo |
| minha-area.html | 68 | dica | Só letras e espaços. |
| minha-area.html | 72 | botão | Salvar nome |
| minha-area.html | 73 | botão | Cancelar |
| js/minha-area.js | 62 | mensagem de erro | Informe seu nome. |
| js/minha-area.js | 63 | mensagem de erro | Use só letras e espaços, sem números ou símbolos. |
| js/minha-area.js | 66 | botão | Salvando… |
| js/minha-area.js | 75 | mensagem de sucesso | Nome atualizado. |
| js/minha-area.js | 99 | botão | Cancelar |
| js/minha-area.js | 101 | aviso | A visita é hoje: não dá mais para cancelar. |
| js/minha-area.js | 108 | rótulo de campo | Código |
| js/minha-area.js | 123 | aviso | Carregando suas reservas… |
| js/minha-area.js | 137 | mensagem de lista vazia | Você ainda não tem reservas. Que tal agendar a primeira visita? |
| js/minha-area.js | 148 | mensagem de erro | Não foi possível carregar suas reservas. ${mensagemDoErro(erro)} |
| js/minha-area.js | 161 | título | Cancelar esta reserva? |
| js/minha-area.js | 162-163 | aviso | Reserva ${reserva.codigoReserva \|\| ""} para ${formatarDataExtenso(reserva.data)}, ${plural(reserva.quantidadePessoas ?? 0, "pessoa", "pessoas")}. Depois de cancelada, ela não volta. |
| js/minha-area.js | 164 | botão | Cancelar reserva |
| js/minha-area.js | 165 | botão | Manter reserva |
| js/minha-area.js | 170 | botão | Cancelando… |
| js/minha-area.js | 173 | mensagem de sucesso | Reserva de ${formatarData(reserva.data)} cancelada. |

## Painel da equipe

| Arquivo | Linha | Tipo | Texto |
|---|---|---|---|
| painel.html | 6 | título | Painel da equipe · Lagoa do Coroatá |
| painel.html | 20 | título | Equipe |
| painel.html | 21 | título | Painel |
| painel.html | 28 | aviso | Verificando seu acesso… |
| painel.html | 33 | botão | Atendimento |
| painel.html | 34 | botão | Reservas |
| painel.html | 35 | botão | Visitantes |
| painel.html | 36 | botão | Números |
| painel.html | 46 | título | Agora na lagoa |
| painel.html | 48 | aviso | Carregando a ocupação… |
| painel.html | 51 | rótulo de campo | Pessoas na lagoa agora |
| painel.html | 55 | rótulo de campo | Vagas agora |
| painel.html | 59 | rótulo de campo | Ocupação |
| painel.html | 68 | texto de ajuda do painel | Conta quem fez check-in e quem entrou por registro local. Atualiza sozinho a cada 30 segundos. |
| painel.html | 77 | título | Buscar reserva por código |
| painel.html | 82 | rótulo de campo | Código da reserva |
| painel.html | 87 | botão | Buscar |
| painel.html | 88 | botão | Ler QR code |
| painel.html | 90 | texto de ajuda do painel | Digite o código e aperte Enter, use um leitor USB ou leia o QR code da reserva. |
| painel.html | 97 | rótulo de campo | Fazer check-in automático ao ler |
| painel.html | 99 | texto de ajuda do painel | Vale só para QR code (câmera ou foto) de reserva de hoje com status Confirmada. Desligado, você confirma com um toque no botão. |
| painel.html | 101 | rótulo de campo | Escolher foto do QR |
| painel.html | 103 | texto de ajuda do painel | Use se a câmera não abrir: tire ou escolha uma foto em que o QR code apareça inteiro. |
| painel.html | 114 | título | Registro na entrada (sem reserva) |
| painel.html | 118 | rótulo de campo | Nome do responsável |
| painel.html | 124 | rótulo de campo | Quantidade de pessoas |
| painel.html | 130 | botão | Registrar entrada |
| painel.html | 136 | título | Registros desta aba do navegador |
| painel.html | 137 | texto de ajuda do painel | Os códigos abaixo só aparecem enquanto esta aba do navegador estiver aberta. Anote o código ou informe ao responsável. |
| painel.html | 143 | rótulo de campo | Registrar saída por código |
| painel.html | 147 | botão | Registrar saída |
| painel.html | 160 | título | Reservas por data |
| painel.html | 165 | rótulo de campo | Data |
| painel.html | 171 | aviso | Carregando… |
| painel.html | 178 | título | Todas as reservas |
| painel.html | 181 | aviso | Carregando… |
| painel.html | 192 | título | Visitantes cadastrados |
| painel.html | 196 | rótulo de campo | Filtrar por nome ou e-mail |
| painel.html | 199 | texto de ajuda do painel | O filtro vale só para os visitantes desta página (10 por vez). Para procurar nos outros, troque de página. |
| painel.html | 204 | aviso | Carregando… |
| painel.html | 215 | título | Números |
| painel.html | 218 | título | Hoje |
| painel.html | 220 | aviso | Carregando… |
| painel.html | 222 | texto de ajuda do painel | Vem do tráfego de hoje registrado no sistema (/estatisticas/trafego/hoje). Não é a ocupação ao vivo: essa fica na aba Atendimento. |
| painel.html | 227 | rótulo de campo | Ver outro dia |
| painel.html | 233 | título | Dia escolhido |
| painel.html | 235 | aviso | Carregando… |
| painel.html | 237 | texto de ajuda do painel | Vem das reservas da data escolhida (/estatisticas/data/{data}), sobre o limite de 50 pessoas por dia de visita. |
| painel.html | 244 | título | Ler QR code da reserva |
| painel.html | 249 | texto de ajuda do painel | Aponte a câmera para o QR code da reserva. |
| painel.html | 251 | botão | Fechar |
| js/painel.js | 19 | aviso | Na lagoa |
| js/painel.js | 19 | aviso | Saída registrada |
| js/painel.js | 32 | descrição de seção | Hoje é ${formatarDataExtenso(dataHoje())}. |
| js/painel.js | 212 | aviso | Sem vagas agora: a lagoa atingiu o limite de 50 pessoas ao mesmo tempo. O registro pode ser recusado. |
| js/painel.js | 220 | mensagem de erro | Não foi possível carregar a ocupação agora. ${mensagemDoErro(rOcupacao.reason)} |
| js/painel.js | 222 | aviso | Sem atualização. |
| js/painel.js | 226 | aviso | Atualizado às ${hora.format(new Date())}. |
| js/painel.js | 262 | mensagem de erro | Digite o código da reserva. |
| js/painel.js | 272 | botão | Buscando… |
| js/painel.js | 283 | mensagem de erro | Reserva não encontrada. Confira o código ${codigo}. |
| js/painel.js | 300 | botão | Fazer check-in |
| js/painel.js | 300 | mensagem de sucesso | Check-in feito. |
| js/painel.js | 301 | aviso | O check-in só pode ser feito no dia da reserva (${formatarData(reserva.data)}). |
| js/painel.js | 303 | botão | Fazer check-out |
| js/painel.js | 303 | mensagem de sucesso | Check-out feito. |
| js/painel.js | 304 | aviso | O check-out só pode ser feito no dia da reserva (${formatarData(reserva.data)}). |
| js/painel.js | 306 | aviso | Esta reserva foi cancelada. |
| js/painel.js | 308 | aviso | Esta visita já foi finalizada. |
| js/painel.js | 311 | título | Reserva |
| js/painel.js | 316 | rótulo de campo | Visitante |
| js/painel.js | 317 | rótulo de campo | Data |
| js/painel.js | 318 | rótulo de campo | Pessoas |
| js/painel.js | 319 | rótulo de campo | Status |
| js/painel.js | 331 | botão | Registrando… |
| js/painel.js | 368 | botão | Abrir |
| js/painel.js | 385-386 | aviso | A câmera só funciona em endereço seguro: https, ou localhost/127.0.0.1 no próprio computador. Digite o código, use um leitor USB ou escolha uma foto do QR. |
| js/painel.js | 387 | mensagem de erro | Este navegador não dá acesso à câmera. Digite o código ou escolha uma foto do QR. |
| js/painel.js | 388-389 | mensagem de erro | O acesso à câmera foi negado. Para liberar, toque no ícone de câmera (ou de cadeado) na barra de endereço, permita a câmera para este site e tente de novo. Enquanto isso, digite o código ou escolha uma foto do QR. |
| js/painel.js | 390 | mensagem de erro | Não encontramos nenhuma câmera neste aparelho. Digite o código ou escolha uma foto do QR. |
| js/painel.js | 391 | mensagem de erro | A câmera está sendo usada por outro aplicativo ou aba. Feche-o e tente de novo, ou digite o código. |
| js/painel.js | 392 | mensagem de erro | Não foi possível carregar o leitor de QR code. Recarregue a página ou digite o código. |
| js/painel.js | 393 | mensagem de erro | Não foi possível abrir a câmera. Digite o código ou escolha uma foto do QR. |
| js/painel.js | 455 | aviso | Abrindo a câmera… |
| js/painel.js | 487 | texto de ajuda do painel | Aponte a câmera para o QR code da reserva. |
| js/painel.js | 498 | mensagem de erro | QR não reconhecido. Texto lido: "${resumir(texto)}". Aponte para o QR code da reserva. |
| js/painel.js | 562 | aviso | Fazendo o check-in automático… |
| js/painel.js | 568 | mensagem de sucesso | Check-in automático feito: ${quem}${plural(reserva.quantidadePessoas ?? 0, "pessoa", "pessoas")} (reserva ${codigo}). |
| js/painel.js | 574 | mensagem de erro | O check-in automático não foi feito. ${mensagemDoErro(erro)} |
| js/painel.js | 584 | aviso | Lendo a foto… |
| js/painel.js | 589 | mensagem de erro | Não encontramos um QR code nessa foto. Tente outra, mais de perto e com boa luz, ou digite o código. |
| js/painel.js | 595 | mensagem de erro | QR não reconhecido. Texto lido: "${resumir(texto)}". Ele não traz um código de reserva. |
| js/painel.js | 601 | mensagem de erro | Não foi possível ler a foto. Tente outra imagem ou digite o código. |
| js/painel.js | 651 | mensagem de erro | Informe o nome do responsável. |
| js/painel.js | 652 | mensagem de erro | Informe de 1 a 50 pessoas. |
| js/painel.js | 655 | botão | Registrando… |
| js/painel.js | 670 | mensagem de sucesso | Entrada registrada. Código: ${registro?.codigoRegistro \|\| "—"}. |
| js/painel.js | 687 | mensagem de erro | Digite o código do registro. |
| js/painel.js | 688 | botão | Registrando… |
| js/painel.js | 694 | mensagem de sucesso | Saída registrada para o código ${codigo}. |
| js/painel.js | 712 | mensagem de lista vazia | Nenhum registro feito nesta aba do navegador ainda. |
| js/painel.js | 736 | botão | Registrando… |
| js/painel.js | 741 | mensagem de sucesso | Saída registrada para o código ${registro.codigoRegistro}. |
| js/painel.js | 749 | botão | Registrar saída |
| js/painel.js | 778 | aviso | Carregando reservas… |
| js/painel.js | 785 | mensagem de lista vazia | Nenhuma reserva para ${formatarData(data)}. |
| js/painel.js | 797-798 | descrição de seção | Reservas de ${formatarData(data)}: ${plural(lista.length, "reserva", "reservas")}, ${plural(pessoas, "pessoa", "pessoas")} sem contar as canceladas |
| js/painel.js | 802 | rótulo de campo | Código |
| js/painel.js | 803 | rótulo de campo | Visitante |
| js/painel.js | 804 | rótulo de campo | Pessoas |
| js/painel.js | 805 | rótulo de campo | Status |
| js/painel.js | 825 | mensagem de erro | Não foi possível carregar as reservas. ${mensagemDoErro(erro)} |
| js/painel.js | 841 | aviso | Carregando reservas… |
| js/painel.js | 855 | mensagem de lista vazia | Nenhuma reserva feita ainda. |
| js/painel.js | 861 | descrição de seção | ${plural(total, "reserva", "reservas")} no total |
| js/painel.js | 864 | rótulo de campo | Código |
| js/painel.js | 865 | rótulo de campo | Data |
| js/painel.js | 866 | rótulo de campo | Pessoas |
| js/painel.js | 867 | rótulo de campo | Status |
| js/painel.js | 893 | mensagem de erro | Não foi possível carregar as reservas. ${mensagemDoErro(erro)} |
| js/painel.js | 926 | aviso | Carregando visitantes… |
| js/painel.js | 939 | mensagem de lista vazia | Nenhum visitante cadastrado ainda. |
| js/painel.js | 955 | rótulo de campo | Nome |
| js/painel.js | 956 | rótulo de campo | E-mail |
| js/painel.js | 974 | mensagem de erro | Não foi possível carregar os visitantes. ${mensagemDoErro(erro)} |
| js/painel.js | 1002 | mensagem de lista vazia | Nenhum visitante desta página tem "${termoOriginal}" no nome ou no e-mail. |
| js/painel.js | 1005 | aviso | Mostrando ${visiveis} de ${linhasVisitantes.length} visitantes desta página. |
| js/painel.js | 1023 | rótulo de campo | Entradas registradas hoje |
| js/painel.js | 1023 | rótulo de campo | Vagas restantes hoje |
| js/painel.js | 1023 | rótulo de campo | Ocupação de hoje |
| js/painel.js | 1024 | rótulo de campo | Pessoas com reserva no dia |
| js/painel.js | 1024 | rótulo de campo | Vagas para reserva no dia |
| js/painel.js | 1024 | rótulo de campo | Ocupação reservada do dia |
| js/painel.js | 1043 | aviso | Carregando… |
| js/painel.js | 1050 | mensagem de erro | Não foi possível carregar os números. ${mensagemDoErro(erro)} |
| js/painel.js | 1062 | título | Dia escolhido: ${formatarData(data)} |

## Funcionários

| Arquivo | Linha | Tipo | Texto |
|---|---|---|---|
| funcionarios.html | 6 | título | Funcionários · Lagoa do Coroatá |
| funcionarios.html | 20 | título | Administração |
| funcionarios.html | 21 | título | Funcionários |
| funcionarios.html | 22 | descrição de seção | Cadastre e mantenha a equipe que usa o painel. |
| funcionarios.html | 28 | aviso | Verificando seu acesso… |
| funcionarios.html | 35 | título | Equipe cadastrada |
| funcionarios.html | 38 | aviso | Carregando… |
| funcionarios.html | 45 | título | Novo funcionário |
| funcionarios.html | 47 | dica | Todo funcionário novo entra como colaborador. |
| funcionarios.html | 51 | rótulo de campo | Nome |
| funcionarios.html | 58 | rótulo de campo | E-mail |
| funcionarios.html | 65 | rótulo de campo | Senha |
| funcionarios.html | 69 | botão | Mostrar senha |
| funcionarios.html | 71 | dica | Deixe em branco para manter a senha atual. |
| funcionarios.html | 79 | botão | Cadastrar funcionário |
| funcionarios.html | 80 | botão | Cancelar edição |
| js/funcionarios.js | 37 | aviso | Carregando… |
| js/funcionarios.js | 49 | mensagem de lista vazia | Nenhum funcionário cadastrado ainda. |
| js/funcionarios.js | 59 | mensagem de erro | Não foi possível carregar a lista. ${mensagemDoErro(erro)} |
| js/funcionarios.js | 71 | descrição de seção | ${total} ${total === 1 ? "funcionário cadastrado" : "funcionários cadastrados"} |
| js/funcionarios.js | 74 | rótulo de campo | Nome |
| js/funcionarios.js | 75 | rótulo de campo | E-mail |
| js/funcionarios.js | 90 | botão | Editar |
| js/funcionarios.js | 95 | botão | Excluir |
| js/funcionarios.js | 111 | título | Excluir funcionário? |
| js/funcionarios.js | 112 | aviso | ${nome} perderá o acesso ao painel. Essa ação não pode ser desfeita. |
| js/funcionarios.js | 113 | botão | Excluir |
| js/funcionarios.js | 114 | botão | Voltar |
| js/funcionarios.js | 119 | botão | Excluindo… |
| js/funcionarios.js | 123 | mensagem de sucesso | ${nome} foi excluído(a). |
| js/funcionarios.js | 162 | mensagem de erro | Informe o nome. |
| js/funcionarios.js | 163 | mensagem de erro | Informe o e-mail. |
| js/funcionarios.js | 164 | mensagem de erro | Digite um e-mail válido, como nome@exemplo.com. |
| js/funcionarios.js | 165 | mensagem de erro | Crie uma senha. |
| js/funcionarios.js | 166 | mensagem de erro | A senha ainda não atende a todos os requisitos da lista. |
| js/funcionarios.js | 169 | botão | Salvando… |
| js/funcionarios.js | 175 | mensagem de sucesso | Dados atualizados. |
| js/funcionarios.js | 181 | mensagem de sucesso | ${dados.nome} foi cadastrado(a) como colaborador(a). |
| js/funcionarios.js | 196 | título | Editar funcionário |
| js/funcionarios.js | 197 | dica | Editando ${funcionario.nome \|\| funcionario.email \|\| ""}. |
| js/funcionarios.js | 202 | botão | Salvar alterações |
| js/funcionarios.js | 215 | título | Novo funcionário |
| js/funcionarios.js | 216 | dica | Todo funcionário novo entra como colaborador. |
| js/funcionarios.js | 218 | botão | Cadastrar funcionário |

## Política de privacidade

| Arquivo | Linha | Tipo | Texto |
|---|---|---|---|
| politica-privacidade.html | 6 | título | Política de privacidade · Lagoa do Coroatá |
| politica-privacidade.html | 20 | título | Privacidade |
| politica-privacidade.html | 21 | título | Política de privacidade |
| politica-privacidade.html | 22 | descrição de seção | Como este site trata os seus dados. |
| politica-privacidade.html | 30 | título | Quem somos |
| politica-privacidade.html | 32 | parágrafo | Este site é um projeto acadêmico (TCC) de gestão de visitas à Lagoa do Coroatá, em Cachoeira Grande (MA). |
| politica-privacidade.html | 33 | parágrafo | Responsável: Anderson, autor do projeto. Contato: [INFO.email]. |
| politica-privacidade.html | 38 | título | Quais dados guardamos |
| politica-privacidade.html | 41 | parágrafo | Nome, e-mail e celular. |
| politica-privacidade.html | 42 | parágrafo | Os dados das reservas: data, quantidade de pessoas, código e situação. |
| politica-privacidade.html | 43 | parágrafo | Os registros de entrada e saída. |
| politica-privacidade.html | 45 | parágrafo | O navegador guarda uma chave de acesso para manter você conectado. |
| politica-privacidade.html | 50 | título | Para que usamos |
| politica-privacidade.html | 53 | parágrafo | Criar e gerenciar sua conta e suas reservas. |
| politica-privacidade.html | 54 | parágrafo | Controlar a quantidade de visitantes. |
| politica-privacidade.html | 55 | parágrafo | Enviar por e-mail a confirmação com o QR code da reserva. |
| politica-privacidade.html | 61 | título | Com quem compartilhamos |
| politica-privacidade.html | 63 | parágrafo | Os dados ficam com a equipe responsável pela lagoa e não são vendidos nem usados para propaganda. |
| politica-privacidade.html | 68 | título | Por quanto tempo |
| politica-privacidade.html | 70 | parágrafo | Enquanto a conta existir. |
| politica-privacidade.html | 75 | título | Seus direitos |
| politica-privacidade.html | 77 | parágrafo | Você pode pedir acesso, correção ou exclusão dos seus dados pelo e-mail de contato: [INFO.email]. |
| politica-privacidade.html | 82 | título | Projeto em teste |
| politica-privacidade.html | 84 | parágrafo | O site está em fase de testes e pode mudar. |

## Rodapé

Montado por `js/layout.js` em todas as páginas. Os contatos vêm de `js/config.js` (INFO).

| Arquivo | Linha | Tipo | Texto |
|---|---|---|---|
| js/layout.js | 500 | título | Lagoa do Coroatá |
| js/layout.js | 501 | descrição de seção | Cachoeira Grande · Maranhão |
| js/layout.js | 504 | título | Contato |
| js/layout.js | 508 | título | Privacidade |
| js/layout.js | 509 | botão | Política de privacidade |
| js/layout.js | 513 | parágrafo | © ${ano} Lagoa do Coroatá |
| js/layout.js | 570 | rótulo de campo | WhatsApp: |
| js/layout.js | 571 | rótulo de campo | E-mail: |
| js/layout.js | 572 | rótulo de campo | Atendimento: |

## Mensagens comuns (aparecem em várias páginas)

Mensagens de `js/api.js`, `js/auth.js` e `js/layout.js` usadas por várias telas (erros por código HTTP, validação de senha, paginação, status, confirmação).

| Arquivo | Linha | Tipo | Texto |
|---|---|---|---|
| js/api.js | 7 | mensagem de erro | Algo deu errado. Tente novamente em instantes. |
| js/api.js | 8 | mensagem de erro | Não foi possível falar com o servidor |
| js/api.js | 9 | mensagem de erro | Sua sessão terminou. Entre de novo para continuar. |
| js/api.js | 13 | mensagem de erro | Confira os dados informados e tente de novo. |
| js/api.js | 14 | mensagem de erro | E-mail ou senha inválidos. |
| js/api.js | 15 | mensagem de erro | Você não tem permissão para acessar este recurso. |
| js/api.js | 16 | mensagem de erro | Não encontramos o que você procurou. |
| js/api.js | 17 | mensagem de erro | Não foi possível concluir porque já existe um registro igual ou há um conflito. |
| js/api.js | 18 | mensagem de erro | Erro inesperado no servidor. Tente novamente em instantes. |
| js/auth.js | 213 | aviso | Você não tem permissão para acessar aquela página. |
| js/layout.js | 8 | aviso | [TEXTO A PREENCHER] |
| js/layout.js | 133 | aviso | Confirmada |
| js/layout.js | 134 | aviso | Check-in feito |
| js/layout.js | 135 | aviso | Cancelada |
| js/layout.js | 136 | aviso | Finalizada |
| js/layout.js | 137 | aviso | Na lagoa |
| js/layout.js | 214 | mensagem de erro | Confira os campos destacados. |
| js/layout.js | 239 | dica | De 8 a 20 caracteres |
| js/layout.js | 240 | dica | Uma letra maiúscula |
| js/layout.js | 241 | dica | Uma letra minúscula |
| js/layout.js | 242 | dica | Um número |
| js/layout.js | 243 | dica | Um destes símbolos: @ $ ! % * ? & |
| js/layout.js | 245 | dica | Só letras sem acento, números e esses símbolos (sem espaço) |
| js/layout.js | 312 | botão | Anterior |
| js/layout.js | 313 | aviso | Página ${atual + 1} de ${total} |
| js/layout.js | 317 | botão | Próxima |
| js/layout.js | 324 | botão | Confirmar |
| js/layout.js | 324 | botão | Voltar |
| js/layout.js | 369 | mensagem de erro | ${mensagemDoErro(erro)} Recarregue a página para tentar de novo. |

## Dados fixos do local (js/config.js → INFO)

Escritos uma vez e colocados pelo `layout.js` em todo elemento com `data-info="chave"`.

| Arquivo | Linha | Tipo | Chave | Onde aparece | Texto |
|---|---|---|---|---|---|
| js/config.js | 22 | parágrafo | horario | agendar.html, index.html | A lagoa funciona das 7h às 18h, todos os dias, inclusive feriados. |
| js/config.js | 23 | parágrafo | valor | agendar.html, index.html | A visita custa R$ 50,00 por pessoa, pago no local, na entrada. Crianças pagam o mesmo valor. Moradores da comunidade não pagam. O site não cobra nada. |
| js/config.js | 26 | parágrafo | horarioCurto | a-lagoa.html | 7h às 18h, todos os dias, inclusive feriados |
| js/config.js | 27 | parágrafo | valorCurto | a-lagoa.html | R$ 50,00 por pessoa (crianças pagam o mesmo valor, moradores da comunidade não pagam) |
| js/config.js | 28 | parágrafo | limiteCurto | a-lagoa.html | 50 pessoas por dia |
| js/config.js | 29 | parágrafo | pagamentoCurto | a-lagoa.html | No local |
| js/config.js | 30 | parágrafo | creditoFotos | a-lagoa.html, index.html | Foto: Anderson |
| js/config.js | 31 | parágrafo | whatsapp | rodapé e cartão Contato (data-contato) | (98) 90000-0000 |
| js/config.js | 32 | parágrafo | email | politica-privacidade.html, rodapé e cartão Contato (data-contato) | lagoacoroata@gmail.com |
| js/config.js | 33 | parágrafo | atendimento | rodapé e cartão Contato (data-contato) | equipe da lagoa |
| js/config.js | 34 | aviso | avisoProjeto | rodapé | Projeto acadêmico (TCC). Contatos de demonstração. |

## Textos do servidor (GET /consultar/institucional)

Copiados da resposta da API em 05/12/2026. O front não altera esses textos; só escolhe onde mostrar.

| Bloco | Campo | Tipo | Onde aparece | Texto |
|---|---|---|---|---|
| Sobre a lagoa (`sobreLagoaResponseDto`) | titulo | título | A Lagoa (“Sobre a lagoa”). O título do servidor não aparece quando repete o da seção. | Sobre a Lagoa do Coroatá |
| Sobre a lagoa (`sobreLagoaResponseDto`) | conteudo | parágrafo | A Lagoa (“Sobre a lagoa”). O título do servidor não aparece quando repete o da seção. | A Lagoa do Coroatá é um espaço natural que possui importância turística e ambiental para a região, atraindo visitantes interessados em conhecer e aproveitar suas características naturais. Ao longo de sua trajetória, a lagoa passou por diferentes momentos, incluindo um período de degradação que ameaçou suas condições naturais e mobilizou ações voltadas à sua recuperação e preservação. A recuperação do espaço contribuiu para que a lagoa voltasse a ser reconhecida como um local de visitação, mantendo sua relevância para a região. Com o crescimento do interesse turístico, principalmente em períodos de maior movimento, tornou-se cada vez mais importante conciliar a visitação com os cuidados necessários para preservar o ambiente. Atualmente, a Lagoa do Coroatá representa um espaço de lazer, turismo e contato com a natureza, cuja conservação depende também da conscientização de quem a visita. Conhecer sua trajetória e compreender a importância de preservar suas características naturais contribui para que a experiência turística aconteça de forma responsável e sustentável. |
| Orientações (`orientacoesVisitantes`) | titulo | título | A Lagoa (completo) e Início, “Antes de vir” (título + 1ª frase). | Orientações aos visitantes |
| Orientações (`orientacoesVisitantes`) | conteudo | parágrafo | A Lagoa (completo) e Início, “Antes de vir” (título + 1ª frase). | Durante a visita, recomenda-se respeitar as orientações da comunidade gestora, preservar o ambiente natural, evitar o descarte inadequado de resíduos e contribuir para a conservação do espaço. |
| Informações (`informacoesResponseDto`) | titulo | título | A Lagoa (completo) e Início, “Antes de vir” (título + 1ª frase). | Informações para visitação |
| Informações (`informacoesResponseDto`) | conteudo | parágrafo | A Lagoa (completo) e Início, “Antes de vir” (título + 1ª frase). | A visitação à Lagoa do Coroatá está sujeita às condições de funcionamento do local e à capacidade disponível para o período. Recomenda-se que o visitante consulte previamente as informações disponibilizadas pela plataforma antes de se deslocar até a Lagoa. |
| Avisos (`avisosResponseDto`) | titulo | título | A Lagoa (cartão Avisos) e faixa do topo de todas as páginas (título como rótulo + conteúdo). | Aviso aos visitantes |
| Avisos (`avisosResponseDto`) | conteudo | parágrafo | A Lagoa (cartão Avisos) e faixa do topo de todas as páginas (título como rótulo + conteúdo). | As condições de visitação podem sofrer alterações conforme a capacidade de atendimento e as condições de funcionamento da Lagoa. Consulte as informações disponíveis na plataforma antes de realizar sua visita. |

### Onde o administrador edita esses textos

- **No swagger (`docs/swagger.json`) não existe endpoint de edição.** A única rota é `GET /consultar/institucional` (tag `institucional-controller`, operação `consultarInstitucional`). Não há POST, PUT nem DELETE para Sobre, Orientações, Informações ou Avisos, e nenhuma outra rota usa os schemas `SobreLagoaResponseDto`, `OrientacoesVisitantesResponseDto`, `InformacoesResponseDto` ou `AvisosResponseDto`.
- O código do back-end (controller) não está nesta pasta nem foi encontrado nesta máquina, então não deu para confirmar de onde os textos saem (código fixo, banco de dados ou arquivo de configuração). Pelo que a API expõe hoje, o administrador **não consegue editá-los pelo site nem pela API**; a mudança teria de ser feita direto no back-end.

## Só para leitor de tela (fora da contagem principal)

Não aparecem na tela, mas são lidos por quem usa leitor de tela: `aria-label`, `aria-valuetext`, `alt` de imagens e textos com a classe `visualmente-oculto`.

| Página | Arquivo | Linha | Texto |
|---|---|---|---|
| Cabeçalho | js/layout.js | 430 | Conectado como |
| Cabeçalho | js/layout.js | 443 | Conectado como |
| Cabeçalho | js/layout.js | 455 | Principal |
| Início | index.html | 33 | (alt) Água verde e transparente da lagoa vista de um deck de madeira, com mata alta e céu azul |
| Início | index.html | 70 | (aria-label) Ocupação da lagoa agora |
| Início | js/inicio.js | 103 | ${arredondado}% da capacidade ocupada |
| Início | js/inicio.js | 108 | Ocupação indisponível |
| A Lagoa | a-lagoa.html | 80 | (alt) Margem da lagoa com um deck de madeira e a mata ao fundo |
| A Lagoa | a-lagoa.html | 86 | (alt) Deck de madeira e pergolado sobre a água da lagoa, com palmeiras refletidas |
| A Lagoa | a-lagoa.html | 108 | (aria-label) Orientações e avisos |
| A Lagoa | a-lagoa.html | 145 | (aria-label) Como chegar e contato |
| Galeria | galeria.html | 28 | (aria-label) Filtrar fotos por local |
| Galeria | js/galeria-dados.js | 18 | Lagoa de águas verdes cercada por mata densa e palmeiras |
| Galeria | js/galeria-dados.js | 27 | Margem da lagoa com um deck de madeira e a mata ao fundo |
| Galeria | js/galeria-dados.js | 36 | Deck de madeira e pergolado sobre a água da lagoa, com palmeiras refletidas |
| Galeria | js/galeria-dados.js | 45 | Água verde e transparente da lagoa vista de um deck de madeira, com mata alta e céu azul |
| Galeria | js/galeria-dados.js | 54 | Cerca de arame e estacas de madeira, caminho de terra e a lagoa vista entre as árvores |
| Galeria | js/galeria-dados.js | 63 | Visitantes na água verde da lagoa, com plataformas de madeira, palmeiras ao fundo e dois patos pretos na água |
| Galeria | js/galeria.js | 97 | Ampliar foto: ${foto.alt \|\| foto.legenda} |
| Disponibilidade | js/disponibilidade.js | 141 | Ocupação das reservas na data |
| Disponibilidade | js/disponibilidade.js | 145 | ${Math.round(percentual)}% das vagas reservadas |
| Disponibilidade | js/disponibilidade.js | 145 | Ocupação indisponível |
| Disponibilidade | js/disponibilidade.js | 219 | Ver detalhes de ${semana}, ${formatarData(data)} |
| Disponibilidade | js/disponibilidade.js | 235 | Situação dos próximos 30 dias |
| Entrar e cadastro | entrar.html | 29 | (aria-label) Escolha entre entrar e criar conta |
| Entrar e cadastro | entrar.html | 99 | (aria-label) A senha precisa ter |
| Minha área | minha-area.html | 41 | (aria-label) Páginas de reservas |
| Minha área | js/minha-area.js | 97 | Cancelar a reserva ${reserva.codigoReserva \|\| ""} de ${formatarData(reserva.data)} |
| Painel da equipe | painel.html | 32 | (aria-label) Seções do painel |
| Painel da equipe | painel.html | 64 | (aria-label) Ocupação da lagoa agora |
| Painel da equipe | painel.html | 183 | (aria-label) Páginas de reservas |
| Painel da equipe | painel.html | 206 | (aria-label) Páginas de visitantes |
| Painel da equipe | js/painel.js | 202 | ${arredondado}% da capacidade ocupada |
| Painel da equipe | js/painel.js | 206 | Ocupação indisponível |
| Painel da equipe | js/painel.js | 313 | Reserva ${codigo \|\| ""} |
| Painel da equipe | js/painel.js | 366 | Abrir a reserva ${codigo} no atendimento |
| Painel da equipe | js/painel.js | 734 | Registrar saída do código ${registro.codigoRegistro} |
| Painel da equipe | js/painel.js | 794 | Tabela de reservas da data |
| Painel da equipe | js/painel.js | 806 | Ações |
| Painel da equipe | js/painel.js | 859 | Tabela de todas as reservas |
| Painel da equipe | js/painel.js | 868 | Ações |
| Painel da equipe | js/painel.js | 950 | Tabela de visitantes |
| Funcionários | funcionarios.html | 39 | (aria-label) Páginas de funcionários |
| Funcionários | funcionarios.html | 72 | (aria-label) A senha precisa ter |
| Funcionários | js/funcionarios.js | 69 | Tabela de funcionários |
| Funcionários | js/funcionarios.js | 76 | Ações |
| Funcionários | js/funcionarios.js | 88 | Editar ${f.nome \|\| f.email \|\| "funcionário"} |
| Funcionários | js/funcionarios.js | 93 | Excluir ${f.nome \|\| f.email \|\| "funcionário"} |
| Mensagens comuns (aparecem em várias páginas) | js/layout.js | 275 | Atendido: |
| Mensagens comuns (aparecem em várias páginas) | js/layout.js | 275 | Pendente: |

## Textos que repetem a mesma ideia

Só a lista, sem sugestão de troca. Cada item mostra onde a ideia aparece.

1. **Limite de 50 pessoas por dia de visita** (a frase “As reservas têm limite de 50 pessoas por dia de visita.” aparece igual em 7 lugares)
   - index.html 23 (banner), 151 (pergunta frequente), 188 (“Quer visitar?”)
   - a-lagoa.html 173 (“Quer visitar?”)
   - agendar.html 23, disponibilidade.html 22, entrar.html 127
   - variações: INFO.limiteCurto “50 pessoas por dia” (A Lagoa); painel.html 237 “sobre o limite de 50 pessoas por dia de visita”; agendar.html 46 e js/agendar.js 120 / js/painel.js 652 “De 1 a 50 pessoas” / “Informe de 1 a 50 pessoas.”
2. **Limite de 50 pessoas ao mesmo tempo**: index.html 151 (“a lagoa recebe no máximo 50 pessoas ao mesmo tempo”) e js/painel.js 212 (“a lagoa atingiu o limite de 50 pessoas ao mesmo tempo”).
3. **Faixa “Quer visitar?” idêntica** (título, frase “Garanta a sua vaga pelo site.” e botão) em index.html 187-190 e a-lagoa.html 172-175.
4. **Botão/link “Agendar visita”**: 5 vezes nos arquivos (menu em todas as páginas, banner e faixa final da Início, faixa final da A Lagoa, título da página Agendar). Na Início aparecem 3 ao mesmo tempo (menu, banner, faixa final).
5. **Código e QR code chegam por e-mail**
   - index.html 99 (Passo 2), 163 (pergunta “Como recebo minha reserva?”)
   - agendar.html 77 (confirmação) e 94 (“Bom saber”)
   - entrar.html 128 (“Como funciona”), minha-area.html 22 (descrição), politica-privacidade.html 55
6. **“Se não encontrar, confira a caixa de spam.”**: index.html 99 e agendar.html 77.
7. **Informar o código à equipe no dia**: “No dia marcado, informe o código da reserva à equipe.” igual em agendar.html 78, entrar.html 129 e index.html 163; variação em index.html 104-105 (Passo 3: “mostre o QR code ou informe o código da reserva à equipe”).
8. **Cancelar até a véspera**: index.html 169 (“Pode, até a véspera da visita, na sua Minha área.”), agendar.html 95 (“Você pode cancelar até a véspera, na Minha área.”), entrar.html 131 (“Dá para cancelar até a véspera, na Minha área.”). Complemento: js/minha-area.js 101 (“A visita é hoje: não dá mais para cancelar.”).
9. **Escolher o dia e quantas pessoas vão**: agendar.html 23 e entrar.html 127 (“Escolha o dia e quantas pessoas vão.”), index.html 93 (“escolha o dia e diga quantas pessoas vão”), agendar.html 51 (“Escolha o dia e a quantidade de pessoas para ver as vagas.”), js/agendar.js 61 (“Escolha o dia (a partir de hoje) e de 1 a 50 pessoas para ver as vagas.”).
10. **Reservas esgotadas**: js/agendar.js 82 (“As reservas para ${dia} se esgotaram. Escolha outra data.”), js/agendar.js 125 (“As reservas para esse dia se esgotaram. Escolha outra data.”), js/disponibilidade.js 152 (“As reservas para este dia se esgotaram. Escolha outra data na lista abaixo.”).
11. **Onde fica a lagoa**: “A Lagoa do Coroatá fica em Cachoeira Grande, no Maranhão” abre dois blocos da mesma página (a-lagoa.html 102, História, e 152, Como chegar). “Cachoeira Grande · Maranhão” aparece em index.html 21, a-lagoa.html 20 e no rodapé (js/layout.js 501); “Cachoeira Grande · MA” no cabeçalho (js/layout.js 467); politica-privacidade.html 32 repete a localização.
12. **Valor da visita duas vezes na mesma tela**: agendar.html 79 (cartão da reserva confirmada) e 98 (“Bom saber”) mostram o mesmo INFO.valor. O valor também aparece em duas versões: INFO.valor (Início e Agendar) e INFO.valorCurto (A Lagoa); o mesmo para INFO.horario e INFO.horarioCurto.
13. **Textos do servidor que dizem a mesma coisa**
   - Avisos (“As condições de visitação podem sofrer alterações conforme a capacidade de atendimento e as condições de funcionamento da Lagoa. Consulte as informações disponíveis na plataforma antes de realizar sua visita.”) e Informações (“A visitação à Lagoa do Coroatá está sujeita às condições de funcionamento do local e à capacidade disponível para o período. Recomenda-se que o visitante consulte previamente as informações disponibilizadas pela plataforma antes de se deslocar até a Lagoa.”): mesmas duas ideias (condições/capacidade + consultar a plataforma).
   - O Aviso aparece duas vezes na página A Lagoa: na faixa do topo (todas as páginas) e no cartão “Avisos”.
14. **Mensagens de validação iguais em telas diferentes**
   - “Digite um e-mail válido, como nome@exemplo.com.”: js/entrar.js 79 e 129, js/funcionarios.js 164.
   - “Informe seu e-mail.” (js/entrar.js 78 e 128) / “Informe o e-mail.” (js/funcionarios.js 163).
   - “Informe seu nome.” (js/entrar.js 125, js/minha-area.js 62) / “Informe o nome.” (js/funcionarios.js 162).
   - “Use só letras e espaços, sem números ou símbolos.” (js/entrar.js 126, js/minha-area.js 63) e a dica “Só letras e espaços.” (entrar.html 72, minha-area.html 68).
   - “Crie uma senha.” e “A senha ainda não atende a todos os requisitos da lista.” (js/entrar.js 134-135, js/funcionarios.js 165-166).
   - “Escolha uma data a partir de hoje.” (js/agendar.js 118, js/disponibilidade.js 104).
15. **Estados de carregamento e atualização**
   - “Verificando seu acesso…” em 4 páginas (agendar, minha-area, painel, funcionarios).
   - “Carregando…” em 16 lugares.
   - “Sem atualização” (js/inicio.js 116) e “Sem atualização.” (js/painel.js 222); “Atualizado às …” sem ponto (js/inicio.js 120) e com ponto (js/painel.js 226, js/disponibilidade.js 280): mesmo texto com pontuação diferente.
16. **“Agora na lagoa”** com os mesmos três números em index.html 48-64 e painel.html 46-59 (rótulos diferentes: “Pessoas na lagoa” × “Pessoas na lagoa agora”, “Vagas restantes” × “Vagas agora”).
17. **Status com textos parecidos para coisas diferentes**: “Na lagoa” é o status ATIVO dos selos (js/layout.js 137) e também o status do registro local (js/painel.js 19); “Check-in feito” (selo, js/layout.js 134) e “Check-in feito.” (mensagem de sucesso, js/painel.js 300).

## Textos genéricos ou com cara de “mensagem pronta”

Só a lista: textos que não trazem informação concreta da lagoa ou que soam como frase padrão.

**Do servidor (`/consultar/institucional`)**
- Sobre a lagoa, quase todo o conteúdo: “possui importância turística e ambiental para a região”, “atraindo visitantes interessados em conhecer e aproveitar suas características naturais”, “passou por diferentes momentos”, “mantendo sua relevância para a região”, “contribui para que a experiência turística aconteça de forma responsável e sustentável”. Não cita datas, nomes, como foi a recuperação nem o que há para fazer.
- Orientações: “recomenda-se respeitar as orientações da comunidade gestora, preservar o ambiente natural, evitar o descarte inadequado de resíduos e contribuir para a conservação do espaço”. Não diz quais são as orientações (o que pode e o que não pode).
- Informações: “está sujeita às condições de funcionamento do local e à capacidade disponível para o período”; “Recomenda-se que o visitante consulte previamente as informações disponibilizadas pela plataforma”. Manda consultar a própria plataforma onde o texto já está.
- Avisos: “podem sofrer alterações conforme a capacidade de atendimento e as condições de funcionamento”; “Consulte as informações disponíveis na plataforma antes de realizar sua visita.” Não é um aviso concreto (data, obra, fechamento).

**Do front-end**
- “Garanta a sua vaga pelo site.” (index.html 188, a-lagoa.html 173)
- “Agende pelo site e chegue com a vaga garantida.” (index.html 23)
- “Tudo o que você precisa saber antes de visitar.” (a-lagoa.html 22)
- “Com uma conta você agenda visitas e acompanha suas reservas.” (entrar.html 22)
- “Cadastre e mantenha a equipe que usa o painel.” (funcionarios.html 22)
- “Que tal agendar a primeira visita?” (js/minha-area.js 137)
- “Não achou sua dúvida? Veja os contatos no fim da página.” (index.html 144)
- “Este site foi criado para organizar as visitas por agendamento e ajudar a cuidar do lugar.” (a-lagoa.html 102)
- Rótulos de seção de uso comum: “Planeje a visita” (index.html 115, disponibilidade.html 20), “Bom saber” (agendar.html 91), “Passo a passo” (index.html 84), “Dúvidas comuns” (index.html 142).
- Mensagens padrão de erro (por definição genéricas, usadas quando a API não manda motivo): “Algo deu errado. Tente novamente em instantes.”, “Não encontramos o que você procurou.”, “Não foi possível concluir porque já existe um registro igual ou há um conflito.”, “Erro inesperado no servidor. Tente novamente em instantes.” (js/api.js 7-18).
- Dados de contato marcados como provisórios: INFO.whatsapp “(98) 90000-0000”, INFO.atendimento “equipe da lagoa” (não diz horário nem nome) e INFO.avisoProjeto “Projeto acadêmico (TCC). Contatos de demonstração.”

## Total

**552 textos** na contagem principal, contando cada ocorrência (um mesmo texto em dois lugares conta duas vezes):

| Origem | Quantidade |
|---|---|
| Textos das páginas, cabeçalho, rodapé e mensagens comuns (HTML + JS) | 533 |
| Dados fixos do local (`js/config.js` → INFO) | 11 |
| Textos do servidor (4 blocos × título e conteúdo) | 8 |
| **Total principal** | **552** |
| Só para leitor de tela (aria-label, aria-valuetext, alt, texto oculto), à parte | 50 |
| **Total geral, com leitor de tela** | **602** |

Por tipo (contagem principal):

| Tipo | Quantidade |
|---|---|
| título | 107 |
| botão | 93 |
| aviso | 74 |
| mensagem de erro | 72 |
| rótulo de campo | 70 |
| parágrafo | 67 |
| dica | 22 |
| descrição de seção | 16 |
| mensagem de sucesso | 12 |
| texto de ajuda do painel | 10 |
| mensagem de lista vazia | 9 |

Por página (sem INFO e servidor): Cabeçalho 17 · Início 52 · A Lagoa 35 · Galeria 24 · Disponibilidade 37 · Entrar e cadastro 49 · Agendar visita 43 · Minha área 34 · Painel da equipe 136 · Funcionários 44 · Política de privacidade 24 · Rodapé 9 · Mensagens comuns 29.
