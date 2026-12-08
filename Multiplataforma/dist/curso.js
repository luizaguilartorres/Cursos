const course = [
  [
    "Escolha sua abordagem",
    "Base",
    "Compare como as tecnologias compartilham interface e regras.",
    [
      [
        "Android e iOS com um código compartilhado",
        "Flutter desenha sua interface usando widgets Dart. React Native usa JavaScript para montar componentes que podem renderizar nas plataformas. Ambos exigem teste onde o app será usado.",
        [
          "Compare os dois projetos da trilha.",
          "Identifique quais ferramentas você já conhece.",
          "Considere as duas versões do app usando os mesmos critérios de entrega."
        ],
        "Comparação",
        "Flutter      → Dart + widgets\nReact Native → JavaScript + componentes React\nProjeto      → a mesma regra de cadastro nas duas versões",
        "Qual parte do app deve se comportar da mesma forma?",
        "A regra: cadastrar uma matéria válida com 1 a 600 minutos e mostrar o total."
      ],
      [
        "Ferramentas para Android e iOS",
        "Você pode desenvolver e testar Android em Windows, macOS ou Linux com as ferramentas adequadas. O simulador iOS do Xcode exige macOS. O Expo pode abrir projetos compatíveis em aparelhos Android e iOS.",
        [
          "Confira os links de instalação de Flutter e Expo.",
          "Escolha o aparelho ou emulador que tem disponível.",
          "Se estiver sem aparelho, use as opções web de Flutter ou Expo para praticar o fluxo."
        ],
        "Terminal",
        "flutter doctor\nnode --version\nnpm --version",
        "O que já dá para verificar pelo navegador?",
        "Layout, cadastro, mensagens e soma. Teste também comportamentos nativos no ambiente de cada plataforma."
      ],
      [
        "Separe interface e regra",
        "Uma regra compartilhada entre telas deve ter o mesmo resultado independentemente da tecnologia escolhida. Modele a sessão e escreva casos-limite antes de fazer a interface.",
        [
          "Defina matéria e minutos.",
          "Escreva três casos válidos e três inválidos.",
          "Confira os mesmos resultados nos dois projetos da trilha."
        ],
        "Contrato",
        "Entrada válida: { materia: \"SQL\", minutos: 20 }\nEntrada inválida: { materia: \"\", minutos: 0 }\nSaída com SQL 20 e Dart 35: \"Total: 55 min\"",
        "Qual valor deve ser aceito no limite superior?",
        "600 minutos. 601 fica fora da regra."
      ]
    ]
  ],
  [
    "Dart para Flutter",
    "Flutter",
    "Pratique sintaxe, coleções e validação.",
    [
      [
        "Primeiro programa em Dart",
        "Dart usa main como ponto de entrada. final declara uma referência que não será reatribuída. Use print para ver a saída.",
        [
          "Salve como exemplo.dart.",
          "Rode dart run exemplo.dart ou use DartPad para o trecho.",
          "Troque a matéria e observe o resultado."
        ],
        "Dart",
        "void main() {\n  final materia = 'Flutter';\n  print('Hoje vou estudar $materia');\n}",
        "Exiba também uma duração.",
        "Declare final minutos = 25 e use $minutos na string."
      ],
      [
        "Nulos, funções e entrada numérica",
        "int? aceita um inteiro ou null. int.tryParse converte textos válidos e devolve null quando não consegue.",
        [
          "Execute com 25 e texto.",
          "Teste 0 e 600.",
          "Veja o papel do operador ??."
        ],
        "Dart",
        "int? validar(String texto) {\n  final minutos = int.tryParse(texto.trim());\n  return minutos != null && minutos >= 1 && minutos <= 600 ? minutos : null;\n}\n\nvoid main() {\n  print(validar('25'));\n  print(validar('vinte') ?? 'Inválido');\n}",
        "Como relatar quais valores estão fora da faixa?",
        "Retorne uma mensagem de erro junto com a validação, ou trate os casos separadamente no formulário."
      ],
      [
        "Listas, records e fold",
        "Um record agrupa valores. Uma lista pode guardar vários records. fold acumula o total a partir de um valor inicial.",
        [
          "Identifique os campos nomeados do record.",
          "Calcule a soma antes de rodar.",
          "Adicione outra sessão e confira a atualização."
        ],
        "Dart",
        "void main() {\n  final sessoes = [(materia: 'Dart', minutos: 25), (materia: 'SQL', minutos: 20)];\n  final total = sessoes.fold(0, (soma, sessao) => soma + sessao.minutos);\n  print(total);\n}",
        "Mostre somente as sessões de Dart.",
        "Use sessoes.where((s) => s.materia == 'Dart')."
      ]
    ]
  ],
  [
    "Interface e estado com Flutter",
    "Flutter",
    "Monte widgets e execute o projeto multiplataforma.",
    [
      [
        "MaterialApp, Scaffold e widgets",
        "Widgets descrevem a interface. MaterialApp configura o aplicativo e Scaffold organiza regiões como barra superior e corpo.",
        [
          "Crie um projeto com flutter create.",
          "Abra lib/main.dart.",
          "Localize MaterialApp, Scaffold e Text."
        ],
        "Dart · trecho",
        "MaterialApp(\n  home: Scaffold(\n    appBar: AppBar(title: const Text('Sessões de estudo')),\n    body: const Text('Total: 0 min'),\n  ),\n)",
        "Como afastar o conteúdo da margem?",
        "Envolva o corpo num Padding com EdgeInsets.all(20)."
      ],
      [
        "StatefulWidget e setState",
        "StatefulWidget permite alterar a interface a partir de estado. setState avisa o Flutter de que a tela precisa ser reconstruída.",
        [
          "Abra o código da trilha Flutter.",
          "Identifique onde adicionar valida os campos.",
          "Acrescente uma sessão e acompanhe como o total muda."
        ],
        "Dart · trecho",
        "setState(() {\n  sessoes.add((materia: nome, minutos: minutos));\n});",
        "Qual trabalho deve acontecer antes de mudar o estado?",
        "Validar se a matéria e a duração obedecem às regras."
      ],
      [
        "Rode a versão Flutter",
        "A versão Flutter usa ListView, TextField e FilledButton. Ela pode ser usada no Android e no iOS e testada na web quando o ambiente estiver preparado.",
        [
          "Crie um projeto com flutter create sessoes_flutter.",
          "Entre em sessoes_flutter e substitua lib/main.dart pelo arquivo baixado.",
          "Execute flutter run e selecione o dispositivo disponível."
        ],
        "Terminal",
        "flutter create sessoes_flutter\ncd sessoes_flutter\n# Substitua lib/main.dart pelo arquivo baixado.\nflutter run",
        "Como conferir que o app lida bem com o teclado?",
        "Toque em Minutos, role a tela e confirme que o botão Adicionar sessão continua acessível."
      ]
    ]
  ],
  [
    "JavaScript para React Native",
    "React Native",
    "Reaproveite funções e coleções na tela do app.",
    [
      [
        "Funções e objetos no JavaScript",
        "Objetos guardam campos e funções concentram regras reutilizáveis. Number converte textos numéricos. Verifique se a entrada inteira tem o formato esperado.",
        [
          "Compare 25 com 25x e 2.5.",
          "Execute o exemplo no Node.js ou no Console.",
          "Compare com a função em App.js."
        ],
        "JavaScript",
        "function validar(texto) {\n  const limpo = texto.trim();\n  if (!/^[0-9]+$/.test(limpo)) return null;\n  const n = Number(limpo);\n  return Number.isInteger(n) && n >= 1 && n <= 600 ? n : null;\n}\n\nconsole.log(validar(\"25\"));",
        "Por que verificar o texto antes de chamar Number?",
        "Para rejeitar formatos como expoentes e decimais quando a interface aceita apenas dígitos."
      ],
      [
        "Imutabilidade e reduce",
        "Ao atualizar o estado React, crie um novo array. reduce calcula o total usando uma função acumuladora e um valor inicial.",
        [
          "Acrescente uma sessão com spread.",
          "Compare a lista original com a cópia.",
          "Calcule o total da cópia."
        ],
        "JavaScript",
        "const original = [{ materia: \"SQL\", minutos: 20 }];\nconst novo = [...original, { materia: \"JS\", minutos: 35 }];\nconsole.log(novo.reduce((soma, item) => soma + item.minutos, 0));",
        "O que a lista original guarda após o exemplo?",
        "Apenas a primeira sessão. A cópia tem duas."
      ],
      [
        "Props e componentes",
        "Um componente recebe props. React Native usa Text e View para mostrar conteúdo na interface.",
        [
          "Encontre o uso de Text no app.",
          "Observe como um componente pode receber total.",
          "Adicione uma prop para mostrar o rótulo do painel."
        ],
        "React Native · trecho",
        "function Resumo({ total }) {\n  return <Text>Total: {total} min</Text>;\n}",
        "O componente Resumo precisa buscar os dados?",
        "O componente pai pode calcular o total e passar o valor como prop."
      ]
    ]
  ],
  [
    "Interface e estado com React Native",
    "React Native",
    "Crie um formulário e rode no Expo.",
    [
      [
        "useState e entradas controladas",
        "O estado guarda valores usados pela tela. onChangeText atualiza a entrada, e value conecta o campo ao estado.",
        [
          "Abra App.js e localize os campos.",
          "Digite uma matéria e observe o value associado.",
          "Teste um cadastro vazio e confira a mensagem."
        ],
        "React Native · trecho",
        "const [materia, setMateria] = useState(\"\");\n\n<TextInput\n  accessibilityLabel=\"Matéria\"\n  value={materia}\n  onChangeText={setMateria}\n/>",
        "Quando limpar a matéria?",
        "Depois de adicionar uma sessão válida."
      ],
      [
        "ScrollView, área segura e teclado",
        "SafeAreaView mantém o conteúdo nas áreas úteis da tela. ScrollView permite rolar quando o espaço diminui. keyboardShouldPersistTaps controla toques com o teclado aberto.",
        [
          "Abra a tela em modo retrato.",
          "Adicione registros suficientes para rolar.",
          "Verifique o campo e o botão com o teclado aberto."
        ],
        "React Native · trecho",
        "<SafeAreaView style={{ flex: 1 }}>\n  <ScrollView keyboardShouldPersistTaps=\"handled\">\n    <Text>Sessões de estudo</Text>\n  </ScrollView>\n</SafeAreaView>",
        "Como tornar a entrada fácil de identificar num leitor de tela?",
        "Use um rótulo visível e accessibilityLabel no campo quando necessário."
      ],
      [
        "Rode a versão React Native",
        "O Expo cria a estrutura do app. Esta trilha usa o template JavaScript em branco e substitui App.js pelo projeto.",
        [
          "Crie o projeto e instale o módulo de área segura com a versão adequada ao SDK.",
          "Baixe e substitua App.js na raiz.",
          "Execute npx expo start e selecione um aparelho ou emulador compatível."
        ],
        "Terminal",
        "npx create-expo-app@latest sessoes-react --template blank\ncd sessoes-react\nnpx expo install react-native-safe-area-context\n# Substitua App.js pelo arquivo baixado.\nnpx expo start",
        "Quando precisa testar em um aparelho em vez do navegador?",
        "Para confirmar teclado, gestos, áreas seguras e outras integrações da plataforma."
      ]
    ]
  ],
  [
    "Compare e amplie o projeto",
    "Projeto",
    "Rode as duas versões e compare outras tecnologias.",
    [
      [
        "O mesmo teste nas duas versões",
        "Um teste compara comportamentos. Execute os mesmos cadastros em Flutter e React Native e confira lista, mensagens e total.",
        [
          "Cadastre SQL por 20 min e Flutter por 35 min.",
          "Tente registrar 0 e 601 minutos.",
          "Compare o resultado das versões e anote diferenças visuais."
        ],
        "Roteiro de teste",
        "20 + 35 → Total de 55 minutos\n0 e 601 → mensagem de erro\nMatéria vazia → nenhuma nova sessão",
        "Qual resultado indicaria uma falha de validação?",
        "A soma mudar ou uma nova sessão aparecer depois de um cadastro inválido."
      ],
      [
        "Kotlin Multiplatform, .NET MAUI e Ionic",
        "Kotlin Multiplatform permite compartilhar regras em Kotlin e pode usar Compose Multiplatform para compartilhar a interface. .NET MAUI usa C# e costuma usar XAML. Ionic reaproveita HTML, CSS e JavaScript com integração nativa via Capacitor.",
        [
          "Compare quais partes do app você quer compartilhar.",
          "Relacione cada opção aos cursos de linguagem já estudados.",
          "Abra os links oficiais e veja os ambientes de build de cada plataforma."
        ],
        "Alternativas",
        "Kotlin Multiplatform → Kotlin e lógica compartilhada\n.NET MAUI            → C# e XAML\nIonic + Capacitor   → HTML, CSS e JavaScript com acesso a APIs nativas",
        "Qual opção liga diretamente seu conhecimento de HTML e CSS a uma interface mobile?",
        "Ionic é uma opção para reaproveitar tecnologias da web na interface."
      ],
      [
        "Prepare o portfólio multiplataforma",
        "Registre a tecnologia, o ambiente testado e os resultados observados. Publicar envolve builds, assinatura e regras específicas das plataformas. Um README ajuda outra pessoa a reproduzir o teste local.",
        [
          "Inclua instruções para rodar cada versão.",
          "Anote as plataformas em que conseguiu comparar o fluxo.",
          "Proponha uma evolução, como salvar o histórico entre sessões."
        ],
        "Checklist",
        "Comandos de instalação e execução\nEntradas válidas e inválidas verificadas\nSoma comparada entre as versões\nPlataformas testadas registradas",
        "Em qual parte estudaria persistência primeiro?",
        "Separe a regra de armazenamento e defina um teste de fechar e reabrir o app para confirmar o histórico."
      ]
    ]
  ]
];
