const course = [
  [
    "Objetos e classes",
    "Iniciante",
    "Represente entidades e reúna dados e ações.",
    "⌘",
    [
      [
        "Estados, ações e objetos",
        "Um objeto reúne propriedades e operações relacionadas. O título e o progresso fazem parte do estado de um material. As ações podem ler ou modificar esse estado.",
        [
          "Identifique as propriedades e o método no exemplo.",
          "Observe que this aponta para o objeto em material.concluir().",
          "Execute e compare o valor antes e depois da chamada."
        ],
        "JavaScript",
        "const material = {\n  titulo: \"Introdução à programação\",\n  concluido: false,\n  concluir() {\n    this.concluido = true;\n  },\n};\n\nconsole.log(material.titulo, material.concluido);\nmaterial.concluir();\nconsole.log(material.concluido);",
        "Adicione um método reabrir que volte o estado para false.",
        "Defina reabrir() { this.concluido = false; } depois de concluir e chame material.reabrir()."
      ],
      [
        "Classes, construtores e instâncias",
        "Uma classe define como criar objetos de um tipo. O construtor recebe os dados iniciais e new cria uma instância com estado próprio.",
        [
          "Crie dois objetos Livro com títulos e quantidades diferentes.",
          "Localize onde o construtor guarda cada argumento.",
          "Mude o título de um livro e confira que o outro permanece igual."
        ],
        "JavaScript",
        "class Livro {\n  constructor(titulo, paginas) {\n    this.titulo = titulo;\n    this.paginas = paginas;\n  }\n\n  resumo() {\n    return this.titulo + \" · \" + this.paginas + \" páginas\";\n  }\n}\n\nconst primeiro = new Livro(\"Classes na prática\", 90);\nconst segundo = new Livro(\"Estruturas de dados\", 120);\nconsole.log(primeiro.resumo());\nconsole.log(segundo.resumo());",
        "Adicione uma propriedade autor e mostre-a no resumo.",
        "Inclua autor no construtor, atribua this.autor = autor e passe o nome ao criar cada Livro."
      ],
      [
        "Encapsulamento e regras",
        "Um campo privado começa com #. A classe pode controlar como o estado muda por meio de métodos. Uma regra que deve permanecer verdadeira, como progresso entre 0 e 100, é uma invariante.",
        [
          "Execute a leitura do progresso antes e depois de avançar.",
          "Experimente trocar 25 por 140.",
          "Troque por -5 e compare o resultado que aparece."
        ],
        "JavaScript",
        "class Progresso {\n  #valor = 0;\n\n  avancar(pontos) {\n    if (!Number.isInteger(pontos) || pontos < 0) {\n      throw new Error(\"Informe pontos inteiros e não negativos.\");\n    }\n    this.#valor = Math.min(100, this.#valor + pontos);\n  }\n\n  get valor() {\n    return this.#valor;\n  }\n}\n\nconst leitura = new Progresso();\nconsole.log(leitura.valor);\nleitura.avancar(25);\nconsole.log(leitura.valor);",
        "Adicione uma operação reiniciar e confira se a leitura volta a zero.",
        "Crie reiniciar() { this.#valor = 0; } dentro da classe."
      ]
    ]
  ],
  [
    "Listas e mapas",
    "Iniciante",
    "Escolha entre sequência ordenada e acesso por chave.",
    "▤",
    [
      [
        "Listas com arrays",
        "Um array mantém uma sequência de elementos. O primeiro índice é zero. push adiciona ao fim. Use for...of quando só precisa dos elementos e não dos índices.",
        [
          "Observe a ordem usada no cadastro dos materiais.",
          "Acrescente um quarto item com push.",
          "Mostre o primeiro título e a quantidade de registros."
        ],
        "JavaScript",
        "const materiais = [\n  { id: \"l1\", titulo: \"Classes\", minutos: 20 },\n  { id: \"v1\", titulo: \"Composição\", minutos: 12 },\n];\nmateriais.push({ id: \"l2\", titulo: \"Mapas\", minutos: 15 });\n\nconsole.log(materiais[0].titulo, materiais.length);\nfor (const material of materiais) {\n  console.log(material.titulo);\n}",
        "Exiba o último material mesmo que o tamanho da lista mude.",
        "Use materiais[materiais.length - 1] em uma lista com pelo menos um elemento."
      ],
      [
        "Filtrar, mapear e ordenar",
        "filter seleciona elementos. map transforma cada entrada. sort reordena o array em que é chamado. Faça uma cópia antes de ordenar se for necessário preservar a sequência original.",
        [
          "Selecione os materiais com até 20 minutos.",
          "Ordene a lista filtrada por duração, com id como desempate.",
          "Confira se a coleção de entrada continua na mesma ordem."
        ],
        "JavaScript",
        "const materiais = [\n  { id: \"l1\", titulo: \"Classes\", minutos: 20 },\n  { id: \"v1\", titulo: \"Composição\", minutos: 12 },\n  { id: \"l2\", titulo: \"Mapas\", minutos: 30 },\n];\n\nconst curtos = materiais\n  .filter((item) => item.minutos <= 20)\n  .sort((a, b) => a.minutos - b.minutos || a.id.localeCompare(b.id));\nconsole.log(curtos.map((item) => item.titulo));\nconsole.log(materiais.map((item) => item.titulo));",
        "Se você retirar filter, como pode manter a lista original intacta?",
        "Comece com [...materiais].sort(...) para ordenar uma cópia."
      ],
      [
        "Dicionários com Map",
        "Um mapa associa cada chave a um valor. set grava, get consulta e has verifica se a chave existe. Use identificadores quando os títulos puderem se repetir.",
        [
          "Cadastre dois materiais com o mesmo título e IDs diferentes.",
          "Busque o material de ID v1 e observe o valor retornado.",
          "Consulte um ID ausente e confira a diferença entre has e get."
        ],
        "JavaScript",
        "const porId = new Map();\nporId.set(\"l1\", { titulo: \"Introdução\", tipo: \"livro\" });\nporId.set(\"v1\", { titulo: \"Introdução\", tipo: \"vídeo\" });\n\nconsole.log(porId.get(\"v1\"));\nconsole.log(porId.has(\"x9\"), porId.get(\"x9\"));\nconsole.log([...porId.keys()]);",
        "O que acontece se chamar set novamente com a mesma chave?",
        "O valor anterior é substituído. Para rejeitar duplicidade, verifique has antes de set."
      ]
    ]
  ],
  [
    "Reaproveitamento de código",
    "Intermediário",
    "Divida responsabilidades e combine objetos pequenos.",
    "◇",
    [
      [
        "Composição",
        "Composição permite que um objeto use outro para realizar parte do trabalho. Um plano de estudos pode guardar materiais e delegar a eles a descrição de cada item.",
        [
          "Identifique quem guarda os materiais e quem implementa resumo.",
          "Acrescente um segundo material ao plano.",
          "Confira como o plano monta a lista sem conhecer as propriedades internas de cada material."
        ],
        "JavaScript",
        "class Material {\n  constructor(titulo) {\n    this.titulo = titulo;\n  }\n  resumo() {\n    return this.titulo;\n  }\n}\n\nclass Plano {\n  #materiais = [];\n\n  incluir(material) {\n    this.#materiais.push(material);\n  }\n\n  listar() {\n    return this.#materiais.map((item) => item.resumo());\n  }\n}\n\nconst plano = new Plano();\nplano.incluir(new Material(\"Coleções\"));\nconsole.log(plano.listar());",
        "Adicione um método quantidade ao plano.",
        "Retorne this.#materiais.length. A classe mantém o array privado."
      ],
      [
        "Herança e especialização",
        "Use extends quando uma classe representa uma versão especializada da outra. super chama o construtor da classe base. Um método pode ser sobrescrito para adaptar o comportamento.",
        [
          "Crie um Livro a partir da classe Material.",
          "Observe por que super precisa rodar antes do acesso a this no construtor de Livro.",
          "Compare os dois métodos resumo e identifique o comportamento reaproveitado."
        ],
        "JavaScript",
        "class Material {\n  constructor(titulo) {\n    this.titulo = titulo;\n  }\n\n  resumo() {\n    return this.titulo;\n  }\n}\n\nclass Livro extends Material {\n  constructor(titulo, paginas) {\n    super(titulo);\n    this.paginas = paginas;\n  }\n\n  resumo() {\n    return super.resumo() + \" · \" + this.paginas + \" páginas\";\n  }\n}\n\nconsole.log(new Material(\"Guia\").resumo());\nconsole.log(new Livro(\"Guia\", 80).resumo());",
        "Crie uma classe Video que acrescente a duração em minutos.",
        "Use extends Material, inicialize o título com super(titulo) e implemente resumo() com a duração."
      ],
      [
        "Polimorfismo sem classe base",
        "Objetos diferentes podem responder à mesma operação. O código que usa resumo() pode tratar livros e vídeos da mesma forma, enquanto cada objeto decide como se descrever.",
        [
          "Observe que o laço chama o mesmo método para cada item.",
          "Adicione outro tipo com resumo, por exemplo um exercício com número de questões.",
          "Execute e confira que o laço continua funcionando."
        ],
        "JavaScript",
        "class Livro {\n  resumo() {\n    return \"Classes na prática · 90 páginas\";\n  }\n}\n\nclass Video {\n  resumo() {\n    return \"Composição · 12 minutos\";\n  }\n}\n\nconst materiais = [new Livro(), new Video()];\nfor (const material of materiais) {\n  console.log(material.resumo());\n}",
        "Por que o laço não precisa de if para separar Livro e Video?",
        "Os dois respondem a resumo(). A diferença fica em cada implementação."
      ]
    ]
  ],
  [
    "Árvores",
    "Intermediário",
    "Modele hierarquias de categorias e explore percursos.",
    "◎",
    [
      [
        "Raiz, filhos e folhas",
        "Uma árvore modela níveis. A raiz é o nó inicial. Cada nó pode ter filhos, e uma folha não tem filhos. Um nó pode guardar objetos e referências para outros nós.",
        [
          "Localize a raiz, a categoria Programação e a folha Mapas.",
          "Use filhos[0] para acessar Programação.",
          "Acrescente uma folha chamada Classes na categoria Programação."
        ],
        "JavaScript",
        "class Categoria {\n  constructor(nome) {\n    this.nome = nome;\n    this.filhos = [];\n  }\n\n  incluir(categoria) {\n    this.filhos.push(categoria);\n  }\n}\n\nconst raiz = new Categoria(\"Materiais\");\nconst programacao = new Categoria(\"Programação\");\nraiz.incluir(programacao);\nprogramacao.incluir(new Categoria(\"Mapas\"));\nconsole.log(raiz.nome, raiz.filhos[0].nome);\nconsole.log(programacao.filhos[0].nome);",
        "Quais nós são folhas antes e depois de acrescentar Classes?",
        "Antes, apenas Mapas. Depois, Mapas e Classes. Programação tem filhos."
      ],
      [
        "Busca em profundidade",
        "Uma busca em profundidade explora os descendentes de um ramo antes de voltar aos outros. A condição de parada aparece quando o nó atual tem o nome procurado ou quando nenhum de seus filhos retorna um resultado.",
        [
          "Siga a busca pela categoria Mapas.",
          "Teste um nome ausente e observe o retorno null.",
          "Mude a ordem dos filhos e veja em que sequência uma busca por nome ausente visita os nós."
        ],
        "JavaScript",
        "const raiz = {\n  nome: \"Materiais\",\n  filhos: [\n    { nome: \"Programação\", filhos: [{ nome: \"Mapas\", filhos: [] }] },\n    { nome: \"Design\", filhos: [] },\n  ],\n};\n\nfunction buscar(no, nome) {\n  if (no.nome === nome) return no;\n  for (const filho of no.filhos) {\n    const achado = buscar(filho, nome);\n    if (achado) return achado;\n  }\n  return null;\n}\n\nconsole.log(buscar(raiz, \"Mapas\")?.nome);\nconsole.log(buscar(raiz, \"Redes\"));",
        "Como imprimir a ordem da visita de todos os nós?",
        "Inclua console.log(no.nome) no início da função e busque um nome ausente."
      ],
      [
        "Percurso em largura",
        "Uma busca em largura visita todos os nós de um nível antes de descer. Use uma fila. O índice de leitura avança sem precisar retirar o primeiro elemento do array.",
        [
          "Acompanhe o conteúdo da fila a cada passo.",
          "Compare a ordem com a busca em profundidade da aula anterior.",
          "Adicione uma filha à categoria Design e veja em que momento aparece."
        ],
        "JavaScript",
        "const raiz = {\n  nome: \"Materiais\",\n  filhos: [\n    { nome: \"Programação\", filhos: [{ nome: \"Mapas\", filhos: [] }] },\n    { nome: \"Design\", filhos: [] },\n  ],\n};\n\nfunction nomesPorNivel(inicio) {\n  const fila = [inicio];\n  const nomes = [];\n  for (let proximo = 0; proximo < fila.length; proximo += 1) {\n    const no = fila[proximo];\n    nomes.push(no.nome);\n    for (const filho of no.filhos) fila.push(filho);\n  }\n  return nomes;\n}\n\nconsole.log(nomesPorNivel(raiz));",
        "Por que Design vem antes de Mapas?",
        "Design está no mesmo nível que Programação. Mapas fica um nível abaixo."
      ]
    ]
  ],
  [
    "Organização e qualidade",
    "Avançado",
    "Defina responsabilidades, proteja coleções e teste regras.",
    "⇄",
    [
      [
        "Organize o código por responsabilidade",
        "A classe de domínio cuida das regras. Uma função de apresentação transforma o estado em texto. Separe essas partes para mudar um formato sem mexer nas regras.",
        [
          "Identifique quem guarda o material, quem indexa por ID e quem produz a mensagem.",
          "Consulte um ID presente e um ausente.",
          "Altere o texto de formato sem editar Catalogo."
        ],
        "JavaScript",
        "class Catalogo {\n  #porId = new Map();\n\n  cadastrar(id, material) {\n    if (this.#porId.has(id)) throw new Error(\"ID duplicado.\");\n    this.#porId.set(id, material);\n  }\n\n  buscar(id) {\n    return this.#porId.get(id) ?? null;\n  }\n}\n\nfunction formatar(material) {\n  return material ? \"Encontrado: \" + material.titulo : \"Material ausente.\";\n}\n\nconst catalogo = new Catalogo();\ncatalogo.cadastrar(\"l1\", { titulo: \"Classes na prática\" });\nconsole.log(formatar(catalogo.buscar(\"l1\")));\nconsole.log(formatar(catalogo.buscar(\"x9\")));",
        "Como separar esse exemplo em arquivos para um site maior?",
        "Exporte Catalogo de catalogo.js. Mantenha formatar em apresentacao.js. Importe ambos em app.js com um script type=\"module\" servido via HTTP local."
      ],
      [
        "Proteja coleções internas",
        "Quando dois nomes apontam para o mesmo objeto, uma mutação por um deles pode afetar o outro. Para expor uma lista de registros com campos simples, retorne uma nova lista com cópias de cada objeto.",
        [
          "Mude a lista devolvida por listar.",
          "Confira que a próxima leitura preserva o catálogo.",
          "Observe por que copiar apenas o array ainda compartilharia os objetos dentro dele."
        ],
        "JavaScript",
        "class ListaDeMateriais {\n  #itens = [{ id: \"l1\", titulo: \"Classes\" }];\n\n  listar() {\n    return this.#itens.map((item) => ({ ...item }));\n  }\n}\n\nconst materiais = new ListaDeMateriais();\nconst copia = materiais.listar();\ncopia[0].titulo = \"Outro\";\ncopia.push({ id: \"l2\", titulo: \"Árvores\" });\nconsole.log(materiais.listar());",
        "O que acontece se um item tiver um objeto detalhes dentro dele?",
        "O spread copia só o nível de fora. Copie detalhes explicitamente ou produza um resumo sem expor objetos internos."
      ],
      [
        "Testes para regras de domínio",
        "Exercite as operações públicas e compare o resultado observado com o esperado. Inclua um caso de sucesso, um de dado ausente e um de duplicidade.",
        [
          "Rode o exemplo e confira as três verificações.",
          "Remova temporariamente a validação de duplicidade e observe o teste que falha.",
          "Reponha a validação e verifique se a informação original foi preservada."
        ],
        "JavaScript",
        "class Indice {\n  #itens = new Map();\n\n  incluir(id, titulo) {\n    if (this.#itens.has(id)) return false;\n    this.#itens.set(id, titulo);\n    return true;\n  }\n\n  buscar(id) {\n    return this.#itens.get(id) ?? null;\n  }\n}\n\nconst indice = new Indice();\nconst resultados = [\n  indice.incluir(\"l1\", \"Classes\") === true,\n  indice.buscar(\"x9\") === null,\n  indice.incluir(\"l1\", \"Outro\") === false && indice.buscar(\"l1\") === \"Classes\",\n];\nresultados.forEach((ok, i) => console.log(\"Caso \" + (i + 1), ok ? \"OK\" : \"FALHOU\"));",
        "Acrescente um teste que busque um item logo após cadastrá-lo.",
        "Depois de incluir um novo ID, compare indice.buscar com o título desse item."
      ]
    ]
  ],
  [
    "Projeto final",
    "Avançado",
    "Integre classes, listas, mapas e uma árvore de categorias.",
    "▱",
    [
      [
        "Planeje o catálogo de estudos",
        "O catálogo precisa cadastrar livros e vídeos, organizar categorias em níveis e consultar materiais pelo ID. Uma lista preserva a ordem de exibição, um mapa indexa IDs e a árvore representa a hierarquia.",
        [
          "Crie duas categorias com IDs distintos e escolha uma categoria pai.",
          "Desenhe a hierarquia antes de escrever as classes.",
          "Associe cada operação à estrutura que oferece o acesso mais direto."
        ],
        "JavaScript",
        "const dados = {\n  categorias: [\n    { id: \"programacao\", pai: \"raiz\" },\n    { id: \"poo\", pai: \"programacao\" },\n  ],\n  recursos: [\n    { id: \"l1\", categoria: \"programacao\", tipo: \"livro\" },\n    { id: \"v1\", categoria: \"poo\", tipo: \"video\" },\n  ],\n};\n\nconsole.log(dados.categorias.map((item) => item.pai + \" → \" + item.id));\nconsole.log(dados.recursos.map((item) => item.id + \" em \" + item.categoria));",
        "Por que um Map de recursos não substitui a árvore de categorias?",
        "O mapa localiza um recurso pelo ID. A árvore preserva quais categorias estão dentro de outras e a ordem de navegação."
      ],
      [
        "Monte o catálogo completo",
        "Categoria guarda filhos e materiais na ordem de cadastro. Catalogo mantém mapas para consultar os IDs e garantir que uma categoria seja criada uma vez. Livro e Video expõem o mesmo método resumo.",
        [
          "Execute o código e compare a saída do mapa com a árvore.",
          "Cadastre mais um vídeo numa categoria existente.",
          "Crie uma categoria abaixo de Orientação a objetos e veja o novo nível no relatório."
        ],
        "JavaScript",
        "class Livro {\n  constructor(id, titulo, paginas) {\n    this.id = id;\n    this.titulo = titulo;\n    this.paginas = paginas;\n  }\n\n  resumo() {\n    return this.titulo + \" · \" + this.paginas + \" páginas\";\n  }\n}\n\nclass Video {\n  constructor(id, titulo, minutos) {\n    this.id = id;\n    this.titulo = titulo;\n    this.minutos = minutos;\n  }\n\n  resumo() {\n    return this.titulo + \" · \" + this.minutos + \" minutos\";\n  }\n}\n\nclass Categoria {\n  #filhas = [];\n  #recursos = [];\n\n  constructor(nome) {\n    this.nome = nome;\n  }\n\n  incluirCategoria(categoria) {\n    this.#filhas.push(categoria);\n  }\n\n  incluirRecurso(recurso) {\n    this.#recursos.push(recurso);\n  }\n\n  arvore() {\n    return {\n      nome: this.nome,\n      recursos: this.#recursos.map((recurso) => recurso.resumo()),\n      filhas: this.#filhas.map((filha) => filha.arvore()),\n    };\n  }\n}\n\nclass Catalogo {\n  #raiz = new Categoria(\"Materiais\");\n  #categorias = new Map([[\"raiz\", this.#raiz]]);\n  #recursos = new Map();\n\n  criarCategoria(id, nome, paiId = \"raiz\") {\n    if (this.#categorias.has(id)) throw new Error(\"Categoria duplicada.\");\n    const pai = this.#categorias.get(paiId);\n    if (!pai) throw new Error(\"Categoria pai inexistente.\");\n    const categoria = new Categoria(nome);\n    pai.incluirCategoria(categoria);\n    this.#categorias.set(id, categoria);\n  }\n\n  cadastrar(recurso, categoriaId) {\n    if (this.#recursos.has(recurso.id)) throw new Error(\"Recurso duplicado.\");\n    const categoria = this.#categorias.get(categoriaId);\n    if (!categoria) throw new Error(\"Categoria inexistente.\");\n    categoria.incluirRecurso(recurso);\n    this.#recursos.set(recurso.id, recurso);\n  }\n\n  buscar(id) {\n    return this.#recursos.get(id)?.resumo() ?? null;\n  }\n\n  exibirArvore() {\n    return this.#raiz.arvore();\n  }\n}\n\nconst catalogo = new Catalogo();\ncatalogo.criarCategoria(\"programacao\", \"Programação\");\ncatalogo.criarCategoria(\"poo\", \"Orientação a objetos\", \"programacao\");\ncatalogo.cadastrar(new Livro(\"l1\", \"Classes na prática\", 90), \"programacao\");\ncatalogo.cadastrar(new Video(\"v1\", \"Composição\", 12), \"poo\");\n\nconsole.log(catalogo.buscar(\"v1\"));\nconsole.log(JSON.stringify(catalogo.exibirArvore(), null, 2));",
        "Acrescente um livro chamado Árvores com ID l2 à categoria poo.",
        "Depois das categorias, chame catalogo.cadastrar(new Livro('l2', 'Árvores', 60), 'poo')."
      ],
      [
        "Verifique e estenda seu projeto",
        "Teste a busca por ID, a montagem da árvore e as regras de cadastro. A saída do catálogo é um relatório com dados simples, pronto para ser usado na apresentação.",
        [
          "Rode a verificação inicial no editor.",
          "Acrescente um teste de categoria pai inválida.",
          "Reduza o console a resultados claros que outra pessoa possa entender."
        ],
        "JavaScript",
        "class Livro {\n  constructor(id, titulo, paginas) {\n    this.id = id;\n    this.titulo = titulo;\n    this.paginas = paginas;\n  }\n\n  resumo() {\n    return this.titulo + \" · \" + this.paginas + \" páginas\";\n  }\n}\n\nclass Video {\n  constructor(id, titulo, minutos) {\n    this.id = id;\n    this.titulo = titulo;\n    this.minutos = minutos;\n  }\n\n  resumo() {\n    return this.titulo + \" · \" + this.minutos + \" minutos\";\n  }\n}\n\nclass Categoria {\n  #filhas = [];\n  #recursos = [];\n\n  constructor(nome) {\n    this.nome = nome;\n  }\n\n  incluirCategoria(categoria) {\n    this.#filhas.push(categoria);\n  }\n\n  incluirRecurso(recurso) {\n    this.#recursos.push(recurso);\n  }\n\n  arvore() {\n    return {\n      nome: this.nome,\n      recursos: this.#recursos.map((recurso) => recurso.resumo()),\n      filhas: this.#filhas.map((filha) => filha.arvore()),\n    };\n  }\n}\n\nclass Catalogo {\n  #raiz = new Categoria(\"Materiais\");\n  #categorias = new Map([[\"raiz\", this.#raiz]]);\n  #recursos = new Map();\n\n  criarCategoria(id, nome, paiId = \"raiz\") {\n    if (this.#categorias.has(id)) throw new Error(\"Categoria duplicada.\");\n    const pai = this.#categorias.get(paiId);\n    if (!pai) throw new Error(\"Categoria pai inexistente.\");\n    const categoria = new Categoria(nome);\n    pai.incluirCategoria(categoria);\n    this.#categorias.set(id, categoria);\n  }\n\n  cadastrar(recurso, categoriaId) {\n    if (this.#recursos.has(recurso.id)) throw new Error(\"Recurso duplicado.\");\n    const categoria = this.#categorias.get(categoriaId);\n    if (!categoria) throw new Error(\"Categoria inexistente.\");\n    categoria.incluirRecurso(recurso);\n    this.#recursos.set(recurso.id, recurso);\n  }\n\n  buscar(id) {\n    return this.#recursos.get(id)?.resumo() ?? null;\n  }\n\n  exibirArvore() {\n    return this.#raiz.arvore();\n  }\n}\n\nconst catalogo = new Catalogo();\ncatalogo.criarCategoria(\"programacao\", \"Programação\");\ncatalogo.criarCategoria(\"poo\", \"Orientação a objetos\", \"programacao\");\ncatalogo.cadastrar(new Livro(\"l1\", \"Classes na prática\", 90), \"programacao\");\ncatalogo.cadastrar(new Video(\"v1\", \"Composição\", 12), \"poo\");\n\nfunction verificar(condicao, mensagem) {\n  if (!condicao) throw new Error(mensagem);\n  console.log(\"OK · \" + mensagem);\n}\n\nverificar(catalogo.buscar(\"v1\") === \"Composição · 12 minutos\", \"Busca por ID\");\nverificar(catalogo.buscar(\"ausente\") === null, \"ID ausente\");\n\nconst programacao = catalogo.exibirArvore().filhas[0];\nverificar(programacao.filhas[0].nome === \"Orientação a objetos\", \"Hierarquia\");\nverificar(programacao.recursos.length === 1, \"Recurso na categoria correta\");\n\nlet rejeitou = false;\ntry {\n  catalogo.cadastrar(new Livro(\"v1\", \"Duplicado\", 40), \"poo\");\n} catch (erro) {\n  rejeitou = erro.message === \"Recurso duplicado.\";\n}\nverificar(rejeitou, \"ID duplicado rejeitado\");",
        "Acrescente uma contagem de recursos por categoria, incluindo as descendentes.",
        "Em Categoria, some this.#recursos.length ao total retornado pelo mesmo método em cada filha. Confira se Materiais tem total 2."
      ]
    ]
  ]
];
