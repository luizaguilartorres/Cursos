const course = [
  [
    "Banco de dados do zero",
    "Iniciante",
    "Modele a biblioteca e leia seus primeiros registros.",
    "▤",
    [
      [
        "Tabelas, linhas e chaves",
        "Um banco relacional guarda dados em tabelas. Cada linha representa um registro e cada coluna descreve um atributo. A chave primária identifica uma linha, mesmo quando dois livros têm o mesmo título.",
        [
          "Imagine duas cópias da mesma obra com identificadores diferentes.",
          "Leia as colunas selecionadas e identifique o papel de id.",
          "Compare a consulta com SELECT * FROM livros para ver quais colunas existem."
        ],
        "SQL",
        "SELECT id, titulo, ano\nFROM livros\nORDER BY id;",
        "Liste apenas o identificador e o título.",
        "Na lista depois de SELECT, mantenha id e titulo."
      ],
      [
        "Filtros e ordenação",
        "WHERE escolhe quais linhas passam pela condição. ORDER BY define a ordem e LIMIT controla o tamanho do resultado. Use um segundo critério para desempatar quando necessário.",
        [
          "Identifique o limite de ano na consulta.",
          "Troque DESC por ASC e compare a ordem.",
          "Diminua LIMIT para 1 e confira qual livro permanece."
        ],
        "SQL",
        "SELECT titulo, ano\nFROM livros\nWHERE ano >= 2000\nORDER BY ano DESC, id ASC\nLIMIT 3;",
        "Liste os livros publicados antes de 2000, do mais antigo ao mais recente.",
        "Use WHERE ano < 2000 e ORDER BY ano ASC, id ASC."
      ],
      [
        "Relacionamentos e JOIN",
        "A coluna autor_id de livros referencia o id de autores. Vários livros podem apontar para um mesmo autor. JOIN combina linhas quando a condição ON é verdadeira.",
        [
          "Relacione livros.autor_id a autores.id.",
          "Use os aliases l e a para identificar a origem das colunas.",
          "Acrescente o ano à seleção e mantenha o nome do autor."
        ],
        "SQL",
        "SELECT l.titulo, a.nome AS autor\nFROM livros AS l\nJOIN autores AS a ON a.id = l.autor_id\nORDER BY l.id;",
        "Liste apenas livros de Lia Costa.",
        "Coloque WHERE a.nome = 'Lia Costa' antes de ORDER BY."
      ]
    ]
  ],
  [
    "SQL na prática",
    "Iniciante",
    "Crie tabelas, grave registros e resuma informações.",
    "◇",
    [
      [
        "Criação de tabelas e restrições",
        "CREATE TABLE descreve a estrutura dos dados. NOT NULL exige um valor. CHECK valida uma regra e UNIQUE impede repetição. FOREIGN KEY mantém referências válidas quando a verificação está ativa.",
        [
          "Crie uma tabela de categorias com id, nome e uma restrição de tamanho.",
          "Confirme o resultado com o PRAGMA, específico do SQLite.",
          "Em outra experiência, acrescente um INSERT com nome vazio e observe a mensagem."
        ],
        "SQL",
        "CREATE TABLE categorias (\n  id INTEGER PRIMARY KEY,\n  nome TEXT NOT NULL UNIQUE CHECK (length(trim(nome)) > 0)\n);\nINSERT INTO categorias (nome) VALUES ('Ficção');\nPRAGMA table_info(categorias);",
        "Que restrição impede cadastrar duas categorias chamadas Ficção?",
        "UNIQUE. Teste incluindo um segundo INSERT com o mesmo nome no mesmo bloco."
      ],
      [
        "INSERT, UPDATE e DELETE",
        "INSERT acrescenta linhas. UPDATE altera linhas existentes e DELETE as remove. Faça um SELECT com a mesma condição para conferir quais registros serão afetados.",
        [
          "Veja como a linha 99 é criada, alterada e removida.",
          "Confira o primeiro SELECT para ver o novo título.",
          "Confira que o último SELECT não encontra mais o registro."
        ],
        "SQL",
        "INSERT INTO livros (id, titulo, ano, autor_id)\nVALUES (99, 'Livro de teste', 2020, 1);\n\nUPDATE livros SET titulo = 'Título revisado' WHERE id = 99;\nSELECT id, titulo FROM livros WHERE id = 99;\n\nDELETE FROM livros WHERE id = 99;\nSELECT id, titulo FROM livros WHERE id = 99;",
        "Atualize também o ano para 2021 na mesma instrução.",
        "Separe as atribuições com vírgula: SET titulo = 'Título revisado', ano = 2021."
      ],
      [
        "Contagens e agrupamentos",
        "COUNT conta itens. GROUP BY reúne as linhas por autor. LEFT JOIN preserva autores sem livros, e COUNT(l.id) conta apenas os registros associados.",
        [
          "Compare a contagem de autores com e sem livros.",
          "Troque LEFT JOIN por JOIN e veja quem some.",
          "Troque COUNT(l.id) por COUNT(*) e explique a diferença."
        ],
        "SQL",
        "SELECT a.nome, COUNT(l.id) AS total\nFROM autores AS a\nLEFT JOIN livros AS l ON l.autor_id = a.id\nGROUP BY a.id, a.nome\nORDER BY total DESC, a.nome;",
        "Mostre apenas autores com pelo menos dois livros.",
        "Antes de ORDER BY, use HAVING COUNT(l.id) >= 2. HAVING filtra grupos depois da contagem."
      ]
    ]
  ],
  [
    "Integridade e desempenho",
    "Intermediário",
    "Preserve os dados e entenda como uma consulta é executada.",
    "◎",
    [
      [
        "Transações e ROLLBACK",
        "Uma transação agrupa mudanças. COMMIT confirma o conjunto e ROLLBACK descarta as alterações ainda não confirmadas. Observe o mesmo registro em momentos diferentes.",
        [
          "Compare o ano antes e depois do ROLLBACK.",
          "Substitua ROLLBACK por COMMIT e execute de novo a sequência.",
          "Relacione o conceito a um empréstimo que precisa registrar a retirada e a atualização de disponibilidade."
        ],
        "SQL",
        "BEGIN;\nUPDATE livros SET ano = 2025 WHERE id = 1;\nSELECT id, ano FROM livros WHERE id = 1;\nROLLBACK;\nSELECT id, ano FROM livros WHERE id = 1;",
        "Por que você deve agrupar duas gravações que precisam acontecer juntas?",
        "Se a segunda falhar, o programa pode desfazer a primeira e manter os dados coerentes."
      ],
      [
        "Índices e plano de consulta",
        "Um índice ajuda o banco a encontrar registros por certas colunas. Ele ocupa espaço e também precisa ser atualizado em gravações. No SQLite, EXPLAIN QUERY PLAN descreve a estratégia escolhida.",
        [
          "Compare o plano antes e depois de criar o índice em ano.",
          "Procure SCAN e SEARCH na coluna detail.",
          "Troque WHERE ano = 2018 por WHERE id = 1 e veja como o acesso muda."
        ],
        "SQL",
        "EXPLAIN QUERY PLAN\nSELECT titulo FROM livros WHERE ano = 2018;\n\nCREATE INDEX idx_livros_ano ON livros (ano);\n\nEXPLAIN QUERY PLAN\nSELECT titulo FROM livros WHERE ano = 2018;",
        "Qual plano você esperaria para uma busca por id?",
        "id é INTEGER PRIMARY KEY. O SQLite pode consultar diretamente pela chave, mesmo sem o índice em ano."
      ],
      [
        "Parâmetros e entrada de dados",
        "Em código de aplicação, passe valores como parâmetros da consulta. Assim, o driver envia o valor como dado e mantém a estrutura do SQL fixa.",
        [
          "Leia o ponto de interrogação no SQL e localize o valor passado separadamente.",
          "Observe a vírgula em (livro_id,), que cria uma tupla de um item em Python.",
          "Compare o resultado para 1 e para 999 usando o projeto final."
        ],
        "Python · sqlite3",
        "def buscar_livro(conexao, livro_id):\n    return conexao.execute(\n        \"SELECT id, titulo, ano FROM livros WHERE id = ?\",\n        (livro_id,),\n    ).fetchone()",
        "Escreva uma busca por ano e autor, com dois parâmetros.",
        "Use WHERE ano = ? AND autor_id = ? e passe (ano, autor_id) na mesma ordem."
      ]
    ]
  ],
  [
    "HTTP e HTTPS",
    "Intermediário",
    "Leia mensagens da web e entenda a proteção do HTTPS.",
    "⇄",
    [
      [
        "URL, cliente e servidor",
        "Uma URL identifica onde encontrar um recurso. O cliente envia uma requisição e o servidor responde. Na URL, o caminho identifica o recurso e os parâmetros após ? refinam a consulta.",
        [
          "Encontre o esquema, o domínio, o caminho e o parâmetro na URL.",
          "Identifique a primeira linha da requisição e o cabeçalho Host.",
          "Abra o simulador e escolha GET /api/livros?ano=2018."
        ],
        "HTTP/1.1 · exemplo",
        "https://biblioteca.example/api/livros?ano=2018\n\nGET /api/livros?ano=2018 HTTP/1.1\nHost: biblioteca.example\nAccept: application/json",
        "O que muda no caminho se você quer buscar o livro 1 em vez de filtrar a coleção?",
        "O caminho passa a ser /api/livros/1. A consulta por ano usa o caminho /api/livros com ?ano=2018."
      ],
      [
        "Métodos, códigos e cabeçalhos",
        "GET lê um recurso. POST normalmente envia dados para criação ou processamento. Uma resposta traz um status, cabeçalhos e, quando aplicável, um corpo. Content-Type informa o formato do corpo.",
        [
          "Compare 200, 201 e 404 no laboratório.",
          "Identifique Location em uma resposta 201.",
          "Confira a diferença entre Accept na requisição e Content-Type na resposta."
        ],
        "HTTP/1.1 · resposta de criação",
        "HTTP/1.1 201 Created\nContent-Type: application/json; charset=utf-8\nLocation: /api/livros/5\n\n{\"id\":5,\"titulo\":\"Caderno de Viagem\",\"ano\":2024,\"autor_id\":1}",
        "Que resposta faz sentido para uma coleção filtrada que existe, mas está vazia?",
        "200 OK com {\"livros\": []}. Use 404 quando o recurso individual procurado não existir."
      ],
      [
        "HTTPS, TLS e certificados",
        "HTTPS protege a comunicação HTTP com TLS. A conexão ajuda a manter o conteúdo confidencial, detecta alterações em trânsito e autentica o servidor quando o certificado é válido para o domínio.",
        [
          "Compare os esquemas http:// e https://.",
          "Identifique o domínio que o navegador precisa verificar.",
          "Entenda por que uma API publicada usa HTTPS e por que o projeto local ouve apenas em 127.0.0.1."
        ],
        "URLs · exemplos",
        "http://127.0.0.1:8000/api/livros\nhttps://biblioteca.example/api/livros",
        "O HTTPS substitui a regra que decide se uma pessoa pode cadastrar um livro?",
        "A autorização pertence à API. O HTTPS protege a troca de dados em trânsito."
      ]
    ]
  ],
  [
    "APIs e JSON",
    "Avançado",
    "Explore contratos, consuma dados e trate respostas de erro.",
    "{} ",
    [
      [
        "Recursos e contrato de uma API",
        "O contrato descreve os endpoints, métodos, entradas e saídas. Neste exemplo, /api/livros aponta para uma coleção e /api/livros/1 aponta para um livro específico.",
        [
          "Compare o contrato com as opções do simulador.",
          "Verifique que ano é um parâmetro opcional na listagem.",
          "Observe em quais respostas o corpo contém um livro ou uma lista de livros."
        ],
        "Contrato · Biblioteca",
        "GET  /api/livros?ano=2018   → 200 {\"livros\":[...]}\nGET  /api/livros/1          → 200 {\"id\":1,\"titulo\":\"...\"}\nGET  /api/livros/999        → 404 {\"erro\":\"Livro não encontrado.\"}\nPOST /api/livros            → 201 {\"id\":...,\"titulo\":\"...\"}",
        "Qual campo do corpo do POST vincula um livro a um autor?",
        "autor_id. Ele guarda o identificador de um autor existente."
      ],
      [
        "Consumindo JSON com fetch",
        "JSON representa dados com objetos, listas e valores. fetch entrega uma resposta HTTP mesmo para status como 404. Verifique response.ok antes de tratar o resultado como sucesso.",
        [
          "Inicie o projeto final e abra http://127.0.0.1:8000/.",
          "No Console do navegador, execute o exemplo na página servida pelo projeto.",
          "Troque a URL por /api/livros/999 e confira o tratamento de erro."
        ],
        "JavaScript · Console do projeto",
        "async function lerLivros() {\n  const resposta = await fetch(\"/api/livros?ano=2018\");\n  if (!resposta.ok) throw new Error(\"HTTP \" + resposta.status);\n  const dados = await resposta.json();\n  console.log(dados.livros);\n}\nlerLivros().catch((erro) => console.error(erro.message));",
        "Como enviar ano como parâmetro sem montar o trecho manualmente?",
        "Use const filtros = new URLSearchParams({ ano: '2018' }) e fetch('/api/livros?' + filtros)."
      ],
      [
        "POST, validação e origem",
        "No POST, o cliente informa Content-Type: application/json e envia um corpo JSON. O servidor valida tipos, limites e referências. Uma página e sua API na mesma origem simplificam a chamada no navegador.",
        [
          "Na página local do projeto, rode o trecho no Console.",
          "Abra o simulador e envie um título vazio ou um autor de código 999 para comparar.",
          "Na aba Rede, inspecione método, corpo, status e Location."
        ],
        "JavaScript · Console do projeto",
        "fetch(\"/api/livros\", {\n  method: \"POST\",\n  headers: { \"Content-Type\": \"application/json\" },\n  body: JSON.stringify({ titulo: \"Caderno de Viagem\", ano: 2024, autor_id: 1 }),\n}).then(async (resposta) => {\n  console.log(resposta.status, await resposta.json());\n});",
        "Qual status você espera se enviar JSON válido com título vazio?",
        "400 Bad Request. O formato está correto, mas o conteúdo não atende às regras da API."
      ]
    ]
  ],
  [
    "Projeto final",
    "Avançado",
    "Conecte uma API local a um arquivo SQLite e teste a persistência.",
    "▱",
    [
      [
        "Da rota à consulta",
        "Quando chega um GET, o servidor interpreta caminho e parâmetros, consulta o banco, transforma as linhas em JSON e responde. O arquivo SQLite guarda os dados entre execuções do programa.",
        [
          "Baixe biblioteca.py e biblioteca.sql nos links do projeto. Salve na mesma pasta.",
          "Com Python 3.10 ou superior, abra o terminal nessa pasta e execute o comando.",
          "Acesse /api/livros no navegador. O servidor cria biblioteca.db na primeira execução."
        ],
        "Terminal",
        "python biblioteca.py\n\n# URLs para abrir no navegador:\n# http://127.0.0.1:8000/\n# http://127.0.0.1:8000/api/livros\n# http://127.0.0.1:8000/api/livros?ano=2018",
        "Que diferença você espera entre acessar a página inicial e acessar /api/livros?",
        "A página inicial entrega HTML. A rota /api/livros entrega JSON produzido a partir do banco."
      ],
      [
        "Teste de contrato e persistência",
        "Teste uma entrada válida, um valor no limite e um caso inválido. Para avaliar persistência, confirme que um registro criado ainda aparece após reiniciar o servidor.",
        [
          "Na página do projeto local, use o exemplo de POST da aula 15 e anote o id retornado.",
          "Confira a nova linha com GET /api/livros/ID, substituindo ID pelo número anotado.",
          "Pare o servidor com Ctrl+C, inicie outra vez e repita a busca."
        ],
        "Terminal · PowerShell",
        "curl.exe -i \"http://127.0.0.1:8000/api/livros?ano=2024\"\ncurl.exe -i \"http://127.0.0.1:8000/api/livros/999999\"\ncurl.exe -i \"http://127.0.0.1:8000/api/livros?ano=abc\"",
        "Quais códigos devem sair, na ordem, nesses três comandos?",
        "200 para o filtro válido, 404 para o identificador ausente e 400 para o ano inválido."
      ],
      [
        "Entrega técnica da biblioteca",
        "Mostre o fluxo completo do cliente ao banco. Registre métodos, caminhos, exemplos de entrada e os status observados. Para uma implantação, um servidor de aplicação e um serviço HTTPS precisam ser configurados para o ambiente escolhido.",
        [
          "Registre um GET e um POST bem-sucedidos usando apenas dados fictícios.",
          "Inclua os testes de título vazio, autor inexistente e livro ausente.",
          "Use o desenho abaixo para explicar como a gravação confirmada aparece em um GET posterior."
        ],
        "Fluxo · requisição e resposta",
        "Cliente → POST /api/livros → API → INSERT no SQLite\nCliente ← 201 + JSON       ← API ← id do novo livro\n\nCliente → GET /api/livros/5 → API → SELECT no SQLite\nCliente ← 200 + JSON        ← API ← linha encontrada",
        "Explique onde ficam os dados depois que você fecha o navegador.",
        "As gravações confirmadas ficam em biblioteca.db na máquina que executa o servidor. A resposta JSON é uma representação dos dados."
      ]
    ]
  ]
];
