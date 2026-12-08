const course = [
  [
    "Como a web funciona",
    "Base",
    "Entenda o caminho do navegador até o banco de dados.",
    [
      [
        "Navegador, servidor e banco",
        "O front-end mostra a interface e capta ações. O back-end recebe requisições e aplica regras. O banco guarda os dados entre acessos. Full-stack reúne essas partes.",
        [
          "Abra a demonstração do painel e adicione uma tarefa.",
          "Imagine o mesmo cadastro com um servidor: o navegador envia o título, o back-end valida e o banco guarda a tarefa.",
          "No projeto conectado, confirme esse fluxo usando a aba Rede."
        ],
        "Fluxo",
        "Navegador → POST /api/tarefas → servidor → INSERT no SQLite\nNavegador ← 201 + JSON ← servidor ← tarefa gravada",
        "Quem deve validar se um título é obrigatório?",
        "O navegador pode orientar a pessoa. O servidor precisa aplicar essa regra antes de gravar."
      ],
      [
        "URLs, HTTP e HTTPS",
        "Uma URL indica o esquema, o endereço e o caminho. HTTP define a troca de mensagens. HTTPS usa TLS para proteger essa comunicação.",
        [
          "Separe esquema, endereço, porta e caminho no endereço abaixo.",
          "Com o projeto rodando, abra a rota no navegador e veja a resposta.",
          "Compare o endereço local com um domínio HTTPS de um site publicado."
        ],
        "Exemplo de URL e mensagem",
        "http://127.0.0.1:8000/api/tarefas\n\nGET /api/tarefas HTTP/1.1\nHost: 127.0.0.1:8000\nAccept: application/json",
        "O caminho muda quando você usa HTTPS no mesmo domínio?",
        "O caminho pode continuar igual. O esquema passa a ser https."
      ],
      [
        "Prepare a pasta e o Git",
        "Separe os arquivos da interface, o código do servidor e os dados gerados. Use Git para gravar etapas pequenas e fáceis de revisar.",
        [
          "Baixe e extraia o projeto.",
          "Na pasta extraída, crie .gitignore com estudos.db e __pycache__/ em linhas separadas.",
          "Use os comandos abaixo para iniciar um repositório local e revisar o estado."
        ],
        "Terminal",
        "git init\ngit status --short\ngit add index.html app.css app.js servidor.py .gitignore\ngit diff --cached",
        "Por que guardar o código e ignorar o banco local?",
        "Assim outra pessoa pode executar o projeto com seu próprio banco, sem receber seus dados de treino."
      ]
    ]
  ],
  [
    "HTML e CSS responsivo",
    "Front-end",
    "Estruture a tela e adapte o layout a diferentes larguras.",
    [
      [
        "HTML semântico e formulários",
        "main agrupa o conteúdo principal. label dá nome ao campo. Um formulário nativo pode ser enviado com Enter.",
        [
          "Abra index.html no projeto e localize o formulário.",
          "Use Tab para navegar e Enter para adicionar uma tarefa.",
          "Associe o id do campo ao for do label."
        ],
        "HTML",
        "<form id=\"cadastro\">\n  <label for=\"titulo\">Nova tarefa</label>\n  <input id=\"titulo\" name=\"titulo\" required maxlength=\"80\">\n  <button>Adicionar</button>\n</form>\n<ul id=\"tarefas\"></ul>",
        "Crie um label para o filtro.",
        "Use for=\"filtro\" no rótulo e id=\"filtro\" no select."
      ],
      [
        "Layout com Flexbox e Grid",
        "Flexbox distribui itens numa direção. Grid organiza linhas e colunas. Ambos permitem que o layout se adapte sem posições fixas.",
        [
          "Inspecione a classe fields no app.css.",
          "Aplique Flexbox à linha do formulário e Grid a uma seção com cartões.",
          "Teste em janelas largas e estreitas."
        ],
        "CSS",
        ".fields { display: flex; flex-wrap: wrap; gap: .5rem; }\n.fields input { flex: 1 1 14rem; min-width: 0; }\n.cards {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(min(100%, 14rem), 1fr));\n  gap: 1rem;\n}",
        "Como fazer o campo quebrar linha em vez de provocar rolagem lateral?",
        "Mantenha flex-wrap no contêiner e min-width: 0 no campo flexível."
      ],
      [
        "Acessibilidade e estados da interface",
        "O foco visível indica onde o teclado está. Elementos nativos fornecem interações conhecidas. Uma região com role=status pode avisar sobre cadastros, alterações e erros.",
        [
          "Navegue pelo demo só com o teclado.",
          "Confira o contorno de foco e o anúncio de estado no código.",
          "Remova uma tarefa e observe para onde o foco vai."
        ],
        "HTML e CSS",
        "<p id=\"status\" role=\"status\"></p>\n\n/* app.css */\nbutton:focus-visible, input:focus-visible {\n  outline: 3px solid #006db0;\n  outline-offset: 2px;\n}",
        "Depois que a tarefa for excluída, qual foco facilita cadastrar outra?",
        "O campo Nova tarefa. Chame titulo.focus() depois de atualizar a interface."
      ]
    ]
  ],
  [
    "JavaScript e TypeScript na interface",
    "Front-end",
    "Ligue eventos à interface e descreva dados com tipos.",
    [
      [
        "DOM, eventos e renderização",
        "O DOM representa a página em objetos. Eventos ligam ações às funções. textContent insere os dados como texto.",
        [
          "No app.js, encontre o submit do formulário.",
          "Veja onde o programa cria um li para cada tarefa.",
          "Mude o título de teste e confirme que ele aparece como texto."
        ],
        "JavaScript",
        "const item = document.createElement(\"li\");\nitem.textContent = \"Revisar funções\";\ndocument.querySelector(\"#tarefas\").append(item);",
        "Como limpar a lista antes de renderizar novamente?",
        "Use lista.replaceChildren() antes de percorrer os dados."
      ],
      [
        "Requisições com fetch",
        "fetch devolve uma resposta mesmo quando o servidor retorna um erro HTTP. Verifique response.ok, leia o JSON e atualize a tela após a resposta.",
        [
          "Execute o servidor e abra a página do painel.",
          "Abra o Console na página do painel e rode o trecho.",
          "Na aba Rede, verifique a URL, o status e a resposta."
        ],
        "JavaScript · Console do painel",
        "fetch(\"/api/tarefas\")\n  .then(async resposta => {\n    if (!resposta.ok) throw Error(\"HTTP \" + resposta.status);\n    return resposta.json();\n  })\n  .then(dados => console.log(dados.tarefas))\n  .catch(erro => console.error(erro.message));",
        "Qual estado da interface faz sentido enquanto a resposta não chega?",
        "Mostre Carregando… e desabilite a ação que poderia enviar a mesma requisição novamente."
      ],
      [
        "TypeScript e o contrato da tela",
        "TypeScript verifica se o código respeita os tipos declarados. Para dados externos, valide o formato em execução antes de confiar nele.",
        [
          "Compare o tipo Tarefa com a resposta do projeto.",
          "Salve o trecho como contrato.ts. Na pasta de prática, rode npm init -y e npm install --save-dev typescript. Execute npx tsc --strict contrato.ts.",
          "Troque true pelo texto 'sim' e confira a mensagem do compilador."
        ],
        "TypeScript",
        "type Tarefa = {\n  id: number;\n  titulo: string;\n  concluida: boolean;\n};\n\nconst exemplo: Tarefa = { id: 1, titulo: \"Revisar HTML\", concluida: true };\nconsole.log(exemplo);",
        "Como tipar a resposta do GET?",
        "Use type Colecao = { tarefas: Tarefa[] }. Confira o formato antes de usar a resposta real."
      ]
    ]
  ],
  [
    "Rotas e contratos de API",
    "Back-end",
    "Modele recursos, entradas e resultados.",
    [
      [
        "GET, POST, PATCH e DELETE",
        "GET consulta. POST envia dados para criar um recurso. PATCH altera parte dos dados. DELETE remove o recurso.",
        [
          "Localize as quatro operações em servidor.py.",
          "Use o painel para realizar cada operação com a aba Rede aberta.",
          "Compare os caminhos da coleção e de um item."
        ],
        "Contrato do painel",
        "GET    /api/tarefas      → 200 com a coleção\nPOST   /api/tarefas      → 201 com a tarefa criada\nPATCH  /api/tarefas/1    → 200 com a tarefa atualizada\nDELETE /api/tarefas/1    → 204 sem corpo",
        "Por que PATCH usa o ID no caminho?",
        "O ID identifica qual registro será alterado."
      ],
      [
        "Validação e respostas de erro",
        "O servidor verifica a entrada e escolhe o status. 400 indica uma solicitação inválida. 404 indica um recurso ausente. 201 indica criação bem-sucedida.",
        [
          "No servidor, encontre a validação do título.",
          "Abra o Console na página do projeto conectado e execute o exemplo abaixo.",
          "Confira que a entrada vazia recebe 400 e não cria um registro."
        ],
        "JavaScript · teste local",
        "fetch(\"/api/tarefas\", {\n  method: \"POST\",\n  headers: { \"Content-Type\": \"application/json\" },\n  body: JSON.stringify({ titulo: \" \" })\n}).then(async resposta => console.log(resposta.status, await resposta.json()));",
        "Teste um PATCH para um ID inexistente como 999999.",
        "Envie { concluida: true } para /api/tarefas/999999 e confira o status 404."
      ],
      [
        "Python, Java e C# no back-end",
        "Uma rota pode ser implementada em várias linguagens. O projeto deste curso usa a biblioteca padrão de Python. Django, Spring Boot e ASP.NET Core oferecem ferramentas para construir aplicações maiores.",
        [
          "Compare as três formas de declarar uma rota GET.",
          "Identifique o caminho que o cliente chama em cada versão.",
          "Escolha uma tecnologia de aprofundamento nos links de cursos e documentação."
        ],
        "Exemplos de rotas · trechos",
        "Python / Django: path(\"api/tarefas/\", lista_tarefas)\nJava / Spring:   @GetMapping(\"/api/tarefas\")\nC# / ASP.NET:    app.MapGet(\"/api/tarefas\", () => dados);",
        "O que o front-end precisa saber para trocar de servidor?",
        "Se URL, método, formato e status permanecerem compatíveis, o mesmo cliente pode continuar usando a API."
      ]
    ]
  ],
  [
    "SQLite, SQL e persistência",
    "Back-end",
    "Modele registros, consulte dados e teste as alterações.",
    [
      [
        "Modele a tabela de tarefas",
        "Cada tarefa tem um ID, um título e um estado. Restrições protegem regras básicas de armazenamento. O servidor traduz o booleano do JSON para 0 ou 1 no SQLite.",
        [
          "Abra servidor.py e procure CREATE TABLE.",
          "Compare os campos SQL com a resposta JSON.",
          "Identifique qual valor é usado ao cadastrar uma tarefa nova."
        ],
        "SQL",
        "CREATE TABLE tarefas (\n  id INTEGER PRIMARY KEY AUTOINCREMENT,\n  titulo TEXT NOT NULL CHECK (length(titulo) BETWEEN 1 AND 80),\n  concluida INTEGER NOT NULL DEFAULT 0 CHECK (concluida IN (0, 1))\n);",
        "Qual campo identifica a tarefa quando duas têm o mesmo título?",
        "O ID. O título pode se repetir e os registros ainda são distintos."
      ],
      [
        "Consultas e parâmetros",
        "SELECT lê dados. INSERT cria registros. UPDATE e DELETE modificam dados. Use parâmetros do driver nas operações que recebem valores do usuário.",
        [
          "Encontre o INSERT e o UPDATE no projeto.",
          "Compare a ordem dos pontos de interrogação com a tupla de argumentos.",
          "Identifique onde o código executa a operação dentro da transação."
        ],
        "Python · trecho",
        "conexao.execute(\n    \"UPDATE tarefas SET concluida = ? WHERE id = ?\",\n    (concluida, numero),\n)",
        "Como listar apenas as pendentes em SQL?",
        "Use SELECT id, titulo FROM tarefas WHERE concluida = 0 ORDER BY id."
      ],
      [
        "Teste a persistência",
        "Uma interface pode manter dados temporariamente. O teste de persistência verifica se o registro é recuperado depois que o processo do servidor termina.",
        [
          "Inicie o servidor e adicione uma tarefa.",
          "Pare com Ctrl+C e inicie outra vez na mesma pasta.",
          "Veja se ela reaparece e confirme que estudos.db existe."
        ],
        "Terminal",
        "python servidor.py\n# Na segunda execução use a mesma pasta ou informe o mesmo banco:\npython servidor.py --db estudos.db",
        "Rode com --db outra-pratica.db. Que lista deve aparecer?",
        "Um arquivo novo começa sem tarefas. O primeiro banco ainda tem os registros anteriores."
      ]
    ]
  ],
  [
    "Integração full-stack",
    "Full-stack",
    "Conecte a tela, as rotas e o armazenamento.",
    [
      [
        "Rode a aplicação integrada",
        "O servidor entrega o HTML, o CSS, o JavaScript e a API na mesma origem. O navegador usa um caminho relativo para chamar a API.",
        [
          "Extraia o projeto e rode python servidor.py na pasta.",
          "Abra http://127.0.0.1:8000/ e confirme o indicador API local.",
          "Se a porta estiver ocupada, use --porta 8001 e abra o endereço com 8001."
        ],
        "Terminal",
        "python servidor.py\n# Alternativa:\npython servidor.py --porta 8001",
        "Veja por que o caminho /api/tarefas funciona em ambas as portas.",
        "O navegador resolve o caminho usando a origem da página aberta."
      ],
      [
        "Fluxo completo do cadastro",
        "O evento submit lê o título. O cliente envia JSON e o servidor valida antes de gravar no SQLite. Depois, o cliente recarrega a coleção e renderiza novamente.",
        [
          "Na aba Rede, acione Adicionar no projeto.",
          "Abra o POST e anote o JSON e o status 201.",
          "Veja o GET seguinte e localize o mesmo ID na coleção."
        ],
        "JSON · entrada de POST",
        "{\"titulo\":\"Praticar CSS Grid\"}",
        "Adicione e conclua uma tarefa. Quais métodos aparecem?",
        "POST para criar e PATCH para alterar. A interface usa GET para sincronizar a lista após cada gravação."
      ],
      [
        "Origem, erros de rede e modo demonstração",
        "Uma origem combina esquema, domínio e porta. A demonstração usa armazenamento do navegador. O modo API usa o SQLite do servidor local.",
        [
          "Abra a demonstração e confira o indicador.",
          "Abra o projeto servido e compare os dados com os da demonstração.",
          "Pare o servidor com a tela conectada aberta e clique Recarregar para observar a falha."
        ],
        "Caminhos do projeto",
        "index.html aberto como arquivo  → demonstração\nhttp://127.0.0.1:8000/          → API local\nhttp://127.0.0.1:8000/?demo=1    → demonstração",
        "Por que os dados da demonstração e do servidor são independentes?",
        "Um modo guarda dados no navegador. O outro usa o arquivo de banco no computador que roda o servidor."
      ]
    ]
  ],
  [
    "Testes, segurança e publicação",
    "Full-stack",
    "Confira a experiência e planeje a entrega da aplicação.",
    [
      [
        "Testes de integração",
        "Um teste de integração verifica como as partes trabalham juntas. Os testes do projeto começam com um banco temporário e conferem respostas e dados sem mexer no seu arquivo de estudos.",
        [
          "Extraia o projeto com test_servidor.py.",
          "Rode o comando na pasta do projeto.",
          "Confira os casos de criação, validação, atualização e persistência."
        ],
        "Terminal",
        "python -m unittest -v",
        "Que caso você escreveria para impedir a exclusão silenciosa de uma tarefa que não existe?",
        "Faça DELETE para um ID ausente e compare o status recebido com 404."
      ],
      [
        "Segredos, validação e autorização",
        "HTTPS protege dados em trânsito. A API ainda precisa validar entradas, limitar ações e verificar permissões quando há usuários. Guarde configurações sensíveis no ambiente do servidor.",
        [
          "Revise quais validações já existem no projeto local.",
          "Separe as regras de validação das regras de acesso ao planejar um sistema com contas.",
          "Identifique quais informações evitariam entrar num repositório público."
        ],
        "Exemplo de regras",
        "Validação: o título tem entre 1 e 80 caracteres.\nAutorização em um sistema com contas: só o dono pode alterar a tarefa.",
        "Em um sistema com contas, quem verifica o dono da tarefa?",
        "O servidor, usando a identidade autenticada e a relação do registro com seu dono."
      ],
      [
        "Deploy e portfólio",
        "Um front-end estático pode ser enviado para uma hospedagem de arquivos. Uma aplicação conectada precisa de um ambiente que execute o back-end e mantenha seus dados. Planeje HTTPS e persistência antes de publicar.",
        [
          "Escreva um README com objetivo, comandos de execução e critérios testados.",
          "Contraste os requisitos de hospedar o demo e de hospedar o projeto conectado.",
          "Mostre a aplicação funcionando e inclua uma captura ou descrição do fluxo."
        ],
        "Checklist de entrega",
        "README com instalação e execução\nInterface testada no teclado e no celular\nRotas principais cobertas por testes\nPlano de HTTPS e de armazenamento persistente",
        "Por que salvar dados no disco de uma hospedagem temporária pode ser insuficiente?",
        "O ambiente pode substituir o disco ao reiniciar ou publicar outra versão. Use armazenamento persistente no ambiente de produção."
      ]
    ]
  ]
];
