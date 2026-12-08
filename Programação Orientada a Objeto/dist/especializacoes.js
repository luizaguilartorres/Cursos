const specializations = {
  "typescript": {
    "name": "TypeScript",
    "file": "exemplo.ts",
    "commands": "npx tsc --strict --target ES2022 --outDir compilado exemplo.ts\nnode compilado/exemplo.js",
    "theme": "#a9ceff",
    "modules": [
      [
        "Objetos e comportamento",
        "Iniciante",
        "Pratique a sintaxe com exemplos executáveis.",
        "⌘",
        [
          [
            "Tipos de objetos e opcionais",
            "Uma propriedade com ? pode estar ausente. Use ?? para definir o valor padrão.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "TypeScript",
            "type Tarefa = { titulo: string; prazo?: string };\nconst tarefa: Tarefa = { titulo: 'Revisar' };\nconsole.log(tarefa.prazo ?? 'Sem prazo');",
            "Adicione um prazo ao objeto.",
            "Inclua prazo: 'amanhã' na declaração."
          ],
          [
            "Estados discriminados",
            "Um campo literal distingue os casos de uma união. Cada caso pode exigir dados diferentes.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "TypeScript",
            "type Resultado = { ok: true; total: number } | { ok: false; erro: string };\nfunction mostrar(r: Resultado): string {\n  return r.ok ? String(r.total) : r.erro;\n}\nconsole.log(mostrar({ ok: false, erro: 'Sem dados' }));",
            "Monte um resultado de sucesso.",
            "Passe { ok: true, total: 3 }."
          ],
          [
            "Funções tipadas",
            "Declare os tipos dos parâmetros e do retorno para verificar como uma função é chamada.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "TypeScript",
            "function somar(a: number, b: number): number {\n  return a + b;\n}\nconsole.log(somar(20, 15));",
            "Teste somar com um argumento string.",
            "O compilador exige number nas duas posições."
          ]
        ]
      ],
      [
        "Coleções e organização",
        "Intermediário",
        "Aplique regras e estruturas adequadas à linguagem.",
        "▤",
        [
          [
            "readonly e funções de transformação",
            "readonly impede mutações por meio da referência tipada. Crie uma nova coleção quando quiser transformar dados.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "TypeScript",
            "function dobrar(valores: readonly number[]): number[] {\n  return valores.map(n => n * 2);\n}\nconsole.log(JSON.stringify(dobrar([2, 4])));",
            "Tente usar valores.push(3) dentro da função.",
            "O parâmetro readonly não disponibiliza push."
          ],
          [
            "Genéricos",
            "Um genérico conserva a relação entre os tipos de entrada e saída.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "TypeScript",
            "function primeiro<T>(itens: readonly T[]): T | undefined {\n  return itens[0];\n}\nconsole.log(primeiro(['Go', 'TypeScript']));",
            "Chame com um array vazio.",
            "A função devolve undefined."
          ],
          [
            "Dados externos e unknown",
            "Uma anotação não valida JSON em execução. Trate dados externos como unknown e confira sua estrutura antes de usá-los.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "TypeScript",
            "const valor: unknown = JSON.parse('{\"titulo\":\"Estudar\"}');\nif (typeof valor === 'object' && valor !== null && 'titulo' in valor && typeof valor.titulo === 'string') {\n  console.log(valor.titulo);\n}",
            "Passe um objeto com titulo numérico.",
            "A verificação typeof do título impede a saída."
          ]
        ]
      ],
      [
        "Árvore de categorias",
        "Avançado",
        "Resolva o exercício final em código.",
        "◇",
        [
          [
            "Raiz e filhos numa árvore",
            "Uma árvore representa categorias. A função recursiva visita cada categoria antes das suas filhas.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "TypeScript",
            "type Categoria = { nome: string; filhas: Categoria[] };\nfunction visitar(no: Categoria): string[] {\n  return [no.nome, ...no.filhas.flatMap(visitar)];\n}\nconst raiz: Categoria = { nome: \"Estudos\", filhas: [{ nome: \"Tipos\", filhas: [] }] };\nconsole.log(visitar(raiz));",
            "Identifique a raiz e um filho.",
            "A primeira linha da saída é a raiz Estudos."
          ],
          [
            "Percorra as categorias",
            "Uma árvore representa categorias. A função recursiva visita cada categoria antes das suas filhas.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "TypeScript",
            "type Categoria = { nome: string; filhas: Categoria[] };\nfunction visitar(no: Categoria): string[] {\n  return [no.nome, ...no.filhas.flatMap(visitar)];\n}\nconst raiz: Categoria = { nome: \"Tecnologia\", filhas: [{ nome: \"Tipos\", filhas: [] }] };\nconsole.log(visitar(raiz));",
            "Mude a ordem ou os nomes das categorias.",
            "A visita imprime o nó atual antes da categoria filha."
          ],
          [
            "Projeto: árvore de categorias",
            "Uma árvore representa categorias. A função recursiva visita cada categoria antes das suas filhas.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "TypeScript",
            "type Categoria = { nome: string; filhas: Categoria[] };\nfunction visitar(no: Categoria): string[] {\n  return [no.nome, ...no.filhas.flatMap(visitar)];\n}\nconst raiz: Categoria = { nome: \"Biblioteca\", filhas: [{ nome: \"Tipos\", filhas: [] }] };\nconsole.log(visitar(raiz));",
            "Acrescente uma categoria filha à biblioteca.",
            "Use a mesma estrutura da primeira filha e confira a ordem do percurso."
          ]
        ]
      ]
    ]
  },
  "java": {
    "name": "Java",
    "file": "Main.java",
    "commands": "javac -encoding UTF-8 Main.java\njava Main",
    "theme": "#ffcb9b",
    "modules": [
      [
        "Objetos e comportamento",
        "Iniciante",
        "Pratique a sintaxe com exemplos executáveis.",
        "⌘",
        [
          [
            "Classes, construtores e encapsulamento",
            "Uma classe descreve estado e comportamento. O construtor inicializa cada instância. Campos private ficam sob controle da classe, e métodos expõem operações sobre eles.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "Java",
            "public class Main {\n    static class Tarefa {\n        private final String titulo;\n        private boolean concluida;\n\n        Tarefa(String titulo) {\n            this.titulo = titulo;\n        }\n\n        void concluir() {\n            concluida = true;\n        }\n\n        String resumo() {\n            return titulo + \" · \" + (concluida ? \"concluída\" : \"pendente\");\n        }\n    }\n\n    public static void main(String[] args) {\n        Tarefa leitura = new Tarefa(\"Ler sobre classes\");\n        Tarefa pratica = new Tarefa(\"Revisar exercícios\");\n        leitura.concluir();\n        System.out.println(leitura.resumo());\n        System.out.println(pratica.resumo());\n    }\n}",
            "Adicione um método reabrir que volte ao estado pendente.",
            "Defina reabrir() { concluida = false; } na classe Tarefa."
          ],
          [
            "Interfaces e polimorfismo",
            "Uma interface descreve operações que vários tipos implementam. Um método pode receber o tipo da interface e usar o comportamento de cada implementação.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "Java",
            "import java.util.List;\n\npublic class Main {\n    interface Material {\n        String resumo();\n    }\n\n    record Livro(String titulo, int paginas) implements Material {\n        @Override\n        public String resumo() { return titulo + \" · \" + paginas + \" páginas\"; }\n    }\n\n    record Video(String titulo, int minutos) implements Material {\n        @Override\n        public String resumo() { return titulo + \" · \" + minutos + \" minutos\"; }\n    }\n\n    public static void main(String[] args) {\n        List<Material> materiais = List.of(new Livro(\"Classes\", 80), new Video(\"Interfaces\", 12));\n        for (Material material : materiais) {\n            System.out.println(material.resumo());\n        }\n    }\n}",
            "Por que o laço não precisa verificar o tipo de cada material?",
            "Material garante que cada objeto tem resumo(). A JVM chama a implementação correspondente."
          ],
          [
            "Composição, records e enums",
            "Composição reúne objetos com papéis diferentes. Um record é adequado para carregar dados com componentes fixos. Um enum representa um conjunto fechado de valores nomeados.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "Java",
            "import java.util.ArrayList;\nimport java.util.List;\n\npublic class Main {\n    enum Estado { PENDENTE, CONCLUIDA }\n    record Tarefa(String titulo, Estado estado) {}\n\n    static class Agenda {\n        private final List<Tarefa> tarefas = new ArrayList<>();\n\n        void incluir(Tarefa tarefa) {\n            tarefas.add(tarefa);\n        }\n\n        List<Tarefa> listar() {\n            return List.copyOf(tarefas);\n        }\n    }\n\n    public static void main(String[] args) {\n        Agenda agenda = new Agenda();\n        agenda.incluir(new Tarefa(\"Estudar Java\", Estado.PENDENTE));\n        agenda.incluir(new Tarefa(\"Instalar JDK\", Estado.CONCLUIDA));\n        System.out.println(agenda.listar().getFirst().titulo());\n    }\n}",
            "Por que listar devolve List.copyOf em vez da lista interna?",
            "Para que quem recebe a lista não consiga adicionar ou remover itens do estado da agenda."
          ]
        ]
      ],
      [
        "Coleções e organização",
        "Intermediário",
        "Aplique regras e estruturas adequadas à linguagem.",
        "▤",
        [
          [
            "List, Map, Set e genéricos",
            "List mantém ordem. Map associa chaves a valores. Set guarda elementos únicos. Entre < e >, os genéricos descrevem os tipos aceitos pela coleção.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "Java",
            "import java.util.HashMap;\nimport java.util.HashSet;\nimport java.util.List;\nimport java.util.Map;\nimport java.util.Set;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<String> atividades = List.of(\"Ler\", \"Praticar\", \"Ler\");\n        Set<String> unicas = new HashSet<>(atividades);\n        Map<String, Integer> duracao = new HashMap<>();\n        duracao.put(\"Revisar Java\", 25);\n\n        System.out.println(atividades.size() + \" itens, \" + unicas.size() + \" distintos\");\n        System.out.println(duracao.getOrDefault(\"Revisar Java\", 0));\n        System.out.println(duracao.getOrDefault(\"Outra tarefa\", 0));\n    }\n}",
            "O que muda se executar duracao.put com a mesma chave e valor 40?",
            "A entrada existente passa a guardar 40. O tamanho do mapa continua igual."
          ],
          [
            "Lambdas e streams",
            "Uma lambda descreve uma operação curta. Um stream encadeia transformações. filter seleciona, map converte elementos e toList materializa o resultado.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "Java",
            "import java.util.List;\n\npublic class Main {\n    record Tarefa(String titulo, boolean concluida) {}\n\n    public static void main(String[] args) {\n        List<Tarefa> tarefas = List.of(\n                new Tarefa(\"Instalar JDK\", true),\n                new Tarefa(\"Revisar Java\", false),\n                new Tarefa(\"Testar projeto\", false)\n        );\n        List<String> pendentes = tarefas.stream()\n                .filter(t -> !t.concluida())\n                .map(Tarefa::titulo)\n                .toList();\n        System.out.println(pendentes);\n    }\n}",
            "Liste os títulos pendentes em ordem alfabética.",
            "Adicione .sorted() depois de map e antes de toList()."
          ],
          [
            "Planeje a agenda de estudos",
            "Separe o modelo Tarefa, as operações da agenda, o repositório que lê e escreve arquivos e o menu do terminal. Um record ajuda a representar cada versão dos dados de uma tarefa.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "Java",
            "public class Main {\n    record Tarefa(long id, String titulo, boolean concluida) {\n        Tarefa concluir() {\n            return new Tarefa(id, titulo, true);\n        }\n    }\n\n    public static void main(String[] args) {\n        Tarefa original = new Tarefa(1, \"Praticar Java\", false);\n        Tarefa atualizada = original.concluir();\n        System.out.println(original.id() + \" · \" + original.concluida());\n        System.out.println(atualizada.id() + \" · \" + atualizada.concluida());\n    }\n}",
            "Onde você colocaria a regra que rejeita títulos vazios?",
            "No construtor de Tarefa. Assim, todo caminho que cria uma tarefa aplica a regra."
          ]
        ]
      ],
      [
        "Árvore de categorias",
        "Avançado",
        "Resolva o exercício final em código.",
        "◇",
        [
          [
            "Raiz e filhos numa árvore",
            "Uma árvore representa categorias. A função recursiva visita cada categoria antes das suas filhas.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "Java",
            "import java.util.List;\npublic class Main {\n    record Categoria(String nome, List<Categoria> filhas) {}\n    static void visitar(Categoria no) {\n        System.out.println(no.nome());\n        for (Categoria filha : no.filhas()) visitar(filha);\n    }\n    public static void main(String[] args) {\n        visitar(new Categoria(\"Estudos\", List.of(new Categoria(\"Classes\", List.of()))));\n    }\n}",
            "Identifique a raiz e um filho.",
            "A primeira linha da saída é a raiz Estudos."
          ],
          [
            "Percorra as categorias",
            "Uma árvore representa categorias. A função recursiva visita cada categoria antes das suas filhas.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "Java",
            "import java.util.List;\npublic class Main {\n    record Categoria(String nome, List<Categoria> filhas) {}\n    static void visitar(Categoria no) {\n        System.out.println(no.nome());\n        for (Categoria filha : no.filhas()) visitar(filha);\n    }\n    public static void main(String[] args) {\n        visitar(new Categoria(\"Tecnologia\", List.of(new Categoria(\"Classes\", List.of()))));\n    }\n}",
            "Mude a ordem ou os nomes das categorias.",
            "A visita imprime o nó atual antes da categoria filha."
          ],
          [
            "Projeto: árvore de categorias",
            "Uma árvore representa categorias. A função recursiva visita cada categoria antes das suas filhas.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "Java",
            "import java.util.List;\npublic class Main {\n    record Categoria(String nome, List<Categoria> filhas) {}\n    static void visitar(Categoria no) {\n        System.out.println(no.nome());\n        for (Categoria filha : no.filhas()) visitar(filha);\n    }\n    public static void main(String[] args) {\n        visitar(new Categoria(\"Biblioteca\", List.of(new Categoria(\"Classes\", List.of()))));\n    }\n}",
            "Acrescente uma categoria filha à biblioteca.",
            "Use a mesma estrutura da primeira filha e confira a ordem do percurso."
          ]
        ]
      ]
    ]
  },
  "csharp": {
    "name": "C#",
    "file": "Exemplo.cs",
    "commands": "dotnet run --file Exemplo.cs",
    "theme": "#dabfff",
    "modules": [
      [
        "Objetos e comportamento",
        "Iniciante",
        "Pratique a sintaxe com exemplos executáveis.",
        "⌘",
        [
          [
            "Classes, propriedades e construtores",
            "Um construtor prepara a instância. A propriedade Titulo pode ser lida externamente. O private set de Emprestado mantém a alteração sob controle da classe.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "C#",
            "#:property PublishAot=false\n#:property UseAppHost=false\n\nvar primeiro = new Livro(\"Classes na prática\");\nvar segundo = new Livro(\"Coleções no .NET\");\nprimeiro.Emprestar();\n\nConsole.WriteLine($\"{primeiro.Titulo}: {primeiro.Emprestado}\");\nConsole.WriteLine($\"{segundo.Titulo}: {segundo.Emprestado}\");\n\nclass Livro\n{\n    public string Titulo { get; }\n    public bool Emprestado { get; private set; }\n\n    public Livro(string titulo) => Titulo = titulo;\n\n    public void Emprestar() => Emprestado = true;\n}",
            "Implemente Devolver para voltar ao estado disponível.",
            "Adicione public void Devolver() => Emprestado = false; e faça uma nova leitura de Emprestado."
          ],
          [
            "Interfaces, records e composição",
            "Uma interface define operações compartilhadas. Um record é útil para representar dados com igualdade baseada no valor. A biblioteca pode guardar materiais que se descrevem de maneiras diferentes.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "C#",
            "#:property PublishAot=false\n#:property UseAppHost=false\n\nIMaterial[] materiais =\n[\n    new Livro(\"C# na prática\", 80),\n    new Video(\"Introdução ao .NET\", 15)\n];\n\nforeach (IMaterial material in materiais)\n    Console.WriteLine(material.Descrever());\n\ninterface IMaterial\n{\n    string Descrever();\n}\n\nrecord Livro(string Titulo, int Paginas) : IMaterial\n{\n    public string Descrever() => $\"{Titulo} · {Paginas} páginas\";\n}\n\nrecord Video(string Titulo, int Minutos) : IMaterial\n{\n    public string Descrever() => $\"{Titulo} · {Minutos} minutos\";\n}",
            "Adicione um tipo Artigo que mostre título e autoria.",
            "Crie record Artigo(string Titulo, string Autor) : IMaterial e implemente Descrever()."
          ],
          [
            "Modele o catálogo e o empréstimo",
            "O record Livro representa cada estado de um livro. O ID identifica o registro. Uma expressão with cria um novo valor com o estado atualizado, mantendo os outros campos.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "C#",
            "#:property PublishAot=false\n#:property UseAppHost=false\n\nvar original = new Livro(1, \"C# na prática\", false);\nvar emprestado = original with { Emprestado = true };\n\nConsole.WriteLine($\"{original.Id} · {original.Emprestado}\");\nConsole.WriteLine($\"{emprestado.Id} · {emprestado.Emprestado}\");\n\nrecord Livro(int Id, string Titulo, bool Emprestado);",
            "Crie a variável devolvido a partir de emprestado.",
            "Use var devolvido = emprestado with { Emprestado = false };"
          ]
        ]
      ],
      [
        "Coleções e organização",
        "Intermediário",
        "Aplique regras e estruturas adequadas à linguagem.",
        "▤",
        [
          [
            "List, Dictionary e HashSet",
            "List mantém uma sequência redimensionável. Dictionary liga chaves a valores. HashSet elimina duplicatas e permite consultar se um item pertence ao conjunto.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "C#",
            "#:property PublishAot=false\n#:property UseAppHost=false\n\nvar ids = new List<int> { 10, 20, 10 };\nvar unicos = new HashSet<int>(ids);\nvar porId = new Dictionary<int, string>\n{\n    [10] = \"C# na prática\",\n    [20] = \"Introdução ao .NET\"\n};\n\nConsole.WriteLine($\"{ids.Count} registros, {unicos.Count} IDs únicos\");\nConsole.WriteLine(porId.TryGetValue(20, out string? titulo) ? titulo : \"Não encontrado.\");",
            "O que acontece ao usar porId[20] = \"Novo título\"?",
            "O valor da chave 20 é atualizado. O dicionário mantém duas chaves."
          ],
          [
            "Consultas com LINQ",
            "Where filtra itens. OrderBy ordena por uma chave. Select projeta cada item para o valor que será exibido. ToList materializa o resultado da sequência.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "C#",
            "#:property PublishAot=false\n#:property UseAppHost=false\n\nvar livros = new List<Livro>\n{\n    new(3, \"C# e arquivos\", false),\n    new(1, \"C# na prática\", false),\n    new(2, \"LINQ\", true)\n};\n\nvar disponiveis = livros\n    .Where(livro => !livro.Emprestado)\n    .OrderBy(livro => livro.Id)\n    .Select(livro => livro.Titulo)\n    .ToList();\n\nConsole.WriteLine(string.Join(\", \", disponiveis));\n\nrecord Livro(int Id, string Titulo, bool Emprestado);",
            "Como obter somente a quantidade de livros disponíveis?",
            "Use livros.Count(livro => !livro.Emprestado). O resultado é 2."
          ],
          [
            "Padrões e tratamento de nulos",
            "Uma expressão switch pode testar propriedades de um objeto e escolher uma resposta. O tipo Livro? indica que a referência pode ser nula. O padrão null trata esse caso explicitamente.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "C#",
            "#:property PublishAot=false\n#:property UseAppHost=false\n\nConsole.WriteLine(Estado(null));\nConsole.WriteLine(Estado(new Livro(\"C# na prática\", true)));\nConsole.WriteLine(Estado(new Livro(\"Coleções\", false)));\n\nstatic string Estado(Livro? livro) => livro switch\n{\n    null => \"Não encontrado\",\n    { Emprestado: true } => \"Emprestado\",\n    _ => \"Disponível\"\n};\n\nrecord Livro(string Titulo, bool Emprestado);",
            "Acrescente um caso para títulos vazios, antes da regra de empréstimo.",
            "Use { Titulo: \"\" } => \"Título inválido\", para reconhecer a string vazia."
          ]
        ]
      ],
      [
        "Árvore de categorias",
        "Avançado",
        "Resolva o exercício final em código.",
        "◇",
        [
          [
            "Raiz e filhos numa árvore",
            "Uma árvore representa categorias. A função recursiva visita cada categoria antes das suas filhas.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "C#",
            "#:property PublishAot=false\n#:property UseAppHost=false\nVisitar(new Categoria(\"Estudos\", [new Categoria(\"Classes\", [])]));\nstatic void Visitar(Categoria no) {\n    Console.WriteLine(no.Nome);\n    foreach (Categoria filha in no.Filhas) Visitar(filha);\n}\nrecord Categoria(string Nome, Categoria[] Filhas);",
            "Identifique a raiz e um filho.",
            "A primeira linha da saída é a raiz Estudos."
          ],
          [
            "Percorra as categorias",
            "Uma árvore representa categorias. A função recursiva visita cada categoria antes das suas filhas.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "C#",
            "#:property PublishAot=false\n#:property UseAppHost=false\nVisitar(new Categoria(\"Tecnologia\", [new Categoria(\"Classes\", [])]));\nstatic void Visitar(Categoria no) {\n    Console.WriteLine(no.Nome);\n    foreach (Categoria filha in no.Filhas) Visitar(filha);\n}\nrecord Categoria(string Nome, Categoria[] Filhas);",
            "Mude a ordem ou os nomes das categorias.",
            "A visita imprime o nó atual antes da categoria filha."
          ],
          [
            "Projeto: árvore de categorias",
            "Uma árvore representa categorias. A função recursiva visita cada categoria antes das suas filhas.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "C#",
            "#:property PublishAot=false\n#:property UseAppHost=false\nVisitar(new Categoria(\"Biblioteca\", [new Categoria(\"Classes\", [])]));\nstatic void Visitar(Categoria no) {\n    Console.WriteLine(no.Nome);\n    foreach (Categoria filha in no.Filhas) Visitar(filha);\n}\nrecord Categoria(string Nome, Categoria[] Filhas);",
            "Acrescente uma categoria filha à biblioteca.",
            "Use a mesma estrutura da primeira filha e confira a ordem do percurso."
          ]
        ]
      ]
    ]
  },
  "go": {
    "name": "Go",
    "file": "Exemplo.go",
    "commands": "go run Exemplo.go",
    "theme": "#a6e8f4",
    "modules": [
      [
        "Estruturas e operações",
        "Iniciante",
        "Pratique a sintaxe com exemplos executáveis.",
        "⌘",
        [
          [
            "Structs, métodos e ponteiros",
            "Uma struct agrupa campos. Um método recebe um valor de um tipo específico. Um receptor ponteiro permite que o método altere o objeto original.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "Go",
            "package main\n\nimport \"fmt\"\n\ntype Sessao struct {\n\tMateria string\n\tMinutos int\n}\n\nfunc (s Sessao) Rotulo() string {\n\treturn fmt.Sprintf(\"%s: %d min\", s.Materia, s.Minutos)\n}\n\nfunc (s *Sessao) Acrescentar(minutos int) {\n\ts.Minutos += minutos\n}\n\nfunc main() {\n\tleitura := Sessao{Materia: \"Go\", Minutos: 25}\n\tfmt.Println(leitura.Rotulo())\n\tleitura.Acrescentar(5)\n\tfmt.Println(leitura.Rotulo())\n}",
            "O que muda ao retirar o asterisco do receptor de Acrescentar?",
            "O método passa a modificar uma cópia. O valor em leitura permanece com 25 minutos."
          ],
          [
            "Interfaces e composição",
            "Uma interface descreve um conjunto de métodos. Um tipo que fornece esses métodos satisfaz a interface automaticamente. Uma função pode receber qualquer implementação que cumpra esse contrato.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "Go",
            "package main\n\nimport \"fmt\"\n\ntype Material interface {\n\tRotulo() string\n}\n\ntype Livro struct{ Titulo string }\n\nfunc (l Livro) Rotulo() string { return l.Titulo + \" · livro\" }\n\ntype Video struct{ Titulo string }\n\nfunc (v Video) Rotulo() string { return v.Titulo + \" · vídeo\" }\n\nfunc main() {\n\tmateriais := []Material{Livro{\"Go na prática\"}, Video{\"Goroutines\"}}\n\tfor _, material := range materiais {\n\t\tfmt.Println(material.Rotulo())\n\t}\n}",
            "Como acrescentar um exercício sem mudar o laço?",
            "Defina um tipo Exercicio com Rotulo() string. Depois adicione uma instância a materiais."
          ],
          [
            "Pacotes e módulos",
            "Pacotes agrupam arquivos de Go. Um módulo reúne pacotes relacionados e guarda sua configuração em go.mod. Nomes que começam com maiúscula ficam disponíveis para outro pacote.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "Go",
            "package main\n\nimport (\n\t\"fmt\"\n\t\"strings\"\n)\n\nfunc normalizar(nome string) string {\n\treturn strings.TrimSpace(nome)\n}\n\nfunc main() {\n\tfmt.Println(normalizar(\"  Go  \"))\n}",
            "Qual linha de go.mod identifica o módulo?",
            "A linha module contém o nome usado no comando go mod init."
          ]
        ]
      ],
      [
        "Coleções e organização",
        "Intermediário",
        "Aplique regras e estruturas adequadas à linguagem.",
        "▤",
        [
          [
            "Arrays, slices e append",
            "Um array tem comprimento fixo. Um slice descreve uma sequência que pode ser ampliada usando append. Atribua o valor devolvido por append para atualizar o slice.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "Go",
            "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tfixos := [2]int{20, 15}\n\tsessoes := append(fixos[:], 25)\n\tfmt.Println(\"Array:\", fixos)\n\tfmt.Println(\"Slice:\", sessoes)\n\tfmt.Println(\"Primeiras duas:\", sessoes[:2])\n}",
            "Como copiar o slice antes de editar um elemento?",
            "Use append([]int(nil), sessoes...) e altere a cópia. Fatias sozinhas podem compartilhar os mesmos dados."
          ],
          [
            "Mapas e consulta com ok",
            "Um map associa chaves a valores. Ao consultar uma chave, o segundo resultado informa se ela foi encontrada. Se quiser imprimir em ordem, reúna e ordene as chaves antes.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "Go",
            "package main\n\nimport (\n\t\"fmt\"\n\t\"slices\"\n)\n\nfunc main() {\n\ttotais := map[string]int{}\n\ttotais[\"Go\"] += 25\n\ttotais[\"Git\"] += 15\n\ttotais[\"Go\"] += 10\n\tvar materias []string\n\tfor materia := range totais {\n\t\tmaterias = append(materias, materia)\n\t}\n\tslices.Sort(materias)\n\tfor _, materia := range materias {\n\t\tfmt.Printf(\"%s: %d min\\n\", materia, totais[materia])\n\t}\n\tminutos, ok := totais[\"SQL\"]\n\tfmt.Println(minutos, ok)\n}",
            "O que distingue uma chave com valor 0 de uma chave ausente?",
            "As duas podem devolver 0. O booleano ok vale true apenas se a chave existir."
          ],
          [
            "Desenhe o contrato da API",
            "O contrato indica o método, o caminho e os dados da resposta. POST cria uma sessão. GET lê uma sessão, a coleção ou o resumo. Separe os dados enviados do registro completo que inclui ID.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "Go",
            "package main\n\nimport (\n\t\"encoding/json\"\n\t\"fmt\"\n)\n\nfunc main() {\n\tcadastro := map[string]any{\"materia\": \"Go\", \"minutos\": 25}\n\tdados, err := json.Marshal(cadastro)\n\tif err != nil {\n\t\tfmt.Println(err)\n\t\treturn\n\t}\n\tfmt.Println(string(dados))\n}",
            "Qual ID o cliente precisa informar no POST?",
            "Nenhum. A API cria o ID e o devolve no corpo da resposta."
          ]
        ]
      ],
      [
        "Árvore de categorias",
        "Avançado",
        "Resolva o exercício final em código.",
        "◇",
        [
          [
            "Raiz e filhos numa árvore",
            "Uma árvore representa categorias. A função recursiva visita cada categoria antes das suas filhas.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "Go",
            "package main\nimport \"fmt\"\ntype Categoria struct { Nome string; Filhas []Categoria }\nfunc visitar(no Categoria) {\n    fmt.Println(no.Nome)\n    for _, filha := range no.Filhas { visitar(filha) }\n}\nfunc main() {\n    visitar(Categoria{Nome: \"Estudos\", Filhas: []Categoria{{Nome: \"Structs\"}}})\n}",
            "Identifique a raiz e um filho.",
            "A primeira linha da saída é a raiz Estudos."
          ],
          [
            "Percorra as categorias",
            "Uma árvore representa categorias. A função recursiva visita cada categoria antes das suas filhas.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "Go",
            "package main\nimport \"fmt\"\ntype Categoria struct { Nome string; Filhas []Categoria }\nfunc visitar(no Categoria) {\n    fmt.Println(no.Nome)\n    for _, filha := range no.Filhas { visitar(filha) }\n}\nfunc main() {\n    visitar(Categoria{Nome: \"Tecnologia\", Filhas: []Categoria{{Nome: \"Structs\"}}})\n}",
            "Mude a ordem ou os nomes das categorias.",
            "A visita imprime o nó atual antes da categoria filha."
          ],
          [
            "Projeto: árvore de categorias",
            "Uma árvore representa categorias. A função recursiva visita cada categoria antes das suas filhas.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "Go",
            "package main\nimport \"fmt\"\ntype Categoria struct { Nome string; Filhas []Categoria }\nfunc visitar(no Categoria) {\n    fmt.Println(no.Nome)\n    for _, filha := range no.Filhas { visitar(filha) }\n}\nfunc main() {\n    visitar(Categoria{Nome: \"Biblioteca\", Filhas: []Categoria{{Nome: \"Structs\"}}})\n}",
            "Acrescente uma categoria filha à biblioteca.",
            "Use a mesma estrutura da primeira filha e confira a ordem do percurso."
          ]
        ]
      ]
    ]
  },
  "c": {
    "name": "C",
    "file": "exemplo.c",
    "commands": "gcc -std=c17 -Wall -Wextra exemplo.c -o exemplo\n./exemplo",
    "theme": "#ffc490",
    "modules": [
      [
        "Estruturas e operações",
        "Iniciante",
        "Pratique a sintaxe com exemplos executáveis.",
        "⌘",
        [
          [
            "Structs e ponteiros para structs",
            "Uma struct reúne campos. Use ponto para acessar o campo de um objeto e seta para acessar um campo pelo ponteiro. Um typedef pode dar um nome curto ao tipo.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "C",
            "#include <stdio.h>\n\ntypedef struct {\n    char nome[16];\n    int pontos;\n} Jogador;\n\nstatic void registrar(Jogador *jogador, int pontos) {\n    jogador->pontos += pontos;\n}\n\nint main(void) {\n    Jogador lia = {\"Lia\", 20};\n    registrar(&lia, 8);\n    printf(\"%s: %d pontos\\n\", lia.nome, lia.pontos);\n    return 0;\n}",
            "Crie outro Jogador e imprima sua pontuação.",
            "Inicialize com, por exemplo, Jogador rui = {\"Rui\", 19}; e consulte rui.pontos."
          ],
          [
            "Ponteiros e endereços",
            "& obtém o endereço de uma variável. * lê ou altera o objeto apontado por um ponteiro válido. Com isso, uma função consegue atualizar um valor que pertence ao chamador.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "C",
            "#include <stdio.h>\n\nstatic void somar(int *destino, int valor) {\n    *destino += valor;\n}\n\nint main(void) {\n    int pontuacao = 20;\n    somar(&pontuacao, 8);\n    printf(\"Pontos: %d\\n\", pontuacao);\n    return 0;\n}",
            "Quantas vezes somar precisa ser chamada com 8 para chegar a 36?",
            "Duas chamadas partindo de 20."
          ],
          [
            "malloc, falhas e free",
            "malloc reserva memória e pode retornar NULL. Use a memória somente após conferir o retorno. free libera o espaço quando terminar. O exemplo usa uma quantidade fixa para que o cálculo do tamanho seja previsível.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "C",
            "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n    size_t quantidade = 3;\n    int *valores = malloc(quantidade * sizeof *valores);\n    if (valores == NULL) {\n        fputs(\"Falha de alocação\\n\", stderr);\n        return EXIT_FAILURE;\n    }\n    for (size_t i = 0; i < quantidade; i++) {\n        valores[i] = (int)(i + 1) * 10;\n    }\n    printf(\"Último valor: %d\\n\", valores[quantidade - 1]);\n    free(valores);\n    return EXIT_SUCCESS;\n}",
            "O que é preciso mudar para alocar quatro valores nesse exemplo?",
            "Troque quantidade por 4. O laço preenche o novo item e a última posição passa a guardar 40."
          ]
        ]
      ],
      [
        "Coleções e organização",
        "Intermediário",
        "Aplique regras e estruturas adequadas à linguagem.",
        "▤",
        [
          [
            "Arrays e limites",
            "O índice inicial é zero. Um array de três elementos tem índices 0, 1 e 2. Ao receber o array numa função, passe também a quantidade que pode ser lida.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "C",
            "#include <stdio.h>\n\nstatic int somar(const int valores[], size_t quantidade) {\n    int total = 0;\n    for (size_t i = 0; i < quantidade; i++) {\n        total += valores[i];\n    }\n    return total;\n}\n\nint main(void) {\n    int valores[] = {12, 9, 20};\n    size_t quantidade = sizeof valores / sizeof valores[0];\n    printf(\"%zu rodadas, %d pontos\\n\", quantidade, somar(valores, quantidade));\n    return 0;\n}",
            "Por que o sizeof do array fica em main?",
            "No parâmetro da função, valores se comporta como ponteiro. O sizeof ali mede o ponteiro."
          ],
          [
            "Strings terminadas em zero",
            "Uma string C é uma sequência de chars que termina em '\\0'. A função strlen conta os bytes anteriores ao terminador. O array precisa de espaço para o texto e para esse byte final.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "C",
            "#include <stdio.h>\n#include <string.h>\n\nint main(void) {\n    char nome[] = \"Lia\";\n    printf(\"Bytes no array: %zu\\n\", sizeof nome);\n    printf(\"Bytes do texto: %zu\\n\", strlen(nome));\n    printf(\"Primeira letra: %c\\n\", nome[0]);\n    return 0;\n}",
            "Que tamanho o array precisa ter para guardar Bia e o terminador?",
            "Quatro bytes. O literal \"Bia\" já traz o terminador quando inicia um array."
          ],
          [
            "Ordenação com qsort",
            "qsort ordena um array a partir de uma função de comparação. O comparador recebe ponteiros genéricos e retorna negativo, zero ou positivo conforme a posição relativa.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "C",
            "#include <stdio.h>\n#include <stdlib.h>\n\nstatic int decrescente(const void *esquerda, const void *direita) {\n    int a = *(const int *)esquerda;\n    int b = *(const int *)direita;\n    return (b > a) - (b < a);\n}\n\nint main(void) {\n    int valores[] = {19, 28, 17};\n    size_t total = sizeof valores / sizeof valores[0];\n    qsort(valores, total, sizeof valores[0], decrescente);\n    printf(\"%d, %d, %d\\n\", valores[0], valores[1], valores[2]);\n    return 0;\n}",
            "Como ordenar do menor para o maior?",
            "Inverta a comparação e retorne (a > b) - (a < b)."
          ]
        ]
      ],
      [
        "Árvore de categorias",
        "Avançado",
        "Resolva o exercício final em código.",
        "◇",
        [
          [
            "Raiz e filhos numa árvore",
            "Uma árvore representa categorias. A função recursiva visita cada categoria antes das suas filhas.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "C",
            "#include <stdio.h>\ntypedef struct Categoria {\n    const char *nome;\n    const struct Categoria *filha;\n} Categoria;\nstatic void visitar(const Categoria *no) {\n    if (no == NULL) return;\n    puts(no->nome);\n    visitar(no->filha);\n}\nint main(void) {\n    Categoria ponta = {\"Structs\", NULL};\n    Categoria raiz = {\"Estudos\", &ponta};\n    visitar(&raiz);\n    return 0;\n}",
            "Identifique a raiz e um filho.",
            "A primeira linha da saída é a raiz Estudos."
          ],
          [
            "Percorra as categorias",
            "Uma árvore representa categorias. A função recursiva visita cada categoria antes das suas filhas.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "C",
            "#include <stdio.h>\ntypedef struct Categoria {\n    const char *nome;\n    const struct Categoria *filha;\n} Categoria;\nstatic void visitar(const Categoria *no) {\n    if (no == NULL) return;\n    puts(no->nome);\n    visitar(no->filha);\n}\nint main(void) {\n    Categoria ponta = {\"Structs\", NULL};\n    Categoria raiz = {\"Tecnologia\", &ponta};\n    visitar(&raiz);\n    return 0;\n}",
            "Mude a ordem ou os nomes das categorias.",
            "A visita imprime o nó atual antes da categoria filha."
          ],
          [
            "Projeto: árvore de categorias",
            "Uma árvore representa categorias. A função recursiva visita cada categoria antes das suas filhas.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "C",
            "#include <stdio.h>\ntypedef struct Categoria {\n    const char *nome;\n    const struct Categoria *filha;\n} Categoria;\nstatic void visitar(const Categoria *no) {\n    if (no == NULL) return;\n    puts(no->nome);\n    visitar(no->filha);\n}\nint main(void) {\n    Categoria ponta = {\"Structs\", NULL};\n    Categoria raiz = {\"Biblioteca\", &ponta};\n    visitar(&raiz);\n    return 0;\n}",
            "Acrescente uma categoria filha à biblioteca.",
            "Use a mesma estrutura da primeira filha e confira a ordem do percurso."
          ]
        ]
      ]
    ]
  },
  "cpp": {
    "name": "C++",
    "file": "exemplo.cpp",
    "commands": "g++ -std=c++20 -Wall -Wextra exemplo.cpp -o exemplo\n./exemplo",
    "theme": "#b4d5fc",
    "modules": [
      [
        "Objetos e comportamento",
        "Iniciante",
        "Pratique a sintaxe com exemplos executáveis.",
        "⌘",
        [
          [
            "Classes e encapsulamento",
            "A classe reúne dados e ações relacionadas. private impede alterações diretas de fora da classe. Métodos const podem ser usados para consultar estado sem alterá-lo.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "C++",
            "#include <iostream>\n#include <string>\n\nclass Jogador {\npublic:\n    explicit Jogador(const std::string& nome) : nome_(nome) {}\n\n    void registrar(int pontos) {\n        if (pontos >= 0 && pontos <= 1000 - total_) {\n            total_ += pontos;\n        }\n    }\n\n    void exibir() const {\n        std::cout << nome_ << \": \" << total_ << '\\n';\n    }\n\nprivate:\n    std::string nome_;\n    int total_ = 0;\n};\n\nint main() {\n    Jogador lia(\"Lia\");\n    lia.registrar(28);\n    lia.registrar(-5);\n    lia.exibir();\n}",
            "Acrescente um método que devolva apenas o total.",
            "Defina int total() const { return total_; } na parte pública."
          ],
          [
            "Funções, referências e const",
            "Uma referência é outro nome para um objeto existente. Passe por referência quando quiser alterar o objeto. Use const& para compartilhar a leitura de objetos sem copiá-los.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "C++",
            "#include <iostream>\n#include <string>\n\nvoid acrescentar(int& pontos, int extra) {\n    pontos += extra;\n}\n\nvoid exibir(const std::string& nome, int pontos) {\n    std::cout << nome << \": \" << pontos << '\\n';\n}\n\nint main() {\n    int pontos = 20;\n    acrescentar(pontos, 8);\n    exibir(\"Lia\", pontos);\n}",
            "O que muda ao trocar int& por int em acrescentar?",
            "A função altera uma cópia. main continua com 20 pontos."
          ],
          [
            "RAII e unique_ptr",
            "RAII associa a vida de um recurso à de um objeto. std::unique_ptr tem posse exclusiva e destrói o objeto ao sair do escopo. Use objetos locais ou coleções quando a alocação dinâmica não for necessária.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "C++",
            "#include <iostream>\n#include <memory>\n\nstruct Recurso {\n    ~Recurso() {\n        std::cout << \"Recurso encerrado\\n\";\n    }\n};\n\nint main() {\n    {\n        auto recurso = std::make_unique<Recurso>();\n        std::cout << \"Recurso em uso\\n\";\n    }\n    std::cout << \"Fim do programa\\n\";\n}",
            "Em qual ordem as mensagens aparecem se mover recurso para o início de main?",
            "Fim do programa aparece antes do destrutor, porque recurso dura até o fim de main."
          ]
        ]
      ],
      [
        "Coleções e organização",
        "Intermediário",
        "Aplique regras e estruturas adequadas à linguagem.",
        "▤",
        [
          [
            "Vectors e laço por intervalo",
            "std::vector guarda elementos em sequência e administra a capacidade. push_back adiciona ao final. Um laço por intervalo percorre os valores sem calcular os índices.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "C++",
            "#include <iostream>\n#include <vector>\n\nint main() {\n    std::vector<int> pontos{12, 9};\n    pontos.push_back(20);\n    int total = 0;\n    for (int valor : pontos) {\n        total += valor;\n    }\n    std::cout << pontos.size() << \" rodadas, \" << total << \" pontos\\n\";\n}",
            "Como ver a última pontuação em um vetor que já tem itens?",
            "Use pontos.back(). Em código que pode receber vetor vazio, confira empty() antes."
          ],
          [
            "Mapas e pares estruturados",
            "std::map associa chaves a valores e as percorre em ordem de chave. Uma declaração com [chave, valor] desestrutura cada par em nomes separados.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "C++",
            "#include <iostream>\n#include <map>\n#include <string>\n\nint main() {\n    std::map<std::string, int> pontos;\n    pontos[\"Rui\"] = 19;\n    pontos[\"Lia\"] = 20;\n    pontos[\"Lia\"] += 8;\n\n    for (const auto& [nome, total] : pontos) {\n        std::cout << nome << \": \" << total << '\\n';\n    }\n}",
            "Como consultar se a chave Bia existe sem inserir novo item?",
            "Use pontos.contains(\"Bia\"). O operador [] pode criar a entrada quando ela não existe."
          ],
          [
            "Lambdas e std::ranges::sort",
            "Uma lambda descreve uma operação que pode ser passada para outro código. std::ranges::sort recebe o intervalo e uma regra booleana que indica quando um elemento deve vir antes de outro.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "C++",
            "#include <algorithm>\n#include <iostream>\n#include <string>\n#include <vector>\n\nstruct Jogador {\n    std::string nome;\n    int pontos;\n};\n\nint main() {\n    std::vector<Jogador> jogadores{{\"Lia\", 28}, {\"Rui\", 19}, {\"Bia\", 28}};\n    std::ranges::sort(jogadores, [](const Jogador& a, const Jogador& b) {\n        if (a.pontos != b.pontos) {\n            return a.pontos > b.pontos;\n        }\n        return a.nome < b.nome;\n    });\n    for (const auto& jogador : jogadores) {\n        std::cout << jogador.nome << \": \" << jogador.pontos << '\\n';\n    }\n}",
            "Como usar pontos crescentes, mantendo a ordem alfabética nos empates?",
            "Troque a.pontos > b.pontos por a.pontos < b.pontos. Preserve a comparação dos nomes."
          ]
        ]
      ],
      [
        "Árvore de categorias",
        "Avançado",
        "Resolva o exercício final em código.",
        "◇",
        [
          [
            "Raiz e filhos numa árvore",
            "Uma árvore representa categorias. A função recursiva visita cada categoria antes das suas filhas.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "C++",
            "#include <iostream>\n#include <string>\n#include <vector>\nstruct Categoria { std::string nome; std::vector<Categoria> filhas; };\nvoid visitar(const Categoria& no) {\n    std::cout << no.nome << '\\n';\n    for (const auto& filha : no.filhas) visitar(filha);\n}\nint main() {\n    visitar({\"Estudos\", {{\"Classes\", {}}}});\n}",
            "Identifique a raiz e um filho.",
            "A primeira linha da saída é a raiz Estudos."
          ],
          [
            "Percorra as categorias",
            "Uma árvore representa categorias. A função recursiva visita cada categoria antes das suas filhas.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "C++",
            "#include <iostream>\n#include <string>\n#include <vector>\nstruct Categoria { std::string nome; std::vector<Categoria> filhas; };\nvoid visitar(const Categoria& no) {\n    std::cout << no.nome << '\\n';\n    for (const auto& filha : no.filhas) visitar(filha);\n}\nint main() {\n    visitar({\"Tecnologia\", {{\"Classes\", {}}}});\n}",
            "Mude a ordem ou os nomes das categorias.",
            "A visita imprime o nó atual antes da categoria filha."
          ],
          [
            "Projeto: árvore de categorias",
            "Uma árvore representa categorias. A função recursiva visita cada categoria antes das suas filhas.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "C++",
            "#include <iostream>\n#include <string>\n#include <vector>\nstruct Categoria { std::string nome; std::vector<Categoria> filhas; };\nvoid visitar(const Categoria& no) {\n    std::cout << no.nome << '\\n';\n    for (const auto& filha : no.filhas) visitar(filha);\n}\nint main() {\n    visitar({\"Biblioteca\", {{\"Classes\", {}}}});\n}",
            "Acrescente uma categoria filha à biblioteca.",
            "Use a mesma estrutura da primeira filha e confira a ordem do percurso."
          ]
        ]
      ]
    ]
  },
  "kotlin": {
    "name": "Kotlin",
    "file": "Main.kt",
    "commands": "kotlinc Main.kt -include-runtime -d exemplo.jar\njava -jar exemplo.jar",
    "theme": "#d7f2aa",
    "modules": [
      [
        "Objetos e comportamento",
        "Iniciante",
        "Pratique a sintaxe com exemplos executáveis.",
        "⌘",
        [
          [
            "Data classes e propriedades",
            "Uma data class representa dados e gera operações úteis como igualdade por valor e copy.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "Kotlin",
            "data class Sessao(val materia: String, val minutos: Int)\n\nfun main() {\n    val original = Sessao(\"SQL\", 20)\n    val revisada = original.copy(minutos = 25)\n    println(original)\n    println(revisada)\n}",
            "Mude também a matéria na cópia.",
            "Passe materia e minutos como argumentos nomeados."
          ],
          [
            "Funções e argumentos",
            "Uma função recebe valores de tipos definidos e pode retornar um resultado.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "Kotlin",
            "fun cabe(minutos: Int, limite: Int = 60): Boolean =\n    minutos in 1..limite\n\nfun main() {\n    println(cabe(45))\n    println(cabe(45, limite = 30))\n}",
            "Teste o limite mínimo.",
            "Com limite igual a 60, 1 passa e 0 falha."
          ],
          [
            "Encapsulamento",
            "O estado muda por uma operação da classe. Limite quem pode gravar o valor.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "Kotlin",
            "class Progresso {\n    var minutos = 0\n        private set\n    fun adicionar(valor: Int) { if (valor > 0) minutos += valor }\n}\nfun main() { val p = Progresso(); p.adicionar(25); println(p.minutos) }",
            "Tente adicionar -5 pontos.",
            "A verificação descarta valores negativos."
          ]
        ]
      ],
      [
        "Coleções e organização",
        "Intermediário",
        "Aplique regras e estruturas adequadas à linguagem.",
        "▤",
        [
          [
            "Listas, mapas e agregação",
            "filter seleciona registros. sumOf soma uma propriedade. groupBy cria grupos com uma chave.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "Kotlin",
            "data class Sessao(val materia: String, val minutos: Int)\n\nfun main() {\n    val sessoes = listOf(Sessao(\"Kotlin\", 30), Sessao(\"Git\", 15), Sessao(\"Kotlin\", 10))\n    println(sessoes.sumOf { it.minutos })\n    println(sessoes.groupBy { it.materia }.mapValues { (_, grupo) ->\n        grupo.sumOf { it.minutos }\n    })\n}",
            "Liste apenas sessões com duração de 20 minutos ou mais.",
            "Use sessoes.filter { it.minutos >= 20 }."
          ],
          [
            "Null safety e conversão",
            "Int? pode guardar um número ou null. toIntOrNull evita uma exceção na conversão. Use ?. para executar a próxima operação somente quando houver valor.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "Kotlin",
            "fun validar(texto: String): Int? =\n    texto.trim().toIntOrNull()?.takeIf { it in 1..600 }\n\nfun main() {\n    for (texto in listOf(\"25\", \"vinte\", \"800\")) println(validar(texto))\n}",
            "Como exibir uma mensagem quando validar retorna null?",
            "Use validar(texto)?.toString() ?: \"Duração inválida\"."
          ],
          [
            "Contrato e polimorfismo",
            "Tipos diferentes oferecem o mesmo método. A mesma chamada funciona com cada implementação.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "Kotlin",
            "interface Material { fun resumo(): String }\nclass Livro : Material { override fun resumo() = \"Guia de Kotlin\" }\nclass Video : Material { override fun resumo() = \"Vídeo de fundamentos\" }\nfun main() { listOf<Material>(Livro(), Video()).forEach { println(it.resumo()) } }",
            "Acrescente um terceiro material.",
            "Implemente outro tipo com o método resumo."
          ]
        ]
      ],
      [
        "Árvore de categorias",
        "Avançado",
        "Resolva o exercício final em código.",
        "◇",
        [
          [
            "Raiz e filhos numa árvore",
            "Uma árvore representa categorias. A função recursiva visita cada categoria antes das suas filhas.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "Kotlin",
            "data class Categoria(val nome: String, val filhas: List<Categoria> = emptyList())\nfun visitar(no: Categoria) {\n    println(no.nome)\n    no.filhas.forEach(::visitar)\n}\nfun main() {\n    visitar(Categoria(\"Estudos\", listOf(Categoria(\"Classes\"))))\n}",
            "Identifique a raiz e um filho.",
            "A primeira linha da saída é a raiz Estudos."
          ],
          [
            "Percorra as categorias",
            "Uma árvore representa categorias. A função recursiva visita cada categoria antes das suas filhas.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "Kotlin",
            "data class Categoria(val nome: String, val filhas: List<Categoria> = emptyList())\nfun visitar(no: Categoria) {\n    println(no.nome)\n    no.filhas.forEach(::visitar)\n}\nfun main() {\n    visitar(Categoria(\"Tecnologia\", listOf(Categoria(\"Classes\"))))\n}",
            "Mude a ordem ou os nomes das categorias.",
            "A visita imprime o nó atual antes da categoria filha."
          ],
          [
            "Projeto: árvore de categorias",
            "Uma árvore representa categorias. A função recursiva visita cada categoria antes das suas filhas.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "Kotlin",
            "data class Categoria(val nome: String, val filhas: List<Categoria> = emptyList())\nfun visitar(no: Categoria) {\n    println(no.nome)\n    no.filhas.forEach(::visitar)\n}\nfun main() {\n    visitar(Categoria(\"Biblioteca\", listOf(Categoria(\"Classes\"))))\n}",
            "Acrescente uma categoria filha à biblioteca.",
            "Use a mesma estrutura da primeira filha e confira a ordem do percurso."
          ]
        ]
      ]
    ]
  },
  "swift": {
    "name": "Swift",
    "file": "exemplo.swift",
    "commands": "swift exemplo.swift",
    "theme": "#ffcab0",
    "modules": [
      [
        "Objetos e comportamento",
        "Iniciante",
        "Pratique a sintaxe com exemplos executáveis.",
        "⌘",
        [
          [
            "Structs e tipos de valor",
            "Uma struct agrupa propriedades. Valores de struct podem ser copiados e alterados separadamente quando seus campos permitem alteração.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "Swift",
            "struct Sessao {\n    let materia: String\n    var minutos: Int\n}\n\nlet original = Sessao(materia: \"SQL\", minutos: 20)\nvar copia = original\ncopia.minutos = 25\nprint(original.minutos, copia.minutos)",
            "Como manter a duração fixa após a criação?",
            "Declare minutos com let na struct."
          ],
          [
            "Funções e argumentos nomeados",
            "Uma função declara argumentos e retorno. Rótulos mostram o papel dos valores no local da chamada.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "Swift",
            "func cabe(_ minutos: Int, limite: Int = 60) -> Bool {\n    (1...limite).contains(minutos)\n}\n\nprint(cabe(45))\nprint(cabe(45, limite: 30))",
            "Que ajuste evita um intervalo inválido com limite zero?",
            "Teste limite > 0 antes de avaliar (1...limite)."
          ],
          [
            "Encapsulamento",
            "O estado muda por uma operação da classe. Limite quem pode gravar o valor.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "Swift",
            "final class Progresso {\n    private(set) var minutos = 0\n    func adicionar(_ valor: Int) { if valor > 0 { minutos += valor } }\n}\nlet p = Progresso()\np.adicionar(25)\nprint(p.minutos)",
            "Tente adicionar -5 pontos.",
            "A verificação descarta valores negativos."
          ]
        ]
      ],
      [
        "Coleções e organização",
        "Intermediário",
        "Aplique regras e estruturas adequadas à linguagem.",
        "▤",
        [
          [
            "Arrays, dicionários e reduce",
            "Arrays guardam valores em sequência. Dicionários associam chaves e valores. reduce acumula uma sequência em um resultado.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "Swift",
            "let minutos = [20, 35, 15]\nlet total = minutos.reduce(0, +)\nlet porMateria = [\"Swift\": 35, \"SQL\": 20]\nprint(total)\nprint(porMateria[\"Swift\", default: 0])",
            "Some também uma sessão de 10 minutos.",
            "Acrescente 10 ao array. O total passa a 80."
          ],
          [
            "Optionals e guard",
            "Int? representa um número ou nil. guard permite encerrar cedo quando a entrada não satisfaz a condição.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "Swift",
            "func validar(_ texto: String) -> Int? {\n    guard let minutos = Int(texto), (1...600).contains(minutos) else { return nil }\n    return minutos\n}\n\nprint(validar(\"25\") ?? 0)\nprint(validar(\"vinte\") ?? 0)",
            "Como mostrar uma mensagem específica quando a conversão falhar?",
            "Use if let para separar o valor válido do caso nil."
          ],
          [
            "Contrato e polimorfismo",
            "Tipos diferentes oferecem o mesmo método. A mesma chamada funciona com cada implementação.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "Swift",
            "protocol Material { func resumo() -> String }\nstruct Livro: Material { func resumo() -> String { \"Guia de Swift\" } }\nstruct Video: Material { func resumo() -> String { \"Vídeo de fundamentos\" } }\nfor item in [Livro() as any Material, Video() as any Material] { print(item.resumo()) }",
            "Acrescente um terceiro material.",
            "Implemente outro tipo com o método resumo."
          ]
        ]
      ],
      [
        "Árvore de categorias",
        "Avançado",
        "Resolva o exercício final em código.",
        "◇",
        [
          [
            "Raiz e filhos numa árvore",
            "Uma árvore representa categorias. A função recursiva visita cada categoria antes das suas filhas.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "Swift",
            "struct Categoria {\n    let nome: String\n    var filhas: [Categoria] = []\n}\nfunc visitar(_ no: Categoria) {\n    print(no.nome)\n    for filha in no.filhas { visitar(filha) }\n}\nvisitar(Categoria(nome: \"Estudos\", filhas: [Categoria(nome: \"Structs\")]))",
            "Identifique a raiz e um filho.",
            "A primeira linha da saída é a raiz Estudos."
          ],
          [
            "Percorra as categorias",
            "Uma árvore representa categorias. A função recursiva visita cada categoria antes das suas filhas.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "Swift",
            "struct Categoria {\n    let nome: String\n    var filhas: [Categoria] = []\n}\nfunc visitar(_ no: Categoria) {\n    print(no.nome)\n    for filha in no.filhas { visitar(filha) }\n}\nvisitar(Categoria(nome: \"Tecnologia\", filhas: [Categoria(nome: \"Structs\")]))",
            "Mude a ordem ou os nomes das categorias.",
            "A visita imprime o nó atual antes da categoria filha."
          ],
          [
            "Projeto: árvore de categorias",
            "Uma árvore representa categorias. A função recursiva visita cada categoria antes das suas filhas.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "Swift",
            "struct Categoria {\n    let nome: String\n    var filhas: [Categoria] = []\n}\nfunc visitar(_ no: Categoria) {\n    print(no.nome)\n    for filha in no.filhas { visitar(filha) }\n}\nvisitar(Categoria(nome: \"Biblioteca\", filhas: [Categoria(nome: \"Structs\")]))",
            "Acrescente uma categoria filha à biblioteca.",
            "Use a mesma estrutura da primeira filha e confira a ordem do percurso."
          ]
        ]
      ]
    ]
  },
  "dart": {
    "name": "Dart",
    "file": "exemplo.dart",
    "commands": "dart run exemplo.dart",
    "theme": "#b7edf7",
    "modules": [
      [
        "Objetos e comportamento",
        "Iniciante",
        "Pratique a sintaxe com exemplos executáveis.",
        "⌘",
        [
          [
            "Encapsulamento",
            "O estado muda por uma operação da classe. Limite quem pode gravar o valor.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "Dart",
            "class Progresso {\n  int _minutos = 0;\n  int get minutos => _minutos;\n  void adicionar(int valor) { if (valor > 0) _minutos += valor; }\n}\nvoid main() {\n  final p = Progresso()..adicionar(25);\n  print(p.minutos);\n}",
            "Tente adicionar -5 pontos.",
            "A verificação descarta valores negativos."
          ],
          [
            "Contrato e polimorfismo",
            "Tipos diferentes oferecem o mesmo método. A mesma chamada funciona com cada implementação.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "Dart",
            "abstract class Material { String resumo(); }\nclass Livro implements Material { String resumo() => 'Guia de Dart'; }\nclass Video implements Material { String resumo() => 'Vídeo de fundamentos'; }\nvoid main() {\n  for (final item in <Material>[Livro(), Video()]) { print(item.resumo()); }\n}",
            "Acrescente um terceiro material.",
            "Implemente outro tipo com o método resumo."
          ],
          [
            "Funções reutilizáveis",
            "Uma função recebe argumentos e devolve uma resposta.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "Dart",
            "int total(List<int> duracoes) => duracoes.fold(0, (a, b) => a + b);\nvoid main() => print(total([20, 35]));",
            "Chame total com uma lista diferente.",
            "Passe [10, 15, 5] e confira 30."
          ]
        ]
      ],
      [
        "Coleções e organização",
        "Intermediário",
        "Aplique regras e estruturas adequadas à linguagem.",
        "▤",
        [
          [
            "Listas, records e fold",
            "Um record agrupa valores. Uma lista pode guardar vários records. fold acumula o total a partir de um valor inicial.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "Dart",
            "void main() {\n  final sessoes = [(materia: 'Dart', minutos: 25), (materia: 'SQL', minutos: 20)];\n  final total = sessoes.fold(0, (soma, sessao) => soma + sessao.minutos);\n  print(total);\n}",
            "Mostre somente as sessões de Dart.",
            "Use sessoes.where((s) => s.materia == 'Dart')."
          ],
          [
            "Mapas por chave",
            "Um mapa recupera valores por uma chave.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "Dart",
            "void main() {\n  final porMateria = {'Dart': 25, 'SQL': 15};\n  porMateria['Dart'] = porMateria['Dart']! + 10;\n  print(porMateria);\n}",
            "Adicione uma nova matéria.",
            "Use outra chave e confira o mapa final."
          ],
          [
            "Nulos, funções e entrada numérica",
            "int? aceita um inteiro ou null. int.tryParse converte textos válidos e devolve null quando não consegue.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "Dart",
            "int? validar(String texto) {\n  final minutos = int.tryParse(texto.trim());\n  return minutos != null && minutos >= 1 && minutos <= 600 ? minutos : null;\n}\n\nvoid main() {\n  print(validar('25'));\n  print(validar('vinte') ?? 'Inválido');\n}",
            "Como relatar quais valores estão fora da faixa?",
            "Retorne uma mensagem de erro junto com a validação, ou trate os casos separadamente no formulário."
          ]
        ]
      ],
      [
        "Árvore de categorias",
        "Avançado",
        "Resolva o exercício final em código.",
        "◇",
        [
          [
            "Raiz e filhos numa árvore",
            "Uma árvore representa categorias. A função recursiva visita cada categoria antes das suas filhas.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "Dart",
            "class Categoria {\n  final String nome;\n  final List<Categoria> filhas;\n  Categoria(this.nome, [this.filhas = const []]);\n}\nvoid visitar(Categoria no) {\n  print(no.nome);\n  for (final filha in no.filhas) { visitar(filha); }\n}\nvoid main() {\n  visitar(Categoria('Estudos', [Categoria('Classes')]));\n}",
            "Identifique a raiz e um filho.",
            "A primeira linha da saída é a raiz Estudos."
          ],
          [
            "Percorra as categorias",
            "Uma árvore representa categorias. A função recursiva visita cada categoria antes das suas filhas.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "Dart",
            "class Categoria {\n  final String nome;\n  final List<Categoria> filhas;\n  Categoria(this.nome, [this.filhas = const []]);\n}\nvoid visitar(Categoria no) {\n  print(no.nome);\n  for (final filha in no.filhas) { visitar(filha); }\n}\nvoid main() {\n  visitar(Categoria('Tecnologia', [Categoria('Classes')]));\n}",
            "Mude a ordem ou os nomes das categorias.",
            "A visita imprime o nó atual antes da categoria filha."
          ],
          [
            "Projeto: árvore de categorias",
            "Uma árvore representa categorias. A função recursiva visita cada categoria antes das suas filhas.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "Dart",
            "class Categoria {\n  final String nome;\n  final List<Categoria> filhas;\n  Categoria(this.nome, [this.filhas = const []]);\n}\nvoid visitar(Categoria no) {\n  print(no.nome);\n  for (final filha in no.filhas) { visitar(filha); }\n}\nvoid main() {\n  visitar(Categoria('Biblioteca', [Categoria('Classes')]));\n}",
            "Acrescente uma categoria filha à biblioteca.",
            "Use a mesma estrutura da primeira filha e confira a ordem do percurso."
          ]
        ]
      ]
    ]
  }
};
