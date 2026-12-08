const course = [
  [
    "Fundamentos de Java",
    "Iniciante",
    "Prepare o JDK e escreva seus primeiros programas.",
    "⌘",
    [
      [
        "JDK, JVM e primeiro programa",
        "O JDK inclui javac, que compila o código-fonte. O comando java inicia a JVM, que executa o bytecode gerado. Uma classe pública chamada Main precisa ficar em Main.java.",
        [
          "Instale um JDK 21 ou superior. Confira java -version e javac -version no terminal.",
          "Salve o exemplo como Main.java numa pasta de estudo. Use javac -encoding UTF-8 Main.java para compilar.",
          "Execute java Main na mesma pasta. Se o terminal mostrar uma versão antiga, confira o PATH ou use os executáveis da pasta bin do seu JDK."
        ],
        "Main.java",
        "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Olá, Java!\");\n    }\n}",
        "Troque a mensagem por seu nome e compile novamente.",
        "Mude a string entre aspas e repita os dois comandos. O arquivo .class é atualizado na compilação.",
        "Olá, Java!"
      ],
      [
        "Tipos, variáveis e operações",
        "Java diferencia tipos como int, double e boolean. String representa texto. Dividir dois inteiros produz um inteiro, enquanto usar um double preserva a parte fracionária.",
        [
          "Identifique os tipos usados no código.",
          "Compare os dois resultados da divisão.",
          "Observe como a conversão (double) altera o cálculo."
        ],
        "Main.java",
        "public class Main {\n    public static void main(String[] args) {\n        int minutos = 95;\n        int sessao = 30;\n        double proporcao = (double) minutos / sessao;\n        boolean metaAtingida = minutos >= 90;\n\n        System.out.println(minutos / sessao);\n        System.out.printf(java.util.Locale.ROOT, \"%.2f%n\", proporcao);\n        System.out.println(metaAtingida);\n    }\n}",
        "Calcule quantos minutos sobram depois das sessões completas.",
        "Use minutos % sessao. Para 95 e 30, sobram 5.",
        "3\n3.17\ntrue"
      ],
      [
        "Entrada de dados com Scanner",
        "Scanner lê a entrada. nextLine consome uma linha inteira. Integer.parseInt converte um texto numérico em int. Ler uma linha por vez torna a interação previsível.",
        [
          "Execute e digite Ana e 35, um por linha.",
          "Localize onde a leitura retorna String e onde ocorre a conversão.",
          "Teste com outro nome e duração."
        ],
        "Main.java",
        "import java.nio.charset.StandardCharsets;\nimport java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        try (Scanner entrada = new Scanner(System.in, StandardCharsets.UTF_8)) {\n            System.out.println(\"Nome:\");\n            String nome = entrada.nextLine();\n            System.out.println(\"Minutos de estudo:\");\n            int minutos = Integer.parseInt(entrada.nextLine().strip());\n            System.out.println(nome + \" estudou \" + minutos + \" minutos.\");\n        }\n    }\n}",
        "Qual erro aparece se você escrever trinta no campo de minutos?",
        "Integer.parseInt lança NumberFormatException. Na aula 10 você aprende a tratá-la.",
        "Nome:\nMinutos de estudo:\nAna estudou 35 minutos."
      ]
    ]
  ],
  [
    "Fluxo de controle e métodos",
    "Iniciante",
    "Tome decisões, repita operações e divida o código.",
    "▤",
    [
      [
        "Decisões com if e switch",
        "if executa um bloco conforme uma condição. switch escolhe um caso com base em um valor. Com a sintaxe de seta, o caso selecionado executa sem cair no próximo.",
        [
          "Compare a faixa selecionada com a meta de 60 minutos.",
          "Altere minutos para 20 e depois para 0.",
          "Mude a opção do menu para um valor desconhecido e confira default."
        ],
        "Main.java",
        "public class Main {\n    public static void main(String[] args) {\n        int minutos = 35;\n        if (minutos >= 60) {\n            System.out.println(\"Meta atingida\");\n        } else if (minutos > 0) {\n            System.out.println(\"Em andamento\");\n        } else {\n            System.out.println(\"Ainda não começou\");\n        }\n\n        int opcao = 2;\n        String acao = switch (opcao) {\n            case 1 -> \"Listar\";\n            case 2 -> \"Adicionar\";\n            default -> \"Sair\";\n        };\n        System.out.println(acao);\n    }\n}",
        "Inclua a opção 3 para concluir uma tarefa.",
        "Adicione case 3 -> \"Concluir\"; antes do default e execute com opcao = 3.",
        "Em andamento\nAdicionar"
      ],
      [
        "Laços, arrays e acumuladores",
        "Um array tem tamanho fixo e índices a partir de zero. for pode percorrer por índice ou item. Um acumulador mantém um resultado parcial que muda durante a repetição.",
        [
          "Leia os minutos de cada sessão com o for por índice.",
          "Acompanhe total depois de cada volta.",
          "Some a mesma lista à mão para verificar."
        ],
        "Main.java",
        "public class Main {\n    public static void main(String[] args) {\n        int[] sessoes = {20, 35, 15};\n        int total = 0;\n        for (int i = 0; i < sessoes.length; i++) {\n            total += sessoes[i];\n            System.out.printf(\"Sessão %d: %d%n\", i + 1, sessoes[i]);\n        }\n        System.out.println(\"Total: \" + total);\n    }\n}",
        "Reescreva a soma com for (int minuto : sessoes).",
        "Neste laço, o valor minuto já é o item. Use total += minuto dentro dele.",
        "Sessão 1: 20\nSessão 2: 35\nSessão 3: 15\nTotal: 70"
      ],
      [
        "Métodos e Strings",
        "Métodos recebem parâmetros e podem retornar resultados. String é imutável. strip devolve uma versão sem espaços nas extremidades. equals compara o conteúdo de duas strings.",
        [
          "Identifique o que limparTitulo recebe e devolve.",
          "Veja que o texto original continua com espaços.",
          "Use equalsIgnoreCase para comparar sem distinguir maiúsculas e minúsculas."
        ],
        "Main.java",
        "public class Main {\n    static String limparTitulo(String titulo) {\n        return titulo.strip();\n    }\n\n    public static void main(String[] args) {\n        String titulo = \"  Revisar Java  \";\n        String limpo = limparTitulo(titulo);\n        System.out.println(limpo);\n        System.out.println(limpo.equalsIgnoreCase(\"revisar java\"));\n    }\n}",
        "Adicione uma regra para substituir um título vazio por Sem título.",
        "No método, guarde titulo.strip() e teste isEmpty() antes de devolver a string.",
        "Revisar Java\ntrue"
      ]
    ]
  ],
  [
    "Orientação a objetos",
    "Intermediário",
    "Modele tarefas e reaproveite comportamentos.",
    "◇",
    [
      [
        "Classes, construtores e encapsulamento",
        "Uma classe descreve estado e comportamento. O construtor inicializa cada instância. Campos private ficam sob controle da classe, e métodos expõem operações sobre eles.",
        [
          "Crie duas instâncias de Tarefa.",
          "Conclua apenas a primeira.",
          "Confira que a segunda mantém o estado original."
        ],
        "Main.java",
        "public class Main {\n    static class Tarefa {\n        private final String titulo;\n        private boolean concluida;\n\n        Tarefa(String titulo) {\n            this.titulo = titulo;\n        }\n\n        void concluir() {\n            concluida = true;\n        }\n\n        String resumo() {\n            return titulo + \" · \" + (concluida ? \"concluída\" : \"pendente\");\n        }\n    }\n\n    public static void main(String[] args) {\n        Tarefa leitura = new Tarefa(\"Ler sobre classes\");\n        Tarefa pratica = new Tarefa(\"Revisar exercícios\");\n        leitura.concluir();\n        System.out.println(leitura.resumo());\n        System.out.println(pratica.resumo());\n    }\n}",
        "Adicione um método reabrir que volte ao estado pendente.",
        "Defina reabrir() { concluida = false; } na classe Tarefa.",
        "Ler sobre classes · concluída\nRevisar exercícios · pendente"
      ],
      [
        "Interfaces e polimorfismo",
        "Uma interface descreve operações que vários tipos implementam. Um método pode receber o tipo da interface e usar o comportamento de cada implementação.",
        [
          "Observe que Livro e Video implementam Material.",
          "Compare as saídas de resumo().",
          "Acrescente outro tipo à lista usando a mesma interface."
        ],
        "Main.java",
        "import java.util.List;\n\npublic class Main {\n    interface Material {\n        String resumo();\n    }\n\n    record Livro(String titulo, int paginas) implements Material {\n        @Override\n        public String resumo() { return titulo + \" · \" + paginas + \" páginas\"; }\n    }\n\n    record Video(String titulo, int minutos) implements Material {\n        @Override\n        public String resumo() { return titulo + \" · \" + minutos + \" minutos\"; }\n    }\n\n    public static void main(String[] args) {\n        List<Material> materiais = List.of(new Livro(\"Classes\", 80), new Video(\"Interfaces\", 12));\n        for (Material material : materiais) {\n            System.out.println(material.resumo());\n        }\n    }\n}",
        "Por que o laço não precisa verificar o tipo de cada material?",
        "Material garante que cada objeto tem resumo(). A JVM chama a implementação correspondente.",
        "Classes · 80 páginas\nInterfaces · 12 minutos"
      ],
      [
        "Composição, records e enums",
        "Composição reúne objetos com papéis diferentes. Um record é adequado para carregar dados com componentes fixos. Um enum representa um conjunto fechado de valores nomeados.",
        [
          "Identifique o enum, o record e a classe que guarda tarefas.",
          "Veja como a lista interna participa da classe Agenda.",
          "Tente mudar a ordem das inserções e veja o que acontece com o resumo."
        ],
        "Main.java",
        "import java.util.ArrayList;\nimport java.util.List;\n\npublic class Main {\n    enum Estado { PENDENTE, CONCLUIDA }\n    record Tarefa(String titulo, Estado estado) {}\n\n    static class Agenda {\n        private final List<Tarefa> tarefas = new ArrayList<>();\n\n        void incluir(Tarefa tarefa) {\n            tarefas.add(tarefa);\n        }\n\n        List<Tarefa> listar() {\n            return List.copyOf(tarefas);\n        }\n    }\n\n    public static void main(String[] args) {\n        Agenda agenda = new Agenda();\n        agenda.incluir(new Tarefa(\"Estudar Java\", Estado.PENDENTE));\n        agenda.incluir(new Tarefa(\"Instalar JDK\", Estado.CONCLUIDA));\n        System.out.println(agenda.listar().getFirst().titulo());\n    }\n}",
        "Por que listar devolve List.copyOf em vez da lista interna?",
        "Para que quem recebe a lista não consiga adicionar ou remover itens do estado da agenda.",
        "Estudar Java"
      ]
    ]
  ],
  [
    "Coleções, exceções e arquivos",
    "Intermediário",
    "Organize dados e trate entradas e gravações.",
    "◎",
    [
      [
        "Exceções e validação",
        "Erros de entrada podem ser tratados perto do ponto em que ocorrem. catch com NumberFormatException lida com conversões inválidas. Uma regra de domínio também pode recusar valores fora do intervalo.",
        [
          "Execute o exemplo e observe os três caminhos.",
          "Acrescente a entrada 180 e confira como o limite é tratado.",
          "Troque por 181 e compare a mensagem."
        ],
        "Main.java",
        "import java.util.List;\n\npublic class Main {\n    public static void main(String[] args) {\n        for (String texto : List.of(\"25\", \"trinta\", \"-5\")) {\n            try {\n                int minutos = Integer.parseInt(texto);\n                if (minutos < 1 || minutos > 180) {\n                    throw new IllegalArgumentException(\"Use de 1 a 180 minutos.\");\n                }\n                System.out.println(minutos + \" minutos\");\n            } catch (NumberFormatException e) {\n                System.out.println(\"Digite um inteiro.\");\n            } catch (IllegalArgumentException e) {\n                System.out.println(e.getMessage());\n            }\n        }\n    }\n}",
        "Por que NumberFormatException vem antes de IllegalArgumentException?",
        "NumberFormatException é uma especialização de IllegalArgumentException. Tratar a mais específica primeiro permite dar a mensagem adequada.",
        "25 minutos\nDigite um inteiro.\nUse de 1 a 180 minutos."
      ],
      [
        "List, Map, Set e genéricos",
        "List mantém ordem. Map associa chaves a valores. Set guarda elementos únicos. Entre < e >, os genéricos descrevem os tipos aceitos pela coleção.",
        [
          "Compare o tamanho da lista com o tamanho do conjunto.",
          "Consulte os minutos de Revisar Java no mapa.",
          "Observe o que getOrDefault devolve para uma chave ausente."
        ],
        "Main.java",
        "import java.util.HashMap;\nimport java.util.HashSet;\nimport java.util.List;\nimport java.util.Map;\nimport java.util.Set;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<String> atividades = List.of(\"Ler\", \"Praticar\", \"Ler\");\n        Set<String> unicas = new HashSet<>(atividades);\n        Map<String, Integer> duracao = new HashMap<>();\n        duracao.put(\"Revisar Java\", 25);\n\n        System.out.println(atividades.size() + \" itens, \" + unicas.size() + \" distintos\");\n        System.out.println(duracao.getOrDefault(\"Revisar Java\", 0));\n        System.out.println(duracao.getOrDefault(\"Outra tarefa\", 0));\n    }\n}",
        "O que muda se executar duracao.put com a mesma chave e valor 40?",
        "A entrada existente passa a guardar 40. O tamanho do mapa continua igual.",
        "3 itens, 2 distintos\n25\n0"
      ],
      [
        "Arquivos de texto e UTF-8",
        "Path representa um caminho. Files lê e escreve dados. Use UTF-8 para manter textos com acentos e trate IOException ao lidar com problemas no disco.",
        [
          "O exemplo cria um arquivo temporário e grava duas linhas.",
          "Identifique onde ele carrega a lista de linhas de volta.",
          "Observe o finally, que remove o arquivo de teste ao terminar."
        ],
        "Main.java",
        "import java.nio.charset.StandardCharsets;\nimport java.nio.file.Files;\nimport java.nio.file.Path;\nimport java.util.List;\n\npublic class Main {\n    public static void main(String[] args) throws java.io.IOException {\n        Path arquivo = Files.createTempFile(\"estudos-\", \".txt\");\n        try {\n            Files.write(arquivo, List.of(\"Revisar Java\", \"Praticar exceções\"), StandardCharsets.UTF_8);\n            for (String linha : Files.readAllLines(arquivo, StandardCharsets.UTF_8)) {\n                System.out.println(linha);\n            }\n        } finally {\n            Files.deleteIfExists(arquivo);\n        }\n    }\n}",
        "Como exibir só a quantidade de linhas lidas?",
        "Guarde Files.readAllLines(...) numa lista e mostre o resultado de size().",
        "Revisar Java\nPraticar exceções"
      ]
    ]
  ],
  [
    "Java moderno e qualidade",
    "Avançado",
    "Transforme coleções, componha APIs e escreva verificações.",
    "⇄",
    [
      [
        "Lambdas e streams",
        "Uma lambda descreve uma operação curta. Um stream encadeia transformações. filter seleciona, map converte elementos e toList materializa o resultado.",
        [
          "Acompanhe a coleção após o filtro de tarefas pendentes.",
          "Observe a referência Tarefa::titulo.",
          "Mude a condição para listar apenas as concluídas."
        ],
        "Main.java",
        "import java.util.List;\n\npublic class Main {\n    record Tarefa(String titulo, boolean concluida) {}\n\n    public static void main(String[] args) {\n        List<Tarefa> tarefas = List.of(\n                new Tarefa(\"Instalar JDK\", true),\n                new Tarefa(\"Revisar Java\", false),\n                new Tarefa(\"Testar projeto\", false)\n        );\n        List<String> pendentes = tarefas.stream()\n                .filter(t -> !t.concluida())\n                .map(Tarefa::titulo)\n                .toList();\n        System.out.println(pendentes);\n    }\n}",
        "Liste os títulos pendentes em ordem alfabética.",
        "Adicione .sorted() depois de map e antes de toList().",
        "[Revisar Java, Testar projeto]"
      ],
      [
        "Datas e ordenação por prioridade",
        "LocalDate representa uma data sem hora. Comparator ajuda a ordenar registros por mais de uma regra. Use um objeto de data para comparar datas corretamente.",
        [
          "Observe como as datas são construídas.",
          "Veja onde o comparador desempata por título.",
          "Mude a data de uma tarefa e confira a primeira posição."
        ],
        "Main.java",
        "import java.time.LocalDate;\nimport java.util.Comparator;\nimport java.util.List;\n\npublic class Main {\n    record Tarefa(String titulo, LocalDate prazo) {}\n\n    public static void main(String[] args) {\n        List<Tarefa> tarefas = List.of(\n                new Tarefa(\"Revisar\", LocalDate.of(2026, 7, 12)),\n                new Tarefa(\"Praticar\", LocalDate.of(2026, 7, 11)),\n                new Tarefa(\"Anotar\", LocalDate.of(2026, 7, 11))\n        );\n        tarefas.stream()\n                .sorted(Comparator.comparing(Tarefa::prazo).thenComparing(Tarefa::titulo))\n                .forEach(t -> System.out.println(t.prazo() + \" · \" + t.titulo()));\n    }\n}",
        "Mostre as tarefas com prazo mais distante primeiro e mantenha o desempate em ordem alfabética.",
        "Use Comparator.comparing(Tarefa::prazo).reversed().thenComparing(Tarefa::titulo).",
        "2026-07-11 · Anotar\n2026-07-11 · Praticar\n2026-07-12 · Revisar"
      ],
      [
        "Teste regras e casos de limite",
        "Uma verificação compara um valor observado com um esperado. Teste abaixo, acima e exatamente no limite. Uma falha deve apontar qual regra foi quebrada.",
        [
          "Execute e veja os três resultados.",
          "Troque >= por > no método e execute de novo.",
          "Observe qual cenário falha e recoloque a condição correta."
        ],
        "Main.java",
        "public class Main {\n    static boolean atingiuMeta(int realizado, int meta) {\n        return meta > 0 && realizado >= meta;\n    }\n\n    static void verificar(boolean condicao, String caso) {\n        if (!condicao) throw new AssertionError(caso);\n        System.out.println(\"OK · \" + caso);\n    }\n\n    public static void main(String[] args) {\n        verificar(!atingiuMeta(59, 60), \"Abaixo da meta\");\n        verificar(atingiuMeta(60, 60), \"Limite exato\");\n        verificar(atingiuMeta(61, 60), \"Acima da meta\");\n    }\n}",
        "Adicione um teste para uma meta inválida de 0.",
        "Verifique !atingiuMeta(10, 0), com uma mensagem que identifique esse cenário.",
        "OK · Abaixo da meta\nOK · Limite exato\nOK · Acima da meta"
      ]
    ]
  ],
  [
    "Projeto final",
    "Avançado",
    "Construa e teste uma agenda de estudos com persistência.",
    "▱",
    [
      [
        "Planeje a agenda de estudos",
        "Separe o modelo Tarefa, as operações da agenda, o repositório que lê e escreve arquivos e o menu do terminal. Um record ajuda a representar cada versão dos dados de uma tarefa.",
        [
          "Leia os componentes do record.",
          "Conclua a tarefa criando uma nova versão com o mesmo ID.",
          "Repare que a versão anterior ainda representa o estado anterior."
        ],
        "Main.java",
        "public class Main {\n    record Tarefa(long id, String titulo, boolean concluida) {\n        Tarefa concluir() {\n            return new Tarefa(id, titulo, true);\n        }\n    }\n\n    public static void main(String[] args) {\n        Tarefa original = new Tarefa(1, \"Praticar Java\", false);\n        Tarefa atualizada = original.concluir();\n        System.out.println(original.id() + \" · \" + original.concluida());\n        System.out.println(atualizada.id() + \" · \" + atualizada.concluida());\n    }\n}",
        "Onde você colocaria a regra que rejeita títulos vazios?",
        "No construtor de Tarefa. Assim, todo caminho que cria uma tarefa aplica a regra.",
        "1 · false\n1 · true"
      ],
      [
        "Rode a agenda no terminal",
        "O modelo valida dados. A agenda adiciona, filtra e conclui. O repositório salva em UTF-8 num arquivo TSV. O menu lê comandos e apresenta o resultado.",
        [
          "Baixe AgendaEstudos.java e execute javac -encoding UTF-8 AgendaEstudos.java.",
          "Rode java AgendaEstudos. Escolha 3 para cadastrar, 1 para listar e 4 para concluir pelo ID.",
          "Saia com 0 e rode o programa outra vez na mesma pasta. A tarefa deve permanecer salva em tarefas.tsv."
        ],
        "AgendaEstudos.java",
        "import java.io.IOException;\nimport java.nio.charset.StandardCharsets;\nimport java.nio.file.AtomicMoveNotSupportedException;\nimport java.nio.file.Files;\nimport java.nio.file.NoSuchFileException;\nimport java.nio.file.Path;\nimport java.nio.file.StandardCopyOption;\nimport java.util.ArrayList;\nimport java.util.HashSet;\nimport java.util.List;\nimport java.util.Scanner;\nimport java.util.Set;\n\npublic class AgendaEstudos {\n    record Tarefa(long id, String titulo, boolean concluida) {\n        Tarefa {\n            titulo = titulo.strip();\n            if (id < 1 || titulo.isEmpty() || titulo.indexOf('\\n') >= 0\n                    || titulo.indexOf('\\r') >= 0) {\n                throw new IllegalArgumentException(\"Informe um título em uma linha e um ID válido.\");\n            }\n        }\n\n        Tarefa concluir() {\n            return new Tarefa(id, titulo, true);\n        }\n    }\n\n    static final class Repositorio {\n        private final Path caminho;\n\n        Repositorio(Path caminho) {\n            this.caminho = caminho.toAbsolutePath().normalize();\n        }\n\n        List<Tarefa> carregar() throws IOException {\n            List<String> linhas;\n            try {\n                linhas = Files.readAllLines(caminho, StandardCharsets.UTF_8);\n            } catch (NoSuchFileException e) {\n                return List.of();\n            }\n            List<Tarefa> tarefas = new ArrayList<>();\n            Set<Long> ids = new HashSet<>();\n            for (int i = 0; i < linhas.size(); i++) {\n                String[] campos = linhas.get(i).split(\"\\t\", 3);\n                try {\n                    if (campos.length != 3 || !(campos[1].equals(\"1\") || campos[1].equals(\"0\"))) {\n                        throw new IllegalArgumentException(\"Formato inválido.\");\n                    }\n                    long id = Long.parseLong(campos[0]);\n                    if (!ids.add(id)) throw new IllegalArgumentException(\"ID duplicado.\");\n                    tarefas.add(new Tarefa(id, campos[2], campos[1].equals(\"1\")));\n                } catch (IllegalArgumentException e) {\n                    throw new IOException(\"Linha \" + (i + 1) + \" inválida em \" + caminho, e);\n                }\n            }\n            return List.copyOf(tarefas);\n        }\n\n        void salvar(List<Tarefa> tarefas) throws IOException {\n            List<String> linhas = tarefas.stream()\n                    .map(t -> t.id() + \"\\t\" + (t.concluida() ? \"1\" : \"0\") + \"\\t\" + t.titulo())\n                    .toList();\n            Path temporario = Files.createTempFile(caminho.getParent(), \"agenda-\", \".tmp\");\n            try {\n                Files.write(temporario, linhas, StandardCharsets.UTF_8);\n                try {\n                    Files.move(temporario, caminho, StandardCopyOption.ATOMIC_MOVE,\n                            StandardCopyOption.REPLACE_EXISTING);\n                } catch (AtomicMoveNotSupportedException e) {\n                    Files.move(temporario, caminho, StandardCopyOption.REPLACE_EXISTING);\n                }\n            } finally {\n                Files.deleteIfExists(temporario);\n            }\n        }\n    }\n\n    static final class Agenda {\n        private final Repositorio repositorio;\n        private List<Tarefa> tarefas;\n\n        Agenda(Repositorio repositorio) throws IOException {\n            this.repositorio = repositorio;\n            this.tarefas = repositorio.carregar();\n        }\n\n        List<Tarefa> listar(boolean somentePendentes) {\n            if (!somentePendentes) return List.copyOf(tarefas);\n            return tarefas.stream().filter(t -> !t.concluida()).toList();\n        }\n\n        Tarefa adicionar(String titulo) throws IOException {\n            long maiorId = tarefas.stream().mapToLong(Tarefa::id).max().orElse(0);\n            if (maiorId == Long.MAX_VALUE) throw new IllegalArgumentException(\"Limite de IDs atingido.\");\n            Tarefa tarefa = new Tarefa(maiorId + 1, titulo, false);\n            List<Tarefa> novas = new ArrayList<>(tarefas);\n            novas.add(tarefa);\n            repositorio.salvar(novas);\n            tarefas = novas;\n            return tarefa;\n        }\n\n        void concluir(long id) throws IOException {\n            List<Tarefa> novas = new ArrayList<>(tarefas);\n            for (int i = 0; i < novas.size(); i++) {\n                Tarefa tarefa = novas.get(i);\n                if (tarefa.id() == id) {\n                    if (tarefa.concluida()) return;\n                    novas.set(i, tarefa.concluir());\n                    repositorio.salvar(novas);\n                    tarefas = novas;\n                    return;\n                }\n            }\n            throw new IllegalArgumentException(\"Tarefa não encontrada.\");\n        }\n    }\n\n    public static void main(String[] args) {\n        Path caminho = Path.of(args.length > 0 ? args[0] : \"tarefas.tsv\");\n        try (Scanner entrada = new Scanner(System.in, StandardCharsets.UTF_8)) {\n            Agenda agenda = new Agenda(new Repositorio(caminho));\n            while (true) {\n                System.out.println(\"1 Listar | 2 Pendentes | 3 Adicionar | 4 Concluir | 0 Sair\");\n                if (!entrada.hasNextLine()) return;\n                String opcao = entrada.nextLine().strip();\n                try {\n                    switch (opcao) {\n                        case \"1\", \"2\" -> exibir(agenda.listar(opcao.equals(\"2\")));\n                        case \"3\" -> {\n                            System.out.println(\"Título:\");\n                            if (!entrada.hasNextLine()) return;\n                            System.out.println(\"Criada: \" + agenda.adicionar(entrada.nextLine()).id());\n                        }\n                        case \"4\" -> {\n                            System.out.println(\"ID:\");\n                            if (!entrada.hasNextLine()) return;\n                            long id = Long.parseLong(entrada.nextLine().strip());\n                            agenda.concluir(id);\n                            System.out.println(\"Tarefa concluída.\");\n                        }\n                        case \"0\" -> { return; }\n                        default -> System.out.println(\"Escolha uma opção do menu.\");\n                    }\n                } catch (NumberFormatException e) {\n                    System.out.println(\"Digite um ID inteiro.\");\n                } catch (IllegalArgumentException | IOException e) {\n                    System.out.println(e.getMessage());\n                }\n            }\n        } catch (IOException e) {\n            System.err.println(\"Não foi possível abrir a agenda: \" + e.getMessage());\n        }\n    }\n\n    private static void exibir(List<Tarefa> tarefas) {\n        if (tarefas.isEmpty()) {\n            System.out.println(\"Nenhuma tarefa.\");\n        }\n        for (Tarefa tarefa : tarefas) {\n            String estado = tarefa.concluida() ? \"concluída\" : \"pendente\";\n            System.out.printf(\"%d · %s · %s%n\", tarefa.id(), tarefa.titulo(), estado);\n        }\n    }\n}",
        "Crie duas tarefas e conclua apenas uma. Que registro aparece ao escolher a opção 2?",
        "A opção 2 lista somente pendentes. A tarefa concluída continua acessível na opção 1.",
        "1 Listar | 2 Pendentes | 3 Adicionar | 4 Concluir | 0 Sair"
      ],
      [
        "Valide a persistência e amplie a agenda",
        "O teste usa uma pasta temporária. Ele cadastra e conclui uma tarefa, reabre os dados do arquivo e confere se a regra de título válido continua ativa.",
        [
          "Salve TesteAgenda.java na mesma pasta que AgendaEstudos.java.",
          "Compile com javac -encoding UTF-8 AgendaEstudos.java TesteAgenda.java. Depois rode java TesteAgenda.",
          "Acrescente um cenário antes do bloco finally e confira a mensagem correspondente."
        ],
        "TesteAgenda.java",
        "import java.nio.file.Files;\nimport java.nio.file.Path;\n\npublic class TesteAgenda {\n    public static void main(String[] args) throws Exception {\n        Path pasta = Files.createTempDirectory(\"teste-agenda-\");\n        Path arquivo = pasta.resolve(\"tarefas.tsv\");\n        try {\n            var repositorio = new AgendaEstudos.Repositorio(arquivo);\n            var agenda = new AgendaEstudos.Agenda(repositorio);\n            verificar(agenda.listar(false).isEmpty(), \"Agenda nova inicia vazia\");\n\n            long id = agenda.adicionar(\"Revisar coleções\").id();\n            verificar(agenda.listar(true).size() == 1, \"Tarefa aparece entre pendentes\");\n            agenda.concluir(id);\n            verificar(agenda.listar(true).isEmpty(), \"Concluir retira a tarefa dos pendentes\");\n\n            var reaberta = new AgendaEstudos.Agenda(repositorio);\n            verificar(reaberta.listar(false).getFirst().concluida(), \"Estado preservado no arquivo\");\n\n            boolean invalido = false;\n            try {\n                reaberta.adicionar(\" \");\n            } catch (IllegalArgumentException e) {\n                invalido = true;\n            }\n            verificar(invalido && reaberta.listar(false).size() == 1, \"Título inválido rejeitado\");\n        } finally {\n            Files.deleteIfExists(arquivo);\n            Files.deleteIfExists(pasta);\n        }\n    }\n\n    static void verificar(boolean condicao, String nome) {\n        if (!condicao) throw new AssertionError(nome);\n        System.out.println(\"OK · \" + nome);\n    }\n}",
        "Teste que concluir um ID inexistente gera um erro esperado.",
        "Use try/catch de IllegalArgumentException com um ID como 999 e verifique que a lista continua igual.",
        "OK · Agenda nova inicia vazia\nOK · Tarefa aparece entre pendentes\nOK · Concluir retira a tarefa dos pendentes\nOK · Estado preservado no arquivo\nOK · Título inválido rejeitado"
      ]
    ]
  ]
];
