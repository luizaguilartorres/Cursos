const course = [
  [
    "HTML do zero",
    "Iniciante",
    "Estruture páginas e conecte seus primeiros arquivos.",
    "⌘",
    [
      [
        "Sua primeira página",
        "HTML descreve o conteúdo que o navegador exibe. Um elemento pode ter uma tag de abertura, conteúdo e uma tag de fechamento.",
        [
          "Crie uma pasta chamada painel-de-estudos e um arquivo index.html.",
          "Cole o exemplo e salve em UTF-8.",
          "Abra index.html no navegador e recarregue a página depois de cada edição."
        ],
        "index.html",
        "<!doctype html>\n<html lang=\"pt-BR\">\n<head>\n  <meta charset=\"utf-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n  <title>Painel de estudos</title>\n</head>\n<body>\n  <h1>Painel de estudos</h1>\n  <p>Organize o que você quer aprender.</p>\n</body>\n</html>",
        "Mude o nome na aba e mantenha o título visível na página.",
        "O elemento title controla a aba. O h1 é o título que aparece no corpo."
      ],
      [
        "Semântica, links e imagens",
        "Elementos como header, nav e main dão significado às regiões da página. Um link aponta para outro local. Uma imagem informativa precisa de um texto alternativo que comunique seu conteúdo.",
        [
          "Substitua o conteúdo do body pelo exemplo.",
          "Coloque uma imagem própria chamada caderno.jpg na pasta do projeto ou retire o elemento img até ter uma imagem.",
          "Use Tab para focar o link e Enter para saltar até a seção."
        ],
        "index.html · dentro de <body>",
        "<header>\n  <h1>Painel de estudos</h1>\n  <nav aria-label=\"Navegação principal\">\n    <a href=\"#tarefas\">Minhas tarefas</a>\n  </nav>\n</header>\n<main>\n  <section id=\"tarefas\">\n    <h2>Minhas tarefas</h2>\n    <img src=\"caderno.jpg\" alt=\"Caderno aberto com um plano semanal\">\n    <ul id=\"lista\"><li>Revisar HTML</li></ul>\n  </section>\n</main>",
        "Acrescente uma seção de recursos e um link para ela no menu.",
        "Dê à seção id=\"recursos\" e ao link href=\"#recursos\"."
      ],
      [
        "Formulários acessíveis",
        "O label dá um nome ao campo. O navegador usa atributos como required e maxlength para validar a entrada. Um botão submit envia o formulário.",
        [
          "Insira o formulário antes da lista na seção tarefas.",
          "Clique no rótulo e confirme que o foco vai para a caixa de texto.",
          "Tente adicionar uma tarefa com o campo vazio. A interação completa será implementada na aula 9."
        ],
        "index.html · antes de #lista",
        "<form id=\"nova-tarefa\">\n  <label for=\"titulo\">Nova tarefa</label>\n  <input id=\"titulo\" name=\"titulo\" required maxlength=\"80\">\n  <button type=\"submit\">Adicionar</button>\n</form>\n<p id=\"status\" role=\"status\"></p>",
        "Ajuste o limite para 60 caracteres e teste com um texto maior.",
        "Troque maxlength=\"80\" por maxlength=\"60\"."
      ]
    ]
  ],
  [
    "CSS e layout",
    "Iniciante",
    "Dê estilo ao painel e adapte-o a telas pequenas.",
    "▤",
    [
      [
        "Seletores, cascata e box model",
        "Um seletor escolhe os elementos que recebem uma regra. Quando regras equivalentes disputam a mesma propriedade, a última vence. A caixa de um elemento tem conteúdo, preenchimento, borda e margem.",
        [
          "Crie style.css na pasta do projeto.",
          "Adicione <link rel=\"stylesheet\" href=\"style.css\"> ao head.",
          "Abra as ferramentas do navegador, inspecione main e explore o modelo de caixa."
        ],
        "style.css",
        "*, *::before, *::after { box-sizing: border-box; }\nbody { margin: 0; font: 1rem/1.55 system-ui, sans-serif; }\nheader, main { max-width: 64rem; margin-inline: auto; padding: 1rem; }\nsection { padding: 1rem; border: 1px solid #b4beca; border-radius: .75rem; }\nimg { max-width: 100%; height: auto; }",
        "Aumente o espaço interno da seção sem mudar sua margem.",
        "Ajuste o padding de section e inspecione a diferença no navegador."
      ],
      [
        "Flexbox e Grid",
        "Flexbox distribui elementos em uma direção por vez. Grid cria linhas e colunas alinhadas. gap define o espaçamento entre itens nos dois modelos.",
        [
          "Adicione as regras ao CSS existente.",
          "Coloque uma segunda tarefa temporária na lista para ver as colunas.",
          "Redimensione a janela e observe o formulário quebrar linha quando falta espaço."
        ],
        "style.css",
        "nav, #nova-tarefa {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: .75rem;\n}\n#lista { display: grid; gap: .75rem; padding: 0; list-style: none; }\n#lista li { padding: .8rem; border: 1px solid #b4beca; border-radius: .5rem; }",
        "Faça o campo do formulário ocupar o espaço disponível.",
        "Use #titulo { flex: 1 1 12rem; min-width: 0; }."
      ],
      [
        "Responsividade e foco",
        "Comece com o layout de celular. Use uma media query para adicionar colunas quando houver espaço. Um indicador de foco ajuda quem navega pelo teclado.",
        [
          "Adicione o trecho ao CSS.",
          "Teste na largura de 320 pixels e depois acima de 48rem.",
          "Percorra links, campos e botões com Tab e confira se o foco aparece."
        ],
        "style.css",
        "button, input { font: inherit; padding: .55rem .75rem; }\n:focus-visible { outline: 3px solid #075985; outline-offset: 3px; }\n#lista li { overflow-wrap: anywhere; }\n@media (min-width: 48rem) {\n  #lista { grid-template-columns: repeat(2, minmax(0, 1fr)); }\n}",
        "Faça a lista ter três colunas em janelas a partir de 64rem.",
        "Acrescente uma segunda media query com repeat(3, minmax(0, 1fr))."
      ]
    ]
  ],
  [
    "JavaScript e DOM",
    "Intermediário",
    "Escreva lógica e conecte o código à página.",
    "◇",
    [
      [
        "Variáveis, condições e funções",
        "const declara um nome que não pode ser reatribuído. let permite reatribuição. Uma função recebe argumentos, executa instruções e pode devolver um valor.",
        [
          "Crie app.js e adicione <script defer src=\"app.js\"></script> ao head.",
          "Execute o código e abra o Console nas ferramentas do navegador.",
          "Experimente chamadas diferentes e confira o retorno de cada função."
        ],
        "app.js",
        "function normalizarTitulo(valor) {\n  return valor.trim();\n}\n\nfunction tituloValido(titulo) {\n  return titulo.length > 0 && titulo.length <= 80;\n}\n\nconsole.log(tituloValido(normalizarTitulo(\"  Estudar JS  \")));",
        "Teste um título feito só de espaços.",
        "normalizarTitulo('   ') retorna uma string vazia. tituloValido devolve false."
      ],
      [
        "Arrays, objetos e renderização",
        "Um array organiza uma coleção. Um objeto agrupa as propriedades de uma tarefa. Para exibir a coleção, crie elementos do DOM e use textContent para inserir texto.",
        [
          "Acrescente o exemplo ao app.js.",
          "Recarregue a página. A tarefa criada em JavaScript deve substituir a lista estática.",
          "Acrescente um segundo objeto ao array, com id diferente, e veja o resultado."
        ],
        "app.js",
        "const lista = document.querySelector(\"#lista\");\nlet tarefas = [{ id: \"exemplo\", titulo: \"Revisar HTML\", concluida: false }];\n\nfunction renderizar() {\n  lista.replaceChildren();\n  for (const tarefa of tarefas) {\n    const item = document.createElement(\"li\");\n    item.textContent = tarefa.titulo;\n    lista.append(item);\n  }\n}\n\nrenderizar();",
        "Exiba um texto quando o array estiver vazio.",
        "Antes do loop, se tarefas.length === 0, crie um li com a mensagem e adicione-o à lista."
      ],
      [
        "Eventos e envio de formulário",
        "Eventos avisam o código sobre uma interação. No evento submit, preventDefault permite tratar os dados no navegador e manter a página aberta.",
        [
          "Acrescente o trecho ao app.js.",
          "Adicione duas tarefas pelo formulário, incluindo uma usando Enter.",
          "Envie espaços em branco e confira a mensagem. Use localhost ou HTTPS se randomUUID estiver indisponível no ambiente."
        ],
        "app.js",
        "const formulario = document.querySelector(\"#nova-tarefa\");\nconst campo = document.querySelector(\"#titulo\");\nconst status = document.querySelector(\"#status\");\n\nformulario.addEventListener(\"submit\", (event) => {\n  event.preventDefault();\n  const titulo = normalizarTitulo(campo.value);\n  if (!tituloValido(titulo)) {\n    status.textContent = \"Digite um título válido.\";\n    return;\n  }\n  tarefas.push({ id: crypto.randomUUID(), titulo, concluida: false });\n  formulario.reset();\n  renderizar();\n  status.textContent = \"Tarefa adicionada.\";\n  campo.focus();\n});",
        "Onde você colocaria uma mensagem para avisar que a tarefa já existe?",
        "Antes de push, use tarefas.some(tarefa => tarefa.titulo === titulo) e retorne se houver correspondência."
      ]
    ]
  ],
  [
    "Estado e componentes",
    "Intermediário",
    "Adicione conclusão, filtros e persistência.",
    "◎",
    [
      [
        "Concluir e remover tarefas",
        "O array é o estado da aplicação. Ao mudar o estado, renderize a lista para refletir a alteração. Use botões nativos para oferecer interação por teclado.",
        [
          "Dentro do loop de renderizar, adicione o exemplo depois de definir o texto do item.",
          "Teste concluir, reabrir e remover tarefas.",
          "Use Tab para perceber o efeito de reconstruir a lista. O próximo exercício ajuda a recuperar o foco."
        ],
        "app.js · dentro do loop",
        "const alternar = document.createElement(\"button\");\nalternar.type = \"button\";\nalternar.textContent = tarefa.concluida ? \"Reabrir\" : \"Concluir\";\nalternar.setAttribute(\"aria-label\", alternar.textContent + \" \" + tarefa.titulo);\nalternar.addEventListener(\"click\", () => {\n  tarefa.concluida = !tarefa.concluida;\n  renderizar();\n});\n\nconst remover = document.createElement(\"button\");\nremover.type = \"button\";\nremover.textContent = \"Remover\";\nremover.setAttribute(\"aria-label\", \"Remover \" + tarefa.titulo);\nremover.addEventListener(\"click\", () => {\n  tarefas = tarefas.filter((item) => item.id !== tarefa.id);\n  renderizar();\n  campo.focus();\n});\n\nitem.append(\" \", alternar, \" \", remover);",
        "Restaure o foco após concluir uma tarefa.",
        "Dê ao botão alternar um id como 'tarefa-' + tarefa.id. Após renderizar, encontre o novo botão com document.getElementById e chame focus()."
      ],
      [
        "Filtros com Array.filter",
        "filter cria um array com os itens que atendem à condição. Renderizar uma seleção permite trocar a visualização sem apagar as outras tarefas.",
        [
          "Antes de #lista, crie um select id=\"filtro\" com um label associado e opções Todas (todas), Pendentes (pendentes) e Concluídas (concluidas).",
          "Declare filtro antes da primeira chamada de renderizar. Troque for (const tarefa of tarefas) por for (const tarefa of visiveis()).",
          "Selecione um filtro e confirme que a lista é atualizada."
        ],
        "app.js",
        "const filtro = document.querySelector(\"#filtro\");\n\nfunction visiveis() {\n  if (filtro.value === \"todas\") return tarefas;\n  const mostrarConcluidas = filtro.value === \"concluidas\";\n  return tarefas.filter((tarefa) => tarefa.concluida === mostrarConcluidas);\n}\n\nfiltro.addEventListener(\"change\", renderizar);",
        "Mostre o número de tarefas visíveis sem alterar a coleção.",
        "Dentro de renderizar, guarde const exibidas = visiveis() e use exibidas.length para o total e exibidas no loop."
      ],
      [
        "Persistência com localStorage",
        "localStorage guarda strings por origem. Converta o array para JSON ao salvar e converta de volta ao carregar. Um valor ausente ou inválido precisa de um estado inicial.",
        [
          "Substitua a declaração de tarefas por let tarefas = carregar().",
          "Chame salvar antes de renderizar nos três eventos que alteram tarefas: adicionar, concluir e remover.",
          "Teste em uma origem local e recarregue a página para conferir a persistência."
        ],
        "app.js",
        "function carregar() {\n  try {\n    const dados = JSON.parse(localStorage.getItem(\"tarefas-web-lab\") || \"[]\");\n    return Array.isArray(dados) ? dados.filter((item) =>\n      item && typeof item.id === \"string\" &&\n      typeof item.titulo === \"string\" && typeof item.concluida === \"boolean\"\n    ) : [];\n  } catch {\n    return [];\n  }\n}\n\nfunction salvar() {\n  try {\n    localStorage.setItem(\"tarefas-web-lab\", JSON.stringify(tarefas));\n  } catch {\n    status.textContent = \"O navegador não conseguiu salvar as tarefas.\";\n  }\n}",
        "Mantenha visível o aviso quando o navegador não conseguir salvar.",
        "No evento de adicionar, escreva a mensagem de sucesso antes de chamar salvar(), de modo que o aviso de erro tenha prioridade."
      ]
    ]
  ],
  [
    "Frontend avançado",
    "Avançado",
    "Organize regras, carregue dados e trate falhas.",
    "⇄",
    [
      [
        "Módulos ES",
        "Módulos permitem dividir o JavaScript em arquivos com responsabilidades claras. Exporte funções de um módulo e importe-as no arquivo que precisa delas.",
        [
          "Mova normalizarTitulo e tituloValido para regras.js e adicione export em ambas.",
          "Importe as funções em app.js como no exemplo e troque a tag do script por <script type=\"module\" src=\"app.js\"></script>.",
          "Abra o projeto com um servidor estático local. Se tiver Python, execute python -m http.server 8000 dentro da pasta e abra http://localhost:8000/."
        ],
        "app.js · primeira linha",
        "import { normalizarTitulo, tituloValido } from \"./regras.js\";",
        "Separe a regra de filtrar tarefas para que ela possa ser usada sem o DOM.",
        "Crie export function filtrar(tarefas, valor) em regras.js. Em app.js, visiveis pode chamar filtrar(tarefas, filtro.value)."
      ],
      [
        "Fetch, async e tratamento de erros",
        "fetch solicita um recurso. await espera a resposta dentro da função assíncrona. response.ok indica se o status HTTP está na faixa de sucesso.",
        [
          "Crie sugestoes.json na mesma pasta com o conteúdo [\"Revisar formulários\", \"Praticar Grid\"].",
          "Crie um botão type=\"button\" com id=\"sugestoes\" e o texto Carregar sugestões.",
          "Acrescente o trecho a app.js, teste via localhost e renomeie temporariamente o JSON para verificar o estado de erro."
        ],
        "app.js",
        "const sugestoes = document.querySelector(\"#sugestoes\");\nsugestoes.addEventListener(\"click\", async () => {\n  sugestoes.disabled = true;\n  status.textContent = \"Carregando sugestões…\";\n  try {\n    const resposta = await fetch(\"./sugestoes.json\");\n    if (!resposta.ok) throw new Error(\"Falha no carregamento\");\n    const itens = await resposta.json();\n    if (!Array.isArray(itens) || !itens.every((item) => typeof item === \"string\")) {\n      throw new Error(\"Formato inesperado\");\n    }\n    status.textContent = \"Sugestões: \" + itens.join(\", \");\n  } catch {\n    status.textContent = \"Não foi possível carregar as sugestões.\";\n  } finally {\n    sugestoes.disabled = false;\n  }\n});",
        "Mostre uma mensagem específica quando o arquivo for apenas [].",
        "Use itens.length para escolher entre apresentar as sugestões e mostrar 'Nenhuma sugestão disponível.'."
      ],
      [
        "Temas e movimento reduzido",
        "Variáveis CSS centralizam cores e espaçamentos. Use preferências do usuário para ajustar o tema. Respeite prefers-reduced-motion para animações acrescentadas ao projeto.",
        [
          "Adicione o exemplo ao fim da folha de estilos.",
          "Aplique as variáveis aos inputs, à borda dos cartões e ao estado de foco.",
          "Emule tema escuro no navegador e verifique o contraste do texto e do foco."
        ],
        "style.css",
        ":root {\n  color-scheme: light dark;\n  --fundo: #f8fafc;\n  --texto: #172534;\n  --foco: #075985;\n}\n@media (prefers-color-scheme: dark) {\n  :root { --fundo: #132032; --texto: #f1f5f9; --foco: #7dd3fc; }\n}\nbody { background: var(--fundo); color: var(--texto); }\n:focus-visible { outline-color: var(--foco); }\n@media (prefers-reduced-motion: reduce) {\n  html { scroll-behavior: auto; }\n}",
        "Crie uma variável de borda com bom contraste nos dois temas.",
        "Declare --borda em :root, substitua o valor no tema escuro e aplique border-color: var(--borda) nos elementos."
      ]
    ]
  ],
  [
    "Testes e publicação",
    "Avançado",
    "Revise a experiência e publique o painel.",
    "▱",
    [
      [
        "Teste suas regras",
        "Uma função pura pode ser testada com entradas e retornos esperados. Teste os casos comuns e também os valores no limite.",
        [
          "Crie testes.html ao lado de regras.js e cole o exemplo.",
          "Abra a página de testes pelo servidor local. Observe o resultado que aparece no navegador.",
          "Troque uma expectativa de propósito para confirmar que o erro aparece."
        ],
        "testes.html",
        "<!doctype html>\n<html lang=\"pt-BR\">\n<meta charset=\"utf-8\">\n<title>Testes do painel</title>\n<p id=\"resultado\" role=\"status\">Executando…</p>\n<script type=\"module\">\n  import { normalizarTitulo, tituloValido } from \"./regras.js\";\n  const casos = [\n    normalizarTitulo(\"  HTML  \") === \"HTML\",\n    tituloValido(\"\") === false,\n    tituloValido(\"a\".repeat(80)) === true,\n    tituloValido(\"a\".repeat(81)) === false,\n  ];\n  document.querySelector(\"#resultado\").textContent =\n    casos.every(Boolean) ? \"Todos os testes passaram.\" : \"Há testes com falha.\";\n</script>\n</html>",
        "Acrescente um teste para um título formado por espaços, usando as duas funções.",
        "Verifique tituloValido(normalizarTitulo('   ')) === false como um novo caso."
      ],
      [
        "Depuração e acessibilidade",
        "O Console informa erros de JavaScript. A aba Rede mostra requisições e status HTTP. A navegação por teclado revela problemas de ordem e visibilidade do foco.",
        [
          "No projeto, siga o fluxo completo com Tab, Enter e Espaço.",
          "Teste em uma viewport estreita e confira se a página permanece utilizável sem rolagem horizontal.",
          "Abra a aba Rede e confirme o carregamento de app.js, regras.js, style.css e sugestoes.json."
        ],
        "Console do navegador",
        "console.table(\n  [...document.querySelectorAll(\"button\")].map((botao) => ({\n    texto: botao.textContent,\n    rotulo: botao.getAttribute(\"aria-label\"),\n    desativado: botao.disabled,\n  }))\n);",
        "Compare os nomes acessíveis dos botões Remover de duas tarefas.",
        "O texto visível é igual, mas cada aria-label inclui o título da tarefa. Confira na inspeção de acessibilidade do navegador."
      ],
      [
        "Publique o painel de estudos",
        "Um site estático pode ser publicado a partir de uma pasta com HTML, CSS, JavaScript, imagens e JSON. Caminhos relativos ajudam o mesmo projeto a funcionar quando publicado em uma subpasta.",
        [
          "Escolha um serviço de hospedagem estática e publique a pasta com index.html na raiz da publicação.",
          "Abra a URL HTTPS e confira as tarefas, os filtros e o botão de sugestões.",
          "Recarregue a mesma página para verificar a persistência. O armazenamento local do site publicado é separado do localhost."
        ],
        "Arquivos do projeto",
        "painel-de-estudos/\n├── index.html\n├── style.css\n├── app.js\n├── regras.js\n├── sugestoes.json\n├── testes.html\n└── caderno.jpg   (se estiver referenciado)",
        "Mostre que o painel funciona em um celular e num computador. Registre a URL e os critérios que conseguiu verificar.",
        "Use o checklist do projeto final. Para requisições com erro 404, confira a pasta publicada e a grafia exata dos arquivos, incluindo maiúsculas."
      ]
    ]
  ]
];
