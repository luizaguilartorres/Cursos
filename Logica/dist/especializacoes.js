const specializations = {
  "typescript": {
    "name": "TypeScript",
    "file": "exemplo.ts",
    "commands": "npx tsc --strict --target ES2022 --outDir compilado exemplo.ts\nnode compilado/exemplo.js",
    "theme": "#a9ceff",
    "modules": [
      [
        "Fundamentos",
        "Iniciante",
        "Pratique a sintaxe com exemplos executáveis.",
        "⌘",
        [
          [
            "Anotações e inferência",
            "TypeScript consegue inferir tipos de valores iniciais. Uma anotação explicita a regra do código.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "TypeScript",
            "const materia: string = 'TypeScript';\nconst minutos = 25;\nconsole.log(materia + ': ' + minutos);",
            "Troque o valor de materia por um número e compile.",
            "O compilador recusa um número onde foi declarado string."
          ],
          [
            "Uniões e narrowing",
            "Uma união aceita mais de um tipo. Uma condição com typeof reduz as possibilidades dentro do bloco.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "TypeScript",
            "function rotulo(valor: string | number): string {\n  return typeof valor === 'number' ? String(valor) + ' min' : valor.trim();\n}\nconsole.log(rotulo(25));",
            "Chame rotulo com um texto cheio de espaços.",
            "O ramo de string usa trim."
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
        "Controle e coleções",
        "Intermediário",
        "Aplique regras e estruturas adequadas à linguagem.",
        "▤",
        [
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
          ]
        ]
      ],
      [
        "Testes e projeto",
        "Avançado",
        "Resolva o exercício final em código.",
        "◇",
        [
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
          ],
          [
            "Projeto em TypeScript",
            "O painel tipado aceita somente tarefas com os estados definidos. A saída continua compatível com a versão JavaScript.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "TypeScript",
            "type Estado = \"pendente\" | \"concluida\";\ntype Tarefa = { titulo: string; estado: Estado };\ntype Resumo = { total: number; pendentes: number };\n\nfunction resumir(tarefas: readonly Tarefa[]): Resumo {\n  return {\n    total: tarefas.length,\n    pendentes: tarefas.filter(tarefa => tarefa.estado === \"pendente\").length,\n  };\n}\n\nconst tarefas: Tarefa[] = [\n  { titulo: \"Estudar funções\", estado: \"concluida\" },\n  { titulo: \"Praticar testes\", estado: \"pendente\" },\n];\nconsole.log(JSON.stringify(resumir(tarefas)));",
            "Troque um estado por arquivada e compile.",
            "O compilador recusa um valor que não pertence à união Estado."
          ],
          [
            "Projeto: total e meta de estudo",
            "Some as durações de uma lista e compare o total com uma meta de 60 minutos.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "TypeScript",
            "const soma = [20, 35, 15].reduce((total, minutos) => total + minutos, 0);\nconsole.log({ soma, atingiuMeta: soma >= 60 });",
            "Adicione uma sessão de 10 minutos e refaça o total.",
            "Altere a lista de entrada. A soma deve passar de 70 para 80."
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
        "Fundamentos",
        "Iniciante",
        "Pratique a sintaxe com exemplos executáveis.",
        "⌘",
        [
          [
            "Tipos, variáveis e operações",
            "Java diferencia tipos como int, double e boolean. String representa texto. Dividir dois inteiros produz um inteiro, enquanto usar um double preserva a parte fracionária.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "Java",
            "public class Main {\n    public static void main(String[] args) {\n        int minutos = 95;\n        int sessao = 30;\n        double proporcao = (double) minutos / sessao;\n        boolean metaAtingida = minutos >= 90;\n\n        System.out.println(minutos / sessao);\n        System.out.printf(java.util.Locale.ROOT, \"%.2f%n\", proporcao);\n        System.out.println(metaAtingida);\n    }\n}",
            "Calcule quantos minutos sobram depois das sessões completas.",
            "Use minutos % sessao. Para 95 e 30, sobram 5."
          ],
          [
            "Decisões com if e switch",
            "if executa um bloco conforme uma condição. switch escolhe um caso com base em um valor. Com a sintaxe de seta, o caso selecionado executa sem cair no próximo.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "Java",
            "public class Main {\n    public static void main(String[] args) {\n        int minutos = 35;\n        if (minutos >= 60) {\n            System.out.println(\"Meta atingida\");\n        } else if (minutos > 0) {\n            System.out.println(\"Em andamento\");\n        } else {\n            System.out.println(\"Ainda não começou\");\n        }\n\n        int opcao = 2;\n        String acao = switch (opcao) {\n            case 1 -> \"Listar\";\n            case 2 -> \"Adicionar\";\n            default -> \"Sair\";\n        };\n        System.out.println(acao);\n    }\n}",
            "Inclua a opção 3 para concluir uma tarefa.",
            "Adicione case 3 -> \"Concluir\"; antes do default e execute com opcao = 3."
          ],
          [
            "Laços, arrays e acumuladores",
            "Um array tem tamanho fixo e índices a partir de zero. for pode percorrer por índice ou item. Um acumulador mantém um resultado parcial que muda durante a repetição.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "Java",
            "public class Main {\n    public static void main(String[] args) {\n        int[] sessoes = {20, 35, 15};\n        int total = 0;\n        for (int i = 0; i < sessoes.length; i++) {\n            total += sessoes[i];\n            System.out.printf(\"Sessão %d: %d%n\", i + 1, sessoes[i]);\n        }\n        System.out.println(\"Total: \" + total);\n    }\n}",
            "Reescreva a soma com for (int minuto : sessoes).",
            "Neste laço, o valor minuto já é o item. Use total += minuto dentro dele."
          ]
        ]
      ],
      [
        "Controle e coleções",
        "Intermediário",
        "Aplique regras e estruturas adequadas à linguagem.",
        "▤",
        [
          [
            "Métodos e Strings",
            "Métodos recebem parâmetros e podem retornar resultados. String é imutável. strip devolve uma versão sem espaços nas extremidades. equals compara o conteúdo de duas strings.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "Java",
            "public class Main {\n    static String limparTitulo(String titulo) {\n        return titulo.strip();\n    }\n\n    public static void main(String[] args) {\n        String titulo = \"  Revisar Java  \";\n        String limpo = limparTitulo(titulo);\n        System.out.println(limpo);\n        System.out.println(limpo.equalsIgnoreCase(\"revisar java\"));\n    }\n}",
            "Adicione uma regra para substituir um título vazio por Sem título.",
            "No método, guarde titulo.strip() e teste isEmpty() antes de devolver a string."
          ],
          [
            "Exceções e validação",
            "Erros de entrada podem ser tratados perto do ponto em que ocorrem. catch com NumberFormatException lida com conversões inválidas. Uma regra de domínio também pode recusar valores fora do intervalo.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "Java",
            "import java.util.List;\n\npublic class Main {\n    public static void main(String[] args) {\n        for (String texto : List.of(\"25\", \"trinta\", \"-5\")) {\n            try {\n                int minutos = Integer.parseInt(texto);\n                if (minutos < 1 || minutos > 180) {\n                    throw new IllegalArgumentException(\"Use de 1 a 180 minutos.\");\n                }\n                System.out.println(minutos + \" minutos\");\n            } catch (NumberFormatException e) {\n                System.out.println(\"Digite um inteiro.\");\n            } catch (IllegalArgumentException e) {\n                System.out.println(e.getMessage());\n            }\n        }\n    }\n}",
            "Por que NumberFormatException vem antes de IllegalArgumentException?",
            "NumberFormatException é uma especialização de IllegalArgumentException. Tratar a mais específica primeiro permite dar a mensagem adequada."
          ],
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
          ]
        ]
      ],
      [
        "Testes e projeto",
        "Avançado",
        "Resolva o exercício final em código.",
        "◇",
        [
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
            "Teste regras e casos de limite",
            "Uma verificação compara um valor observado com um esperado. Teste abaixo, acima e exatamente no limite. Uma falha deve apontar qual regra foi quebrada.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "Java",
            "public class Main {\n    static boolean atingiuMeta(int realizado, int meta) {\n        return meta > 0 && realizado >= meta;\n    }\n\n    static void verificar(boolean condicao, String caso) {\n        if (!condicao) throw new AssertionError(caso);\n        System.out.println(\"OK · \" + caso);\n    }\n\n    public static void main(String[] args) {\n        verificar(!atingiuMeta(59, 60), \"Abaixo da meta\");\n        verificar(atingiuMeta(60, 60), \"Limite exato\");\n        verificar(atingiuMeta(61, 60), \"Acima da meta\");\n    }\n}",
            "Adicione um teste para uma meta inválida de 0.",
            "Verifique !atingiuMeta(10, 0), com uma mensagem que identifique esse cenário."
          ],
          [
            "Projeto: total e meta de estudo",
            "Some as durações de uma lista e compare o total com uma meta de 60 minutos.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "Java",
            "public class Main {\n    public static void main(String[] args) {\n        int total = 0;\n        for (int minutos : new int[]{20, 35, 15}) total += minutos;\n        System.out.println(total);\n        System.out.println(total >= 60);\n    }\n}",
            "Adicione uma sessão de 10 minutos e refaça o total.",
            "Altere a lista de entrada. A soma deve passar de 70 para 80."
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
        "Fundamentos",
        "Iniciante",
        "Pratique a sintaxe com exemplos executáveis.",
        "⌘",
        [
          [
            "Variáveis, tipos e textos",
            "C# verifica tipos na compilação. int guarda inteiros, decimal é útil para cálculos decimais como valores em dinheiro, string guarda texto e bool guarda verdadeiro ou falso. O prefixo $ permite inserir expressões em um texto.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "C#",
            "#:property PublishAot=false\n#:property UseAppHost=false\n\nstring item = \"Caderno\";\nint quantidade = 3;\ndecimal preco = 12.50m;\nbool temDesconto = quantidade >= 3;\ndecimal subtotal = quantidade * preco;\n\nConsole.WriteLine($\"{item}: {quantidade}\");\nConsole.WriteLine(subtotal.ToString(\"F2\", System.Globalization.CultureInfo.InvariantCulture));\nConsole.WriteLine(temDesconto);",
            "Calcule um desconto de 10% sobre o subtotal quando temDesconto for verdadeiro.",
            "Use subtotal * 0.90m na condição de desconto. Formate o resultado com F2 para mostrar duas casas."
          ],
          [
            "Condições e switch",
            "if avalia uma condição. else cobre o outro caminho. Uma expressão switch escolhe um resultado conforme um valor. O padrão _ cobre o restante dos casos.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "C#",
            "#:property PublishAot=false\n#:property UseAppHost=false\n\nbool emprestado = false;\nif (emprestado)\n    Console.WriteLine(\"Livro emprestado\");\nelse\n    Console.WriteLine(\"Livro disponível\");\n\nint opcao = 2;\nstring comando = opcao switch\n{\n    1 => \"Listar\",\n    2 => \"Emprestar\",\n    _ => \"Sair\"\n};\nConsole.WriteLine(comando);",
            "Inclua a opção 3 para devolver um livro.",
            "Adicione 3 => \"Devolver\", antes do padrão _ e execute com opcao = 3."
          ],
          [
            "Arrays, for e foreach",
            "Um array tem tamanho fixo e índices que começam em zero. foreach percorre os elementos. Use for quando precisar do índice e da condição de parada.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "C#",
            "#:property PublishAot=false\n#:property UseAppHost=false\n\nint[] paginas = [25, 15, 30];\nint total = 0;\nforeach (int quantidade in paginas)\n    total += quantidade;\n\nfor (int i = 0; i < paginas.Length; i++)\n    Console.WriteLine($\"Dia {i + 1}: {paginas[i]} páginas\");\n\nConsole.WriteLine($\"Total: {total}\");",
            "Mostre somente os dias com pelo menos 20 páginas.",
            "Use if (paginas[i] >= 20) antes do Console.WriteLine dentro do for."
          ]
        ]
      ],
      [
        "Controle e coleções",
        "Intermediário",
        "Aplique regras e estruturas adequadas à linguagem.",
        "▤",
        [
          [
            "Métodos, parâmetros e retorno",
            "Um método reúne uma operação que pode ser chamada várias vezes. Declare o tipo de retorno e use return para entregar o resultado. Um argumento nomeado pode tornar a chamada mais clara.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "C#",
            "#:property PublishAot=false\n#:property UseAppHost=false\n\nConsole.WriteLine(PodeRenovar(1));\nConsole.WriteLine(PodeRenovar(2));\nConsole.WriteLine(PodeRenovar(2, limite: 3));\n\nstatic bool PodeRenovar(int feitas, int limite = 2)\n{\n    return feitas >= 0 && feitas < limite;\n}",
            "Acrescente uma chamada em que feitas é -1. Qual é o resultado?",
            "O retorno é False porque a condição feitas >= 0 falha."
          ],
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
          ]
        ]
      ],
      [
        "Testes e projeto",
        "Avançado",
        "Resolva o exercício final em código.",
        "◇",
        [
          [
            "Exceções e validação",
            "Use exceções para sinalizar falhas que impedem uma operação. catch trata uma exceção específica. Escolha casos válidos e inválidos para verificar a regra.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "C#",
            "#:property PublishAot=false\n#:property UseAppHost=false\n\nforeach (string entrada in new[] { \"  C# na prática  \", \" \" })\n{\n    try\n    {\n        Console.WriteLine(ValidarTitulo(entrada));\n    }\n    catch (ArgumentException erro)\n    {\n        Console.WriteLine(erro.Message);\n    }\n}\n\nstatic string ValidarTitulo(string titulo)\n{\n    titulo = titulo.Trim();\n    if (titulo.Length == 0)\n        throw new ArgumentException(\"Título obrigatório.\");\n    return titulo;\n}",
            "Limite o título a 100 caracteres depois de retirar os espaços externos.",
            "Acrescente um if (titulo.Length > 100) com uma mensagem específica."
          ],
          [
            "Verifique regras com casos de teste",
            "Uma verificação compara a saída observada com um resultado esperado. Inclua valores no limite, valores fora do limite e repita os testes depois de mudar a regra.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "C#",
            "#:property PublishAot=false\n#:property UseAppHost=false\n\nVerificar(PodeEmprestar(0), \"Primeiro empréstimo\");\nVerificar(PodeEmprestar(2), \"Ainda abaixo do limite\");\nVerificar(!PodeEmprestar(3), \"Limite atingido\");\n\nstatic bool PodeEmprestar(int ativos) => ativos >= 0 && ativos < 3;\n\nstatic void Verificar(bool condicao, string descricao)\n{\n    if (!condicao) throw new InvalidOperationException($\"Falhou: {descricao}\");\n    Console.WriteLine($\"OK · {descricao}\");\n}",
            "Como verificar que -1 é inválido?",
            "Use Verificar(!PodeEmprestar(-1), \"Quantidade inválida\")."
          ],
          [
            "Projeto: total e meta de estudo",
            "Some as durações de uma lista e compare o total com uma meta de 60 minutos.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "C#",
            "#:property PublishAot=false\n#:property UseAppHost=false\nint[] sessoes = [20, 35, 15];\nint total = sessoes.Sum();\nConsole.WriteLine(total);\nConsole.WriteLine(total >= 60);",
            "Adicione uma sessão de 10 minutos e refaça o total.",
            "Altere a lista de entrada. A soma deve passar de 70 para 80."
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
        "Fundamentos",
        "Iniciante",
        "Pratique a sintaxe com exemplos executáveis.",
        "⌘",
        [
          [
            "Variáveis, tipos e conversões",
            "Go verifica os tipos na compilação. := declara uma variável local inferindo o tipo. Uma divisão inteira descarta a parte fracionária. Converta um dos valores para float64 quando precisar de decimais.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "Go",
            "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tmateria := \"Go\"\n\tminutos := 95\n\tconst meta = 90\n\tfmt.Printf(\"%s: %d min\\n\", materia, minutos)\n\tfmt.Println(\"Blocos completos:\", minutos/30)\n\tfmt.Printf(\"Horas: %.2f\\n\", float64(minutos)/60)\n\tfmt.Println(\"Meta atingida:\", minutos >= meta)\n}",
            "Mostre quantos minutos sobram depois dos blocos completos.",
            "Use minutos % 30. Para 95 minutos, sobram 5."
          ],
          [
            "Condições e switch",
            "if escolhe um bloco conforme uma expressão booleana. switch verifica casos em ordem. Um caso executado termina o switch normalmente, sem continuar no seguinte.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "Go",
            "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tminutos := 45\n\tswitch {\n\tcase minutos >= 60:\n\t\tfmt.Println(\"Meta atingida\")\n\tcase minutos > 0:\n\t\tfmt.Println(\"Em andamento\")\n\tdefault:\n\t\tfmt.Println(\"Ainda não começou\")\n\t}\n}",
            "Inclua a categoria Meta superada para 90 minutos ou mais.",
            "Coloque case minutos >= 90 antes do caso de 60."
          ],
          [
            "for, range e acumuladores",
            "Go usa for para repetição. Com range em um slice, você recebe o índice e o valor de cada posição. Um acumulador guarda o resultado parcial.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "Go",
            "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tsessoes := []int{20, 15, 25}\n\ttotal := 0\n\tfor i, minutos := range sessoes {\n\t\ttotal += minutos\n\t\tfmt.Printf(\"Sessão %d: %d min\\n\", i+1, minutos)\n\t}\n\tfmt.Println(\"Total:\", total)\n}",
            "Use range sem imprimir o índice.",
            "Declare for _, minutos := range sessoes, usando _ para ignorar o índice."
          ]
        ]
      ],
      [
        "Controle e coleções",
        "Intermediário",
        "Aplique regras e estruturas adequadas à linguagem.",
        "▤",
        [
          [
            "Funções e múltiplos retornos",
            "Uma função declara os tipos dos parâmetros e dos resultados. Go permite devolver mais de um valor. É comum devolver o resultado junto com um erro.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "Go",
            "package main\n\nimport (\n\t\"errors\"\n\t\"fmt\"\n)\n\nfunc media(duracoes []int) (float64, error) {\n\tif len(duracoes) == 0 {\n\t\treturn 0, errors.New(\"nenhuma sessão\")\n\t}\n\ttotal := 0\n\tfor _, minutos := range duracoes {\n\t\ttotal += minutos\n\t}\n\treturn float64(total) / float64(len(duracoes)), nil\n}\n\nfunc main() {\n\tresultado, err := media([]int{20, 35, 5})\n\tif err != nil {\n\t\tfmt.Println(err)\n\t\treturn\n\t}\n\tfmt.Printf(\"Média: %.1f min\\n\", resultado)\n\t_, err = media(nil)\n\tfmt.Println(err)\n}",
            "O que acontece se utilizar apenas a sessão de 25 minutos?",
            "O total é 25 e a quantidade é 1. A média é 25.0 min."
          ],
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
          ]
        ]
      ],
      [
        "Testes e projeto",
        "Avançado",
        "Resolva o exercício final em código.",
        "◇",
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
          ],
          [
            "Projeto: total e meta de estudo",
            "Some as durações de uma lista e compare o total com uma meta de 60 minutos.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "Go",
            "package main\nimport \"fmt\"\nfunc main() {\n    total := 0\n    for _, minutos := range []int{20, 35, 15} { total += minutos }\n    fmt.Println(total, total >= 60)\n}",
            "Adicione uma sessão de 10 minutos e refaça o total.",
            "Altere a lista de entrada. A soma deve passar de 70 para 80."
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
        "Fundamentos",
        "Iniciante",
        "Pratique a sintaxe com exemplos executáveis.",
        "⌘",
        [
          [
            "Tipos, operações e printf",
            "C declara o tipo de cada variável. int guarda inteiros. double representa valores com ponto flutuante. Os especificadores de printf devem corresponder aos tipos dos argumentos.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "C",
            "#include <stdio.h>\n\nint main(void) {\n    int pontos = 95;\n    int rodadas = 3;\n    printf(\"Divisão inteira: %d\\n\", pontos / rodadas);\n    printf(\"Média: %.2f\\n\", (double)pontos / rodadas);\n    return 0;\n}",
            "Mostre o resto da divisão inteira.",
            "Use printf com %d para pontos % rodadas. O resto é 2."
          ],
          [
            "Condições e laços",
            "if escolhe um caminho. for repete de acordo com uma condição e uma atualização. Um acumulador guarda um resultado parcial.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "C",
            "#include <stdio.h>\n\nint main(void) {\n    int total = 0;\n    for (int rodada = 1; rodada <= 3; rodada++) {\n        total += 10;\n    }\n    printf(\"Total: %d\\n\", total);\n    if (total >= 50) {\n        puts(\"Meta atingida\");\n    } else {\n        puts(\"Abaixo da meta\");\n    }\n    return 0;\n}",
            "Some 5 pontos na primeira rodada, 10 na segunda e 15 na terceira.",
            "Dentro do laço, some rodada * 5. O total é 30."
          ],
          [
            "Funções e retorno",
            "Uma função descreve os tipos de entrada e saída. Em C, argumentos são passados por valor. Alterar o parâmetro dentro da função não altera a variável original.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "C",
            "#include <stdio.h>\n\nstatic int bonus(int pontos) {\n    return pontos + 5;\n}\n\nint main(void) {\n    int base = 20;\n    printf(\"Original: %d\\n\", base);\n    printf(\"Com bônus: %d\\n\", bonus(base));\n    return 0;\n}",
            "Adicione um parâmetro para decidir quantos pontos de bônus somar.",
            "Use int bonus(int pontos, int extra) e chame bonus(base, 5)."
          ]
        ]
      ],
      [
        "Controle e coleções",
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
          ]
        ]
      ],
      [
        "Testes e projeto",
        "Avançado",
        "Resolva o exercício final em código.",
        "◇",
        [
          [
            "Leitura de arquivos e conversão",
            "fgets lê uma linha de um fluxo até um limite de bytes. Você pode usar stdin para receber texto do teclado ou de um arquivo redirecionado. strtol converte texto e indica onde parou.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "C",
            "#include <errno.h>\n#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n    char linha[32];\n    if (fgets(linha, sizeof linha, stdin) == NULL) {\n        return EXIT_FAILURE;\n    }\n\n    char *fim = NULL;\n    errno = 0;\n    long pontos = strtol(linha, &fim, 10);\n    if (fim == linha || *fim != '\\n' || errno != 0 || pontos < 0 || pontos > 1000) {\n        puts(\"Pontuação inválida.\");\n    } else {\n        printf(\"Lidos: %ld\\n\", pontos);\n    }\n    return EXIT_SUCCESS;\n}",
            "Digite 28abc em uma nova execução.",
            "strtol para na letra a. A validação espera a quebra de linha e rejeita o texto."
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
          ],
          [
            "Projeto: total e meta de estudo",
            "Some as durações de uma lista e compare o total com uma meta de 60 minutos.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "C",
            "#include <stdio.h>\nint main(void) {\n    int sessoes[] = {20, 35, 15};\n    int total = 0;\n    for (size_t i = 0; i < sizeof sessoes / sizeof sessoes[0]; i++) total += sessoes[i];\n    printf(\"Total: %d\\nMeta: %s\\n\", total, total >= 60 ? \"atingida\" : \"pendente\");\n    return 0;\n}",
            "Adicione uma sessão de 10 minutos e refaça o total.",
            "Altere a lista de entrada. A soma deve passar de 70 para 80."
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
        "Fundamentos",
        "Iniciante",
        "Pratique a sintaxe com exemplos executáveis.",
        "⌘",
        [
          [
            "Primeiro programa em C++",
            "Um arquivo .cpp é compilado como C++. std::cout escreve no terminal. O prefixo std:: indica um nome da biblioteca padrão.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "C++",
            "#include <iostream>\n\nint main() {\n    std::cout << \"Olá, C++!\\n\";\n}",
            "Mostre uma segunda linha depois da saudação.",
            "Encadeie outra string com <<. Use \\n para começar uma nova linha."
          ],
          [
            "std::string e entrada de texto",
            "std::string armazena texto e gerencia sua memória. std::getline lê uma linha completa, incluindo os espaços entre palavras. A condição de leitura permite detectar quando não há entrada.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "C++",
            "#include <iostream>\n#include <string>\n\nint main() {\n    std::string nome;\n    std::cout << \"Nome completo:\\n\";\n    if (std::getline(std::cin, nome)) {\n        std::cout << \"Bem-vinda, \" << nome << \"!\\n\";\n    }\n}",
            "Mostre a quantidade de bytes do nome lido.",
            "Use nome.size(). Em UTF-8 alguns caracteres ocupam mais de um byte."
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
          ]
        ]
      ],
      [
        "Controle e coleções",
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
        "Testes e projeto",
        "Avançado",
        "Resolva o exercício final em código.",
        "◇",
        [
          [
            "Fluxos e parsing com from_chars",
            "Fluxos transportam dados. Neste exemplo, istringstream tem a mesma ideia de leitura por linha de um arquivo. from_chars devolve a posição final e um código de erro.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "C++",
            "#include <charconv>\n#include <iostream>\n#include <sstream>\n#include <string>\n\nint main() {\n    std::istringstream entrada(\"28\\n\");\n    std::string texto;\n    if (!std::getline(entrada, texto)) {\n        return 1;\n    }\n\n    int pontos = 0;\n    const char* fim = texto.data() + texto.size();\n    auto [posicao, erro] = std::from_chars(texto.data(), fim, pontos);\n    if (erro != std::errc{} || posicao != fim || pontos < 0 || pontos > 1000) {\n        std::cout << \"Pontuação inválida.\\n\";\n    } else {\n        std::cout << \"Lidos: \" << pontos << '\\n';\n    }\n}",
            "Qual teste detecta a parte abc na entrada 28abc?",
            "posicao != fim mostra que a conversão parou antes de consumir a string."
          ],
          [
            "Exceções e casos-limite",
            "Uma exceção interrompe a operação atual. catch trata um tipo de falha. Teste valores no limite e valores inválidos para conferir se a regra é aplicada.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "C++",
            "#include <iostream>\n#include <stdexcept>\n\nint validar_pontos(int pontos) {\n    if (pontos < 0 || pontos > 1000) {\n        throw std::invalid_argument(\"Fora do intervalo.\");\n    }\n    return pontos;\n}\n\nint main() {\n    for (int entrada : {0, 1000, 1001}) {\n        try {\n            int pontos = validar_pontos(entrada);\n            std::cout << \"Válido: \" << pontos << '\\n';\n        } catch (const std::invalid_argument& erro) {\n            std::cout << erro.what() << '\\n';\n        }\n    }\n}",
            "Teste também o valor 1 e explique por que é válido.",
            "O intervalo inclui todos os valores de 0 até 1000, inclusive os limites."
          ],
          [
            "Projeto: total e meta de estudo",
            "Some as durações de uma lista e compare o total com uma meta de 60 minutos.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "C++",
            "#include <iostream>\n#include <numeric>\n#include <vector>\nint main() {\n    std::vector<int> sessoes{20, 35, 15};\n    int total = std::accumulate(sessoes.begin(), sessoes.end(), 0);\n    std::cout << total << '\\n' << std::boolalpha << (total >= 60) << '\\n';\n}",
            "Adicione uma sessão de 10 minutos e refaça o total.",
            "Altere a lista de entrada. A soma deve passar de 70 para 80."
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
        "Fundamentos",
        "Iniciante",
        "Pratique a sintaxe com exemplos executáveis.",
        "⌘",
        [
          [
            "Seu primeiro programa",
            "Kotlin começa com fun main em um programa de terminal. No editor, use println para ver o resultado.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "Kotlin",
            "fun main() {\n    val materia = \"Android\"\n    println(\"Hoje vou estudar $materia\")\n}",
            "Por que val é adequado aqui?",
            "A referência à matéria não precisa ser reatribuída."
          ],
          [
            "Tipos, condições e when",
            "Int representa inteiros. when escolhe um resultado conforme o primeiro caso verdadeiro.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "Kotlin",
            "fun main() {\n    val minutos = 25\n    val resultado = when {\n        minutos >= 60 -> \"Meta atingida\"\n        minutos > 0 -> \"Em andamento\"\n        else -> \"Ainda não começou\"\n    }\n    println(resultado)\n}",
            "Adicione uma faixa para 90 ou mais.",
            "Teste a faixa mais alta antes de minutos >= 60."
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
          ]
        ]
      ],
      [
        "Controle e coleções",
        "Intermediário",
        "Aplique regras e estruturas adequadas à linguagem.",
        "▤",
        [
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
          ]
        ]
      ],
      [
        "Testes e projeto",
        "Avançado",
        "Resolva o exercício final em código.",
        "◇",
        [
          [
            "Laços e acumuladores",
            "Um acumulador guarda a soma parcial a cada passagem.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "Kotlin",
            "fun main() {\n    var total = 0\n    for (minutos in listOf(20, 35, 15)) total += minutos\n    println(total)\n}",
            "Adicione uma sessão de 10 minutos.",
            "Inclua 10 na lista. O total passa a 80."
          ],
          [
            "Teste uma regra",
            "Compare o retorno com o resultado esperado.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "Kotlin",
            "fun main() {\n    val soma = listOf(20, 35).sum()\n    check(soma == 55)\n    println(\"Teste passou\")\n}",
            "Mude o valor esperado para observar a falha.",
            "Troque 55 por 56 e execute outra vez."
          ],
          [
            "Projeto: total e meta de estudo",
            "Some as durações de uma lista e compare o total com uma meta de 60 minutos.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "Kotlin",
            "fun main() {\n    val total = listOf(20, 35, 15).sum()\n    println(total)\n    println(total >= 60)\n}",
            "Adicione uma sessão de 10 minutos e refaça o total.",
            "Altere a lista de entrada. A soma deve passar de 70 para 80."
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
        "Fundamentos",
        "Iniciante",
        "Pratique a sintaxe com exemplos executáveis.",
        "⌘",
        [
          [
            "Seu primeiro programa Swift",
            "Swift permite escrever instruções diretamente no nível superior de um arquivo. let guarda um valor fixo e print mostra a saída.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "Swift",
            "let materia = \"iOS\"\nprint(\"Hoje vou estudar \\(materia)\")",
            "Como exibir outra frase na próxima linha?",
            "Acrescente mais uma chamada a print."
          ],
          [
            "Tipos, decisões e intervalos",
            "Int representa inteiros. Um switch pode testar intervalos. O intervalo fechado ... inclui os dois extremos.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "Swift",
            "let minutos = 25\nswitch minutos {\ncase 60...Int.max: print(\"Meta atingida\")\ncase 1...59: print(\"Em andamento\")\ndefault: print(\"Ainda não começou\")\n}",
            "Como criar uma faixa de 90 minutos ou mais?",
            "Coloque case 90...Int.max antes do primeiro caso."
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
          ]
        ]
      ],
      [
        "Controle e coleções",
        "Intermediário",
        "Aplique regras e estruturas adequadas à linguagem.",
        "▤",
        [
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
          ]
        ]
      ],
      [
        "Testes e projeto",
        "Avançado",
        "Resolva o exercício final em código.",
        "◇",
        [
          [
            "Laços e acumuladores",
            "Um acumulador guarda a soma parcial a cada passagem.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "Swift",
            "var total = 0\nfor minutos in [20, 35, 15] { total += minutos }\nprint(total)",
            "Adicione uma sessão de 10 minutos.",
            "Inclua 10 na lista. O total passa a 80."
          ],
          [
            "Teste uma regra",
            "Compare o retorno com o resultado esperado.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "Swift",
            "let total = [20, 35].reduce(0, +)\nassert(total == 55)\nprint(\"Teste passou\")",
            "Mude o valor esperado para observar a falha.",
            "Troque 55 por 56 e execute outra vez."
          ],
          [
            "Projeto: total e meta de estudo",
            "Some as durações de uma lista e compare o total com uma meta de 60 minutos.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "Swift",
            "let total = [20, 35, 15].reduce(0, +)\nprint(total)\nprint(total >= 60)",
            "Adicione uma sessão de 10 minutos e refaça o total.",
            "Altere a lista de entrada. A soma deve passar de 70 para 80."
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
        "Fundamentos",
        "Iniciante",
        "Pratique a sintaxe com exemplos executáveis.",
        "⌘",
        [
          [
            "Primeiro programa em Dart",
            "Dart usa main como ponto de entrada. final declara uma referência que não será reatribuída. Use print para ver a saída.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "Dart",
            "void main() {\n  final materia = 'Flutter';\n  print('Hoje vou estudar $materia');\n}",
            "Exiba também uma duração.",
            "Declare final minutos = 25 e use $minutos na string."
          ],
          [
            "Condições",
            "A condição decide qual bloco executa.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "Dart",
            "void main() {\n  final minutos = 25;\n  if (minutos >= 20) { print('Meta atingida'); }\n  else { print('Continue'); }\n}",
            "Teste com 15 minutos.",
            "A condição minutos >= 20 será falsa."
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
        "Controle e coleções",
        "Intermediário",
        "Aplique regras e estruturas adequadas à linguagem.",
        "▤",
        [
          [
            "Laços e acumuladores",
            "Um acumulador guarda a soma parcial a cada passagem.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "Dart",
            "void main() {\n  var total = 0;\n  for (final minutos in [20, 35, 15]) { total += minutos; }\n  print(total);\n}",
            "Adicione uma sessão de 10 minutos.",
            "Inclua 10 na lista. O total passa a 80."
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
          ],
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
          ]
        ]
      ],
      [
        "Testes e projeto",
        "Avançado",
        "Resolva o exercício final em código.",
        "◇",
        [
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
            "Teste uma regra",
            "Compare o retorno com o resultado esperado.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "Dart",
            "void main() {\n  final total = [20, 35].fold(0, (a, b) => a + b);\n  if (total != 55) throw StateError('Soma incorreta');\n  print('Teste passou');\n}",
            "Mude o valor esperado para observar a falha.",
            "Troque 55 por 56 e execute outra vez."
          ],
          [
            "Projeto: total e meta de estudo",
            "Some as durações de uma lista e compare o total com uma meta de 60 minutos.",
            [
              "Baixe o código e execute os comandos do quadro.",
              "Revise as operações marcadas no exemplo e faça o exercício."
            ],
            "Dart",
            "void main() {\n  final total = [20, 35, 15].fold(0, (a, b) => a + b);\n  print(total);\n  print(total >= 60);\n}",
            "Adicione uma sessão de 10 minutos e refaça o total.",
            "Altere a lista de entrada. A soma deve passar de 70 para 80."
          ]
        ]
      ]
    ]
  }
};
