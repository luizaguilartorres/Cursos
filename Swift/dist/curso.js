const course = [
  [
    "Primeiros passos com Swift",
    "Fundamentos",
    "Escreva programas e tome decisões com tipos claros.",
    [
      [
        "Seu primeiro programa Swift",
        "Swift permite escrever instruções diretamente no nível superior de um arquivo. let guarda um valor fixo e print mostra a saída.",
        [
          "No Mac, abra um terminal com as ferramentas do Xcode ou use o Swift no seu ambiente.",
          "Salve o exemplo como exemplo.swift e rode swift exemplo.swift.",
          "Troque o assunto e confira a mensagem."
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
          "Execute com 25 minutos.",
          "Teste 0 e 60.",
          "Descubra em qual caso entra exatamente 59."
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
          "Identifique os dois argumentos.",
          "Teste um valor no limite.",
          "Altere a regra mantendo a mesma assinatura."
        ],
        "Swift",
        "func cabe(_ minutos: Int, limite: Int = 60) -> Bool {\n    (1...limite).contains(minutos)\n}\n\nprint(cabe(45))\nprint(cabe(45, limite: 30))",
        "Que ajuste evita um intervalo inválido com limite zero?",
        "Teste limite > 0 antes de avaliar (1...limite)."
      ]
    ]
  ],
  [
    "Modelagem e regras em Swift",
    "Fundamentos",
    "Modele dados, trate optionals e trabalhe com listas.",
    [
      [
        "Optionals e guard",
        "Int? representa um número ou nil. guard permite encerrar cedo quando a entrada não satisfaz a condição.",
        [
          "Execute com 25 e com texto.",
          "Veja por que 900 não passa.",
          "Troque a faixa e rode novamente."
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
          "Identifique a sessão original e a cópia.",
          "Mude a duração da cópia.",
          "Confira as duas saídas."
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
          "Some 20, 35 e 15 à mão.",
          "Compare a soma com reduce.",
          "Altere uma sessão e confira o total."
        ],
        "Swift",
        "let minutos = [20, 35, 15]\nlet total = minutos.reduce(0, +)\nlet porMateria = [\"Swift\": 35, \"SQL\": 20]\nprint(total)\nprint(porMateria[\"Swift\", default: 0])",
        "Some também uma sessão de 10 minutos.",
        "Acrescente 10 ao array. O total passa a 80."
      ]
    ]
  ],
  [
    "iOS com SwiftUI",
    "iOS",
    "Monte telas com View, estado e navegação.",
    [
      [
        "Crie o projeto no Xcode",
        "O modelo iOS App fornece a entrada da aplicação. SwiftUI descreve a tela com estruturas que implementam View.",
        [
          "No Mac, crie um projeto iOS App com interface SwiftUI.",
          "Abra ContentView.swift no editor.",
          "Execute no simulador de iPhone ou em um iPhone configurado."
        ],
        "SwiftUI",
        "import SwiftUI\n\nstruct ContentView: View {\n    var body: some View {\n        Text(\"Sessões de estudo\")\n    }\n}",
        "Qual propriedade descreve o que será exibido?",
        "body descreve a árvore de views."
      ],
      [
        "@State, Binding e campos",
        "@State guarda o estado local da tela. O prefixo $ passa um binding para que outro componente possa ler e editar esse estado.",
        [
          "Ache o estado materia em ContentView.",
          "Compare materia com $materia.",
          "Digite no campo e observe as mudanças."
        ],
        "SwiftUI · trecho",
        "@State private var materia = \"\"\n\nvar body: some View {\n    TextField(\"Matéria\", text: $materia)\n}",
        "Por que TextField recebe $materia?",
        "Ele precisa de um vínculo para escrever as alterações na variável de estado."
      ],
      [
        "List, NavigationStack e foco",
        "NavigationStack organiza a navegação. List apresenta conteúdo rolável. @FocusState ajuda a controlar o foco de campos e o teclado.",
        [
          "Cadastre sessões até a lista rolar.",
          "Toque no campo de minutos para conferir o teclado.",
          "Veja onde a função adicionar limpa o foco."
        ],
        "SwiftUI · trecho",
        "NavigationStack {\n    List(sessoes) { sessao in\n        Text(sessao.materia)\n    }\n    .navigationTitle(\"Sessões de estudo\")\n}",
        "Qual propriedade ajuda a identificar cada linha?",
        "O id definido pelo tipo que implementa Identifiable."
      ]
    ]
  ],
  [
    "Arquitetura e qualidade iOS",
    "iOS",
    "Teste regras e planeje persistência e tarefas assíncronas.",
    [
      [
        "Estado de tela e estado persistente",
        "@State acompanha a vida da tela. Dados que precisam reaparecer depois de reiniciar precisam de armazenamento. SwiftData é uma opção para modelos persistentes em versões compatíveis.",
        [
          "Identifique o array de sessões em @State.",
          "Feche o app e veja a diferença ao abrir novamente.",
          "Planeje onde gravar o histórico."
        ],
        "Fluxo de dados",
        "Entrada → validação → @State → tela\nHistórico permanente → armazenamento local",
        "Por que o histórico some quando o processo é encerrado?",
        "O array do exemplo fica apenas na memória."
      ],
      [
        "async, await e erros",
        "Uma função async pode suspender durante uma operação. try await combina espera com tratamento de erros em uma função que pode lançar.",
        [
          "Distinga uma consulta remota de uma soma em memória.",
          "Modele estados carregando, resultado e falha.",
          "Veja como o catch permite mostrar um erro na interface."
        ],
        "Swift · trecho",
        "do {\n    let sessoes = try await carregarSessoes()\n    print(sessoes.count)\n} catch {\n    print(\"Não foi possível carregar.\")\n}",
        "A chamada deve sempre atualizar a tela após a pessoa voltar?",
        "Vincule a tarefa à tela ou trate cancelamento para evitar trabalho e atualizações desnecessários."
      ],
      [
        "Valide regras e experiência",
        "Use casos no limite para confirmar a validação. Confira rótulos, VoiceOver, teclado e texto ampliado em iPhone ou simulador.",
        [
          "Teste 1, 600, 0 e 601.",
          "Cadastre 20 e 35 minutos e compare a soma.",
          "Amplie o texto e verifique se a lista continua legível."
        ],
        "Swift · verificações",
        "assert(minutosValidos(\"1\") == 1)\nassert(minutosValidos(\"600\") == 600)\nassert(minutosValidos(\"0\") == nil)\nassert(minutosValidos(\"601\") == nil)",
        "Qual duração esperada para duas sessões de 20 e 35?",
        "55 minutos."
      ]
    ]
  ],
  [
    "Projeto final iOS",
    "Projeto",
    "Execute o app de sessões e planeje os próximos passos.",
    [
      [
        "Monte o miniapp em SwiftUI",
        "A versão iOS oferece formulário, lista e soma. A lógica recusa matéria vazia e minutos fora do intervalo.",
        [
          "Crie um projeto iOS App de SwiftUI no Xcode.",
          "Baixe ContentView.swift e substitua o arquivo de tela do projeto.",
          "Escolha um iPhone compatível no simulador e execute."
        ],
        "Arquivo do projeto",
        "ContentView.swift\nTela inicial com NavigationStack, List e TextField",
        "Teste SQL por 20 min e Swift por 35 min.",
        "Confira os dois registros e o total de 55 minutos."
      ],
      [
        "Planeje dados salvos",
        "O modelo inicial é intencionalmente simples. UserDefaults pode guardar preferências pequenas. Para histórico de sessões, avalie armazenamento estruturado, como SwiftData.",
        [
          "Desenhe os campos id, matéria e duração.",
          "Pense em como migrar o esquema se adicionar uma data.",
          "Defina um teste de fechar e reabrir o app."
        ],
        "Esquema de dados",
        "Sessao(id, materia, minutos, data)\nConsulta: mostrar sessões em ordem de data",
        "Onde guardar a preferência de filtro da tela?",
        "UserDefaults pode servir para uma pequena preferência como essa."
      ],
      [
        "Prepare uma entrega iOS",
        "Para distribuir um app iOS, existem etapas de assinatura, build e revisão. Antes disso, documente como executar o projeto e registre a verificação no simulador ou aparelho.",
        [
          "Adicione instruções de Xcode ao README.",
          "Anote a plataforma e casos que você conseguiu verificar.",
          "Registre os arquivos no Git e revise a configuração antes de distribuir."
        ],
        "Checklist",
        "Executar no iPhone de teste\nConferir formulário e soma\nTestar teclado e texto ampliado\nDocumentar limitações e próximos passos",
        "Por que registrar o dispositivo testado?",
        "Outra pessoa consegue reproduzir a verificação e conhecer quais ambientes ainda precisam de teste."
      ]
    ]
  ]
];
