const course = [
  [
    "Fundamentos de C#",
    "Iniciante",
    "Entenda o .NET e escreva seu primeiro programa.",
    "⌘",
    [
      [
        "C#, .NET e primeiro programa",
        "C# é a linguagem. O SDK do .NET fornece o compilador e as ferramentas. O .NET executa o código compilado. A partir do SDK 10, um programa simples pode ser executado diretamente de um arquivo .cs.",
        [
          "Instale o SDK do .NET 10 ou superior e execute dotnet --version no terminal.",
          "Baixe o código como Exemplo.cs. Abra o terminal na pasta que contém o arquivo.",
          "Execute dotnet run --file Exemplo.cs. Edite a mensagem, salve e repita o comando.",
          "Mantenha as diretivas #:property no topo. Elas fazem o SDK executar o exemplo sem gerar um arquivo .exe separado."
        ],
        "Exemplo.cs",
        "#:property PublishAot=false\n#:property UseAppHost=false\n\nConsole.WriteLine(\"Olá, C#!\");\nConsole.WriteLine(\"Meu primeiro programa no .NET.\");",
        "Mostre uma terceira linha com um assunto que você quer aprender.",
        "Acrescente outro Console.WriteLine com o texto entre aspas.",
        "Olá, C#!\nMeu primeiro programa no .NET."
      ],
      [
        "Variáveis, tipos e textos",
        "C# verifica tipos na compilação. int guarda inteiros, decimal é útil para cálculos decimais como valores em dinheiro, string guarda texto e bool guarda verdadeiro ou falso. O prefixo $ permite inserir expressões em um texto.",
        [
          "Identifique os tipos de quantidade, preco e temDesconto.",
          "Calcule o subtotal à mão e compare com a saída.",
          "Observe o sufixo m que identifica um literal decimal."
        ],
        "Exemplo.cs",
        "#:property PublishAot=false\n#:property UseAppHost=false\n\nstring item = \"Caderno\";\nint quantidade = 3;\ndecimal preco = 12.50m;\nbool temDesconto = quantidade >= 3;\ndecimal subtotal = quantidade * preco;\n\nConsole.WriteLine($\"{item}: {quantidade}\");\nConsole.WriteLine(subtotal.ToString(\"F2\", System.Globalization.CultureInfo.InvariantCulture));\nConsole.WriteLine(temDesconto);",
        "Calcule um desconto de 10% sobre o subtotal quando temDesconto for verdadeiro.",
        "Use subtotal * 0.90m na condição de desconto. Formate o resultado com F2 para mostrar duas casas.",
        "Caderno: 3\n37.50\nTrue"
      ],
      [
        "Entrada, conversão e TryParse",
        "Console.ReadLine lê uma linha e pode retornar null no fim da entrada. int.TryParse informa se a conversão deu certo. Use o valor de saída somente depois de verificar o booleano.",
        [
          "Digite Ana e depois 35, cada um em uma linha.",
          "Repita com a palavra trinta no lugar do número.",
          "Localize o bloco em que minutos pode ser usado como dado validado."
        ],
        "Exemplo.cs",
        "#:property PublishAot=false\n#:property UseAppHost=false\n\nConsole.WriteLine(\"Qual é seu nome?\");\nstring nome = Console.ReadLine()?.Trim() ?? \"\";\nConsole.WriteLine(\"Quantos minutos você estudou?\");\n\nif (int.TryParse(Console.ReadLine(), out int minutos) && minutos > 0)\n    Console.WriteLine($\"{nome} estudou {minutos} minutos.\");\nelse\n    Console.WriteLine(\"Informe um número inteiro positivo.\");",
        "Aceite somente entre 1 e 180 minutos.",
        "Adicione && minutos <= 180 e ajuste a mensagem de erro.",
        "Qual é seu nome?\nQuantos minutos você estudou?\nAna estudou 35 minutos."
      ]
    ]
  ],
  [
    "Decisões, laços e métodos",
    "Iniciante",
    "Implemente regras e organize trechos reutilizáveis.",
    "▤",
    [
      [
        "Condições e switch",
        "if avalia uma condição. else cobre o outro caminho. Uma expressão switch escolhe um resultado conforme um valor. O padrão _ cobre o restante dos casos.",
        [
          "Altere emprestado de false para true e compare a primeira saída.",
          "Teste as opções 1, 2 e 9 no switch.",
          "Identifique o valor entregue ao cair no padrão _."
        ],
        "Exemplo.cs",
        "#:property PublishAot=false\n#:property UseAppHost=false\n\nbool emprestado = false;\nif (emprestado)\n    Console.WriteLine(\"Livro emprestado\");\nelse\n    Console.WriteLine(\"Livro disponível\");\n\nint opcao = 2;\nstring comando = opcao switch\n{\n    1 => \"Listar\",\n    2 => \"Emprestar\",\n    _ => \"Sair\"\n};\nConsole.WriteLine(comando);",
        "Inclua a opção 3 para devolver um livro.",
        "Adicione 3 => \"Devolver\", antes do padrão _ e execute com opcao = 3.",
        "Livro disponível\nEmprestar"
      ],
      [
        "Arrays, for e foreach",
        "Um array tem tamanho fixo e índices que começam em zero. foreach percorre os elementos. Use for quando precisar do índice e da condição de parada.",
        [
          "Acompanhe a soma com foreach.",
          "Entenda por que a condição usa i < paginas.Length.",
          "Acrescente outro valor ao array e compare o total."
        ],
        "Exemplo.cs",
        "#:property PublishAot=false\n#:property UseAppHost=false\n\nint[] paginas = [25, 15, 30];\nint total = 0;\nforeach (int quantidade in paginas)\n    total += quantidade;\n\nfor (int i = 0; i < paginas.Length; i++)\n    Console.WriteLine($\"Dia {i + 1}: {paginas[i]} páginas\");\n\nConsole.WriteLine($\"Total: {total}\");",
        "Mostre somente os dias com pelo menos 20 páginas.",
        "Use if (paginas[i] >= 20) antes do Console.WriteLine dentro do for.",
        "Dia 1: 25 páginas\nDia 2: 15 páginas\nDia 3: 30 páginas\nTotal: 70"
      ],
      [
        "Métodos, parâmetros e retorno",
        "Um método reúne uma operação que pode ser chamada várias vezes. Declare o tipo de retorno e use return para entregar o resultado. Um argumento nomeado pode tornar a chamada mais clara.",
        [
          "Observe os dois parâmetros na assinatura de PodeRenovar.",
          "Compare uma chamada antes e outra no limite de renovações.",
          "Troque o limite padrão e veja qual chamada muda."
        ],
        "Exemplo.cs",
        "#:property PublishAot=false\n#:property UseAppHost=false\n\nConsole.WriteLine(PodeRenovar(1));\nConsole.WriteLine(PodeRenovar(2));\nConsole.WriteLine(PodeRenovar(2, limite: 3));\n\nstatic bool PodeRenovar(int feitas, int limite = 2)\n{\n    return feitas >= 0 && feitas < limite;\n}",
        "Acrescente uma chamada em que feitas é -1. Qual é o resultado?",
        "O retorno é False porque a condição feitas >= 0 falha.",
        "True\nFalse\nTrue"
      ]
    ]
  ],
  [
    "Objetos e coleções",
    "Intermediário",
    "Modele livros e selecione estruturas para guardar dados.",
    "◇",
    [
      [
        "Classes, propriedades e construtores",
        "Um construtor prepara a instância. A propriedade Titulo pode ser lida externamente. O private set de Emprestado mantém a alteração sob controle da classe.",
        [
          "Crie dois livros com títulos diferentes.",
          "Empreste apenas o primeiro.",
          "Compare os estados das duas instâncias."
        ],
        "Exemplo.cs",
        "#:property PublishAot=false\n#:property UseAppHost=false\n\nvar primeiro = new Livro(\"Classes na prática\");\nvar segundo = new Livro(\"Coleções no .NET\");\nprimeiro.Emprestar();\n\nConsole.WriteLine($\"{primeiro.Titulo}: {primeiro.Emprestado}\");\nConsole.WriteLine($\"{segundo.Titulo}: {segundo.Emprestado}\");\n\nclass Livro\n{\n    public string Titulo { get; }\n    public bool Emprestado { get; private set; }\n\n    public Livro(string titulo) => Titulo = titulo;\n\n    public void Emprestar() => Emprestado = true;\n}",
        "Implemente Devolver para voltar ao estado disponível.",
        "Adicione public void Devolver() => Emprestado = false; e faça uma nova leitura de Emprestado.",
        "Classes na prática: True\nColeções no .NET: False"
      ],
      [
        "Interfaces, records e composição",
        "Uma interface define operações compartilhadas. Um record é útil para representar dados com igualdade baseada no valor. A biblioteca pode guardar materiais que se descrevem de maneiras diferentes.",
        [
          "Identifique o método exigido pela interface.",
          "Veja como o foreach chama Descrever em cada tipo.",
          "Acrescente mais um Livro sem alterar o laço."
        ],
        "Exemplo.cs",
        "#:property PublishAot=false\n#:property UseAppHost=false\n\nIMaterial[] materiais =\n[\n    new Livro(\"C# na prática\", 80),\n    new Video(\"Introdução ao .NET\", 15)\n];\n\nforeach (IMaterial material in materiais)\n    Console.WriteLine(material.Descrever());\n\ninterface IMaterial\n{\n    string Descrever();\n}\n\nrecord Livro(string Titulo, int Paginas) : IMaterial\n{\n    public string Descrever() => $\"{Titulo} · {Paginas} páginas\";\n}\n\nrecord Video(string Titulo, int Minutos) : IMaterial\n{\n    public string Descrever() => $\"{Titulo} · {Minutos} minutos\";\n}",
        "Adicione um tipo Artigo que mostre título e autoria.",
        "Crie record Artigo(string Titulo, string Autor) : IMaterial e implemente Descrever().",
        "C# na prática · 80 páginas\nIntrodução ao .NET · 15 minutos"
      ],
      [
        "List, Dictionary e HashSet",
        "List mantém uma sequência redimensionável. Dictionary liga chaves a valores. HashSet elimina duplicatas e permite consultar se um item pertence ao conjunto.",
        [
          "Compare o tamanho da lista com o total de IDs únicos.",
          "Veja como TryGetValue devolve o livro quando a chave existe.",
          "Troque a busca para o ID 999 e observe o resultado."
        ],
        "Exemplo.cs",
        "#:property PublishAot=false\n#:property UseAppHost=false\n\nvar ids = new List<int> { 10, 20, 10 };\nvar unicos = new HashSet<int>(ids);\nvar porId = new Dictionary<int, string>\n{\n    [10] = \"C# na prática\",\n    [20] = \"Introdução ao .NET\"\n};\n\nConsole.WriteLine($\"{ids.Count} registros, {unicos.Count} IDs únicos\");\nConsole.WriteLine(porId.TryGetValue(20, out string? titulo) ? titulo : \"Não encontrado.\");",
        "O que acontece ao usar porId[20] = \"Novo título\"?",
        "O valor da chave 20 é atualizado. O dicionário mantém duas chaves.",
        "3 registros, 2 IDs únicos\nIntrodução ao .NET"
      ]
    ]
  ],
  [
    "LINQ, erros e arquivos",
    "Intermediário",
    "Transforme dados, proteja regras e grave um catálogo.",
    "◎",
    [
      [
        "Consultas com LINQ",
        "Where filtra itens. OrderBy ordena por uma chave. Select projeta cada item para o valor que será exibido. ToList materializa o resultado da sequência.",
        [
          "Identifique os registros que passam pelo filtro de disponibilidade.",
          "Compare a ordenação por ID com a ordem de entrada.",
          "Mude o filtro para mostrar os emprestados."
        ],
        "Exemplo.cs",
        "#:property PublishAot=false\n#:property UseAppHost=false\n\nvar livros = new List<Livro>\n{\n    new(3, \"C# e arquivos\", false),\n    new(1, \"C# na prática\", false),\n    new(2, \"LINQ\", true)\n};\n\nvar disponiveis = livros\n    .Where(livro => !livro.Emprestado)\n    .OrderBy(livro => livro.Id)\n    .Select(livro => livro.Titulo)\n    .ToList();\n\nConsole.WriteLine(string.Join(\", \", disponiveis));\n\nrecord Livro(int Id, string Titulo, bool Emprestado);",
        "Como obter somente a quantidade de livros disponíveis?",
        "Use livros.Count(livro => !livro.Emprestado). O resultado é 2.",
        "C# na prática, C# e arquivos"
      ],
      [
        "Exceções e validação",
        "Use exceções para sinalizar falhas que impedem uma operação. catch trata uma exceção específica. Escolha casos válidos e inválidos para verificar a regra.",
        [
          "Observe quando ValidarTitulo devolve um texto normalizado.",
          "Teste uma entrada feita só de espaços.",
          "Adicione um título maior e confira o comportamento."
        ],
        "Exemplo.cs",
        "#:property PublishAot=false\n#:property UseAppHost=false\n\nforeach (string entrada in new[] { \"  C# na prática  \", \" \" })\n{\n    try\n    {\n        Console.WriteLine(ValidarTitulo(entrada));\n    }\n    catch (ArgumentException erro)\n    {\n        Console.WriteLine(erro.Message);\n    }\n}\n\nstatic string ValidarTitulo(string titulo)\n{\n    titulo = titulo.Trim();\n    if (titulo.Length == 0)\n        throw new ArgumentException(\"Título obrigatório.\");\n    return titulo;\n}",
        "Limite o título a 100 caracteres depois de retirar os espaços externos.",
        "Acrescente um if (titulo.Length > 100) com uma mensagem específica.",
        "C# na prática\nTítulo obrigatório."
      ],
      [
        "Arquivo JSON com System.Text.Json",
        "Serialização converte objetos em texto JSON. Desserialização reconstrói os objetos. O exemplo grava num arquivo temporário e depois verifica se os dados são recuperados.",
        [
          "Identifique o tipo Livro nos dois sentidos.",
          "Confira onde a lista é transformada em JSON e de volta em objetos.",
          "Observe que o arquivo temporário é removido depois da leitura."
        ],
        "Exemplo.cs",
        "#:property PublishAot=false\n#:property UseAppHost=false\n\nusing System.Text.Json;\n\nstring caminho = Path.GetTempFileName();\ntry\n{\n    var livros = new List<Livro> { new(1, \"Introdução ao C#\", false) };\n    File.WriteAllText(caminho, JsonSerializer.Serialize(livros));\n    var lidos = JsonSerializer.Deserialize<List<Livro>>(File.ReadAllText(caminho))\n        ?? throw new InvalidDataException(\"Catálogo vazio.\");\n    Console.WriteLine(lidos[0].Titulo);\n}\nfinally\n{\n    File.Delete(caminho);\n}\n\nrecord Livro(int Id, string Titulo, bool Emprestado);",
        "Acrescente outro livro e exiba todos os títulos recuperados.",
        "Adicione o segundo item à lista e use foreach sobre lidos.",
        "Introdução ao C#"
      ]
    ]
  ],
  [
    "C# moderno e qualidade",
    "Avançado",
    "Use assincronia, padrões e verificações automatizadas.",
    "⇄",
    [
      [
        "Async, await e Task",
        "await aguarda o resultado de uma operação assíncrona. Task<T> representa um resultado que ficará disponível depois. As operações com arquivos têm versões assíncronas.",
        [
          "Identifique as chamadas WriteAllTextAsync e ReadAllTextAsync.",
          "Compare a ordem das duas linhas de saída.",
          "Altere o conteúdo gravado e confirme que a leitura devolve a versão nova."
        ],
        "Exemplo.cs",
        "#:property PublishAot=false\n#:property UseAppHost=false\n\nstring caminho = Path.GetTempFileName();\ntry\n{\n    await File.WriteAllTextAsync(caminho, \"Leitura concluída.\");\n    string texto = await LerAsync(caminho);\n    Console.WriteLine(\"Arquivo pronto\");\n    Console.WriteLine(texto);\n}\nfinally\n{\n    File.Delete(caminho);\n}\n\nstatic Task<string> LerAsync(string caminho) => File.ReadAllTextAsync(caminho);",
        "Por que o primeiro await fica antes da leitura?",
        "A gravação precisa terminar antes de abrir o mesmo arquivo para leitura.",
        "Arquivo pronto\nLeitura concluída."
      ],
      [
        "Padrões e tratamento de nulos",
        "Uma expressão switch pode testar propriedades de um objeto e escolher uma resposta. O tipo Livro? indica que a referência pode ser nula. O padrão null trata esse caso explicitamente.",
        [
          "Compare os resultados de livro nulo, emprestado e disponível.",
          "Localize o padrão que verifica a propriedade Emprestado.",
          "Observe o papel do padrão _."
        ],
        "Exemplo.cs",
        "#:property PublishAot=false\n#:property UseAppHost=false\n\nConsole.WriteLine(Estado(null));\nConsole.WriteLine(Estado(new Livro(\"C# na prática\", true)));\nConsole.WriteLine(Estado(new Livro(\"Coleções\", false)));\n\nstatic string Estado(Livro? livro) => livro switch\n{\n    null => \"Não encontrado\",\n    { Emprestado: true } => \"Emprestado\",\n    _ => \"Disponível\"\n};\n\nrecord Livro(string Titulo, bool Emprestado);",
        "Acrescente um caso para títulos vazios, antes da regra de empréstimo.",
        "Use { Titulo: \"\" } => \"Título inválido\", para reconhecer a string vazia.",
        "Não encontrado\nEmprestado\nDisponível"
      ],
      [
        "Verifique regras com casos de teste",
        "Uma verificação compara a saída observada com um resultado esperado. Inclua valores no limite, valores fora do limite e repita os testes depois de mudar a regra.",
        [
          "Execute e confira os três cenários.",
          "Substitua < por <= em PodeEmprestar e veja qual teste acusa erro.",
          "Corrija a regra e adicione um caso para valores negativos."
        ],
        "Exemplo.cs",
        "#:property PublishAot=false\n#:property UseAppHost=false\n\nVerificar(PodeEmprestar(0), \"Primeiro empréstimo\");\nVerificar(PodeEmprestar(2), \"Ainda abaixo do limite\");\nVerificar(!PodeEmprestar(3), \"Limite atingido\");\n\nstatic bool PodeEmprestar(int ativos) => ativos >= 0 && ativos < 3;\n\nstatic void Verificar(bool condicao, string descricao)\n{\n    if (!condicao) throw new InvalidOperationException($\"Falhou: {descricao}\");\n    Console.WriteLine($\"OK · {descricao}\");\n}",
        "Como verificar que -1 é inválido?",
        "Use Verificar(!PodeEmprestar(-1), \"Quantidade inválida\").",
        "OK · Primeiro empréstimo\nOK · Ainda abaixo do limite\nOK · Limite atingido"
      ]
    ]
  ],
  [
    "Projeto final",
    "Avançado",
    "Crie uma biblioteca de terminal com persistência e testes.",
    "▱",
    [
      [
        "Modele o catálogo e o empréstimo",
        "O record Livro representa cada estado de um livro. O ID identifica o registro. Uma expressão with cria um novo valor com o estado atualizado, mantendo os outros campos.",
        [
          "Compare o valor original com o novo valor emprestado.",
          "Observe o ID e o título nas duas versões.",
          "Simule a devolução criando uma terceira versão."
        ],
        "Exemplo.cs",
        "#:property PublishAot=false\n#:property UseAppHost=false\n\nvar original = new Livro(1, \"C# na prática\", false);\nvar emprestado = original with { Emprestado = true };\n\nConsole.WriteLine($\"{original.Id} · {original.Emprestado}\");\nConsole.WriteLine($\"{emprestado.Id} · {emprestado.Emprestado}\");\n\nrecord Livro(int Id, string Titulo, bool Emprestado);",
        "Crie a variável devolvido a partir de emprestado.",
        "Use var devolvido = emprestado with { Emprestado = false };",
        "1 · False\n1 · True"
      ],
      [
        "Execute a biblioteca pelo terminal",
        "O catálogo cria, lista, empresta e devolve livros. O programa guarda o estado num arquivo biblioteca.json. A opção --arquivo, antes do comando, escolhe um arquivo diferente.",
        [
          "Baixe Biblioteca.cs e rode dotnet run --file Biblioteca.cs -- --help.",
          "Cadastre um livro com dotnet run --file Biblioteca.cs -- adicionar \"C# na prática\".",
          "Em uma biblioteca nova, rode dotnet run --file Biblioteca.cs -- emprestar 1 e depois dotnet run --file Biblioteca.cs -- listar."
        ],
        "Biblioteca.cs",
        "#:property PublishAot=false\n#:property UseAppHost=false\n\nusing System.Text.Json;\n\nreturn App.Executar(args);\n\nrecord Livro(int Id, string Titulo, bool Emprestado);\n\nsealed class Catalogo\n{\n    private readonly string _caminho;\n    private readonly List<Livro> _livros;\n\n    public Catalogo(string caminho)\n    {\n        _caminho = Path.GetFullPath(caminho);\n        _livros = Carregar(_caminho);\n    }\n\n    public IReadOnlyList<Livro> Listar(bool somenteDisponiveis = false) =>\n        _livros.Where(livro => !somenteDisponiveis || !livro.Emprestado).ToArray();\n\n    public Livro Adicionar(string titulo)\n    {\n        titulo = titulo.Trim();\n        if (titulo.Length == 0)\n            throw new ArgumentException(\"Informe o título do livro.\");\n\n        int ultimo = _livros.Select(livro => livro.Id).DefaultIfEmpty(0).Max();\n        if (ultimo == int.MaxValue)\n            throw new InvalidOperationException(\"Limite de identificadores atingido.\");\n\n        var livro = new Livro(ultimo + 1, titulo, false);\n        var novos = new List<Livro>(_livros) { livro };\n        Atualizar(novos);\n        return livro;\n    }\n\n    public Livro AlterarEmprestimo(int id, bool emprestado)\n    {\n        int indice = _livros.FindIndex(livro => livro.Id == id);\n        if (indice < 0)\n            throw new ArgumentException(\"Livro não encontrado.\");\n\n        Livro atual = _livros[indice];\n        if (atual.Emprestado == emprestado)\n            throw new InvalidOperationException(emprestado\n                ? \"O livro já está emprestado.\" : \"O livro já está disponível.\");\n\n        var novos = new List<Livro>(_livros);\n        Livro alterado = atual with { Emprestado = emprestado };\n        novos[indice] = alterado;\n        Atualizar(novos);\n        return alterado;\n    }\n\n    private static List<Livro> Carregar(string caminho)\n    {\n        List<Livro>? livros;\n        try\n        {\n            livros = JsonSerializer.Deserialize<List<Livro>>(File.ReadAllText(caminho));\n        }\n        catch (FileNotFoundException)\n        {\n            return [];\n        }\n\n        if (livros is null ||\n            livros.Any(l => l is null || l.Id < 1 || string.IsNullOrWhiteSpace(l.Titulo)) ||\n            livros.Select(l => l.Id).Distinct().Count() != livros.Count)\n        {\n            throw new JsonException(\"O arquivo contém registros inválidos.\");\n        }\n        return livros;\n    }\n\n    private void Atualizar(List<Livro> novos)\n    {\n        var opcoes = new JsonSerializerOptions { WriteIndented = true };\n        string temporario = Path.Combine(Path.GetDirectoryName(_caminho)!, Path.GetRandomFileName());\n        bool criado = false;\n        try\n        {\n            using (var arquivo = new FileStream(temporario, FileMode.CreateNew))\n            {\n                criado = true;\n                JsonSerializer.Serialize(arquivo, novos, opcoes);\n            }\n\n            File.Move(temporario, _caminho, overwrite: true);\n        }\n        finally\n        {\n            if (criado) File.Delete(temporario);\n        }\n\n        _livros.Clear();\n        _livros.AddRange(novos);\n    }\n}\n\nstatic class App\n{\n    public static int Executar(string[] args)\n    {\n        if (args.Length == 0 || args is [\"--help\"])\n        {\n            Console.WriteLine(\"Comandos: adicionar \\\"Título\\\", listar [--disponiveis], emprestar ID, devolver ID, testar.\");\n            Console.WriteLine(\"Opção: coloque --arquivo caminho.json antes do comando.\");\n            return 0;\n        }\n\n        try\n        {\n            string caminho = \"biblioteca.json\";\n            if (args is [\"--arquivo\", string arquivo, .. var restantes])\n            {\n                caminho = arquivo;\n                args = restantes;\n            }\n\n            if (args is [\"testar\"])\n            {\n                Testar();\n                return 0;\n            }\n\n            var catalogo = new Catalogo(caminho);\n            switch (args)\n            {\n                case [\"adicionar\", string titulo]:\n                    Livro novo = catalogo.Adicionar(titulo);\n                    Console.WriteLine($\"Adicionado: {novo.Id} · {novo.Titulo}\");\n                    break;\n                case [\"listar\"]:\n                case [\"listar\", \"--disponiveis\"]:\n                    var livros = catalogo.Listar(args.Length == 2);\n                    if (livros.Count == 0) Console.WriteLine(\"Nenhum livro encontrado.\");\n                    foreach (Livro livro in livros)\n                    {\n                        string estado = livro.Emprestado ? \"emprestado\" : \"disponível\";\n                        Console.WriteLine($\"{livro.Id} · {livro.Titulo} · {estado}\");\n                    }\n                    break;\n                case [\"emprestar\", string texto] when int.TryParse(texto, out int emprestimo):\n                    catalogo.AlterarEmprestimo(emprestimo, true);\n                    Console.WriteLine($\"Livro {emprestimo} emprestado.\");\n                    break;\n                case [\"devolver\", string texto] when int.TryParse(texto, out int devolucao):\n                    catalogo.AlterarEmprestimo(devolucao, false);\n                    Console.WriteLine($\"Livro {devolucao} devolvido.\");\n                    break;\n                default:\n                    Console.Error.WriteLine(\"Comando ou argumentos inválidos. Use --help.\");\n                    return 1;\n            }\n            return 0;\n        }\n        catch (Exception erro) when (erro is ArgumentException or InvalidOperationException\n                                      or IOException or UnauthorizedAccessException or JsonException)\n        {\n            Console.Error.WriteLine($\"Erro: {erro.Message}\");\n            return 1;\n        }\n    }\n\n    private static void Testar()\n    {\n        string pasta = Directory.CreateTempSubdirectory(\"biblioteca-\").FullName;\n        string caminho = Path.Combine(pasta, \"teste.json\");\n        try\n        {\n            var catalogo = new Catalogo(caminho);\n            Verificar(catalogo.Listar().Count == 0, \"Catálogo começa vazio\");\n            Livro livro = catalogo.Adicionar(\"Introdução ao C#\");\n            Verificar(catalogo.Listar(true).Count == 1, \"Novo livro disponível\");\n            catalogo.AlterarEmprestimo(livro.Id, true);\n            Verificar(catalogo.Listar(true).Count == 0, \"Empréstimo muda disponibilidade\");\n\n            var reaberto = new Catalogo(caminho);\n            Verificar(reaberto.Listar().Single().Emprestado, \"Empréstimo preservado no arquivo\");\n            reaberto.AlterarEmprestimo(livro.Id, false);\n            Verificar(reaberto.Listar(true).Count == 1, \"Devolução restaura disponibilidade\");\n\n            bool rejeitou = false;\n            try { reaberto.Adicionar(\" \"); }\n            catch (ArgumentException) { rejeitou = true; }\n            Verificar(rejeitou && reaberto.Listar().Count == 1, \"Título vazio rejeitado\");\n        }\n        finally\n        {\n            File.Delete(caminho);\n            Directory.Delete(pasta);\n        }\n    }\n\n    private static void Verificar(bool condicao, string teste)\n    {\n        if (!condicao) throw new InvalidOperationException($\"Falhou: {teste}\");\n        Console.WriteLine($\"OK · {teste}\");\n    }\n}",
        "Devolva o livro 1 e confira sua disponibilidade.",
        "Rode dotnet run --file Biblioteca.cs -- devolver 1. A listagem deve mostrar disponível.",
        "1 · C# na prática · emprestado"
      ],
      [
        "Teste, reabra e melhore o projeto",
        "O comando testar cria um catálogo temporário e verifica os estados de cadastro, empréstimo e devolução. Uma nova instância lê o arquivo de volta para comprovar a persistência.",
        [
          "Baixe Biblioteca.cs. Em seguida rode dotnet run --file Biblioteca.cs -- testar.",
          "Localize o trecho que cria a instância reaberto e veja qual estado ela recupera.",
          "Experimente emprestar um ID ausente no modo normal. O programa deve informar o erro sem alterar o catálogo."
        ],
        "Biblioteca.cs",
        "#:property PublishAot=false\n#:property UseAppHost=false\n\nusing System.Text.Json;\n\nreturn App.Executar(args);\n\nrecord Livro(int Id, string Titulo, bool Emprestado);\n\nsealed class Catalogo\n{\n    private readonly string _caminho;\n    private readonly List<Livro> _livros;\n\n    public Catalogo(string caminho)\n    {\n        _caminho = Path.GetFullPath(caminho);\n        _livros = Carregar(_caminho);\n    }\n\n    public IReadOnlyList<Livro> Listar(bool somenteDisponiveis = false) =>\n        _livros.Where(livro => !somenteDisponiveis || !livro.Emprestado).ToArray();\n\n    public Livro Adicionar(string titulo)\n    {\n        titulo = titulo.Trim();\n        if (titulo.Length == 0)\n            throw new ArgumentException(\"Informe o título do livro.\");\n\n        int ultimo = _livros.Select(livro => livro.Id).DefaultIfEmpty(0).Max();\n        if (ultimo == int.MaxValue)\n            throw new InvalidOperationException(\"Limite de identificadores atingido.\");\n\n        var livro = new Livro(ultimo + 1, titulo, false);\n        var novos = new List<Livro>(_livros) { livro };\n        Atualizar(novos);\n        return livro;\n    }\n\n    public Livro AlterarEmprestimo(int id, bool emprestado)\n    {\n        int indice = _livros.FindIndex(livro => livro.Id == id);\n        if (indice < 0)\n            throw new ArgumentException(\"Livro não encontrado.\");\n\n        Livro atual = _livros[indice];\n        if (atual.Emprestado == emprestado)\n            throw new InvalidOperationException(emprestado\n                ? \"O livro já está emprestado.\" : \"O livro já está disponível.\");\n\n        var novos = new List<Livro>(_livros);\n        Livro alterado = atual with { Emprestado = emprestado };\n        novos[indice] = alterado;\n        Atualizar(novos);\n        return alterado;\n    }\n\n    private static List<Livro> Carregar(string caminho)\n    {\n        List<Livro>? livros;\n        try\n        {\n            livros = JsonSerializer.Deserialize<List<Livro>>(File.ReadAllText(caminho));\n        }\n        catch (FileNotFoundException)\n        {\n            return [];\n        }\n\n        if (livros is null ||\n            livros.Any(l => l is null || l.Id < 1 || string.IsNullOrWhiteSpace(l.Titulo)) ||\n            livros.Select(l => l.Id).Distinct().Count() != livros.Count)\n        {\n            throw new JsonException(\"O arquivo contém registros inválidos.\");\n        }\n        return livros;\n    }\n\n    private void Atualizar(List<Livro> novos)\n    {\n        var opcoes = new JsonSerializerOptions { WriteIndented = true };\n        string temporario = Path.Combine(Path.GetDirectoryName(_caminho)!, Path.GetRandomFileName());\n        bool criado = false;\n        try\n        {\n            using (var arquivo = new FileStream(temporario, FileMode.CreateNew))\n            {\n                criado = true;\n                JsonSerializer.Serialize(arquivo, novos, opcoes);\n            }\n\n            File.Move(temporario, _caminho, overwrite: true);\n        }\n        finally\n        {\n            if (criado) File.Delete(temporario);\n        }\n\n        _livros.Clear();\n        _livros.AddRange(novos);\n    }\n}\n\nstatic class App\n{\n    public static int Executar(string[] args)\n    {\n        if (args.Length == 0 || args is [\"--help\"])\n        {\n            Console.WriteLine(\"Comandos: adicionar \\\"Título\\\", listar [--disponiveis], emprestar ID, devolver ID, testar.\");\n            Console.WriteLine(\"Opção: coloque --arquivo caminho.json antes do comando.\");\n            return 0;\n        }\n\n        try\n        {\n            string caminho = \"biblioteca.json\";\n            if (args is [\"--arquivo\", string arquivo, .. var restantes])\n            {\n                caminho = arquivo;\n                args = restantes;\n            }\n\n            if (args is [\"testar\"])\n            {\n                Testar();\n                return 0;\n            }\n\n            var catalogo = new Catalogo(caminho);\n            switch (args)\n            {\n                case [\"adicionar\", string titulo]:\n                    Livro novo = catalogo.Adicionar(titulo);\n                    Console.WriteLine($\"Adicionado: {novo.Id} · {novo.Titulo}\");\n                    break;\n                case [\"listar\"]:\n                case [\"listar\", \"--disponiveis\"]:\n                    var livros = catalogo.Listar(args.Length == 2);\n                    if (livros.Count == 0) Console.WriteLine(\"Nenhum livro encontrado.\");\n                    foreach (Livro livro in livros)\n                    {\n                        string estado = livro.Emprestado ? \"emprestado\" : \"disponível\";\n                        Console.WriteLine($\"{livro.Id} · {livro.Titulo} · {estado}\");\n                    }\n                    break;\n                case [\"emprestar\", string texto] when int.TryParse(texto, out int emprestimo):\n                    catalogo.AlterarEmprestimo(emprestimo, true);\n                    Console.WriteLine($\"Livro {emprestimo} emprestado.\");\n                    break;\n                case [\"devolver\", string texto] when int.TryParse(texto, out int devolucao):\n                    catalogo.AlterarEmprestimo(devolucao, false);\n                    Console.WriteLine($\"Livro {devolucao} devolvido.\");\n                    break;\n                default:\n                    Console.Error.WriteLine(\"Comando ou argumentos inválidos. Use --help.\");\n                    return 1;\n            }\n            return 0;\n        }\n        catch (Exception erro) when (erro is ArgumentException or InvalidOperationException\n                                      or IOException or UnauthorizedAccessException or JsonException)\n        {\n            Console.Error.WriteLine($\"Erro: {erro.Message}\");\n            return 1;\n        }\n    }\n\n    private static void Testar()\n    {\n        string pasta = Directory.CreateTempSubdirectory(\"biblioteca-\").FullName;\n        string caminho = Path.Combine(pasta, \"teste.json\");\n        try\n        {\n            var catalogo = new Catalogo(caminho);\n            Verificar(catalogo.Listar().Count == 0, \"Catálogo começa vazio\");\n            Livro livro = catalogo.Adicionar(\"Introdução ao C#\");\n            Verificar(catalogo.Listar(true).Count == 1, \"Novo livro disponível\");\n            catalogo.AlterarEmprestimo(livro.Id, true);\n            Verificar(catalogo.Listar(true).Count == 0, \"Empréstimo muda disponibilidade\");\n\n            var reaberto = new Catalogo(caminho);\n            Verificar(reaberto.Listar().Single().Emprestado, \"Empréstimo preservado no arquivo\");\n            reaberto.AlterarEmprestimo(livro.Id, false);\n            Verificar(reaberto.Listar(true).Count == 1, \"Devolução restaura disponibilidade\");\n\n            bool rejeitou = false;\n            try { reaberto.Adicionar(\" \"); }\n            catch (ArgumentException) { rejeitou = true; }\n            Verificar(rejeitou && reaberto.Listar().Count == 1, \"Título vazio rejeitado\");\n        }\n        finally\n        {\n            File.Delete(caminho);\n            Directory.Delete(pasta);\n        }\n    }\n\n    private static void Verificar(bool condicao, string teste)\n    {\n        if (!condicao) throw new InvalidOperationException($\"Falhou: {teste}\");\n        Console.WriteLine($\"OK · {teste}\");\n    }\n}",
        "Acrescente uma verificação de tentativa de empréstimo repetido.",
        "No método Testar, depois do primeiro empréstimo, chame AlterarEmprestimo de novo, capture InvalidOperationException e verifique que o estado continua emprestado.",
        "OK · Catálogo começa vazio\nOK · Novo livro disponível\nOK · Empréstimo muda disponibilidade\nOK · Empréstimo preservado no arquivo\nOK · Devolução restaura disponibilidade\nOK · Título vazio rejeitado"
      ]
    ]
  ]
];
