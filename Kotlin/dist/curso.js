const course = [
  [
    "Primeiros passos com Kotlin",
    "Fundamentos",
    "Escreva programas e organize decisões.",
    [
      [
        "Seu primeiro programa",
        "Kotlin começa com fun main em um programa de terminal. No editor, use println para ver o resultado.",
        [
          "Abra o Kotlin Playground ou um projeto Kotlin/JVM.",
          "Execute e troque a matéria.",
          "Confira o texto no console."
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
          "Calcule a faixa esperada.",
          "Teste 0, 25 e 60 minutos.",
          "Confira se exatamente 60 entra na primeira regra."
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
          "Localize os dois parâmetros.",
          "Calcule o retorno do exemplo.",
          "Troque apenas o argumento nomeado limite."
        ],
        "Kotlin",
        "fun cabe(minutos: Int, limite: Int = 60): Boolean =\n    minutos in 1..limite\n\nfun main() {\n    println(cabe(45))\n    println(cabe(45, limite = 30))\n}",
        "Teste o limite mínimo.",
        "Com limite igual a 60, 1 passa e 0 falha."
      ]
    ]
  ],
  [
    "Dados e regras em Kotlin",
    "Fundamentos",
    "Modele sessões, trate nulos e transforme coleções.",
    [
      [
        "Null safety e conversão",
        "Int? pode guardar um número ou null. toIntOrNull evita uma exceção na conversão. Use ?. para executar a próxima operação somente quando houver valor.",
        [
          "Teste 25 e vinte.",
          "Descubra por que 800 é rejeitado.",
          "Experimente espaços externos."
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
          "Identifique a sessão original.",
          "Observe o que copy preserva.",
          "Mostre as duas durações separadamente."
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
          "Compare o total com a soma à mão.",
          "Localize as duas sessões de Kotlin.",
          "Altere uma sessão para testar a agrupação."
        ],
        "Kotlin",
        "data class Sessao(val materia: String, val minutos: Int)\n\nfun main() {\n    val sessoes = listOf(Sessao(\"Kotlin\", 30), Sessao(\"Git\", 15), Sessao(\"Kotlin\", 10))\n    println(sessoes.sumOf { it.minutos })\n    println(sessoes.groupBy { it.materia }.mapValues { (_, grupo) ->\n        grupo.sumOf { it.minutos }\n    })\n}",
        "Liste apenas sessões com duração de 20 minutos ou mais.",
        "Use sessoes.filter { it.minutos >= 20 }."
      ]
    ]
  ],
  [
    "Android com Jetpack Compose",
    "Android",
    "Monte telas, use estado e registre sessões.",
    [
      [
        "Crie o projeto no Android Studio",
        "Um projeto Empty Activity com Compose fornece a estrutura Android e a tela inicial. MainActivity inicia a atividade e setContent monta a interface.",
        [
          "Crie um projeto Empty Activity com Kotlin.",
          "Escolha o pacote com.example.sessoesdeestudo ou ajuste o package do arquivo baixado para o seu projeto.",
          "Inicie o app no emulador Android ou em um aparelho configurado."
        ],
        "Kotlin · trecho de Compose",
        "setContent {\n    MaterialTheme {\n        Text(\"Sessões de estudo\")\n    }\n}",
        "Qual arquivo entrega a interface do exemplo?",
        "MainActivity.kt. O modelo de projeto inclui a configuração de build."
      ],
      [
        "Estado, entradas e teclado",
        "remember mantém valores enquanto o componente está na composição. Os campos exibem seu estado e atualizam os valores ao digitar.",
        [
          "Abra o arquivo do projeto final.",
          "Ache materia, duracao e erro.",
          "Teste uma sessão vazia e acompanhe a mensagem."
        ],
        "Compose · trecho",
        "var materia by remember { mutableStateOf(\"\") }\n\nOutlinedTextField(\n    value = materia,\n    onValueChange = { materia = it },\n    label = { Text(\"Matéria\") }\n)",
        "Quando a interface deve limpar o campo?",
        "Após um cadastro válido. Se a entrada falhar, conserve o texto para a pessoa corrigir."
      ],
      [
        "Listas, layout e área segura",
        "LazyColumn renderiza a lista de acordo com a área visível. Uma chave estável representa o mesmo item em mudanças de estado. Modificadores ajudam a lidar com as barras do sistema e o teclado.",
        [
          "Adicione várias sessões até a lista rolar.",
          "Olhe para a chave id de cada item.",
          "Abra o teclado e confira se o formulário pode ser acessado."
        ],
        "Compose · trecho",
        "LazyColumn(modifier = Modifier.safeDrawingPadding().imePadding()) {\n    items(sessoes, key = { it.id }) { sessao ->\n        Text(sessao.materia)\n    }\n}",
        "Por que usar id como chave?",
        "É um identificador estável. A posição poderia mudar ao filtrar a lista."
      ]
    ]
  ],
  [
    "Arquitetura e qualidade Android",
    "Android",
    "Separe estado e regras e prepare os testes no aparelho.",
    [
      [
        "ViewModel e ciclo de vida",
        "Uma tela Android pode ser recriada, por exemplo ao girar o dispositivo. ViewModel ajuda a manter estado da tela durante essas mudanças. Dados que precisam sobreviver ao fechamento devem ser persistidos.",
        [
          "Identifique o estado guardado apenas por remember neste projeto.",
          "Gire o aparelho ou emulador e observe a tela.",
          "Planeje uma versão que use ViewModel para o estado e armazenamento para o histórico."
        ],
        "Fluxo de dados",
        "Toque → regra de cadastro → estado → tela\nHistórico permanente → armazenamento do app",
        "O ViewModel substitui um banco local?",
        "Ele guarda estado durante a vida da tela. Para reabrir o app com o histórico, use persistência."
      ],
      [
        "Coroutines e trabalho assíncrono",
        "Coroutines ajudam a organizar operações que esperam resultados sem bloquear a tela. Uma função suspend pode suspender e retomar sua execução.",
        [
          "Compare uma soma em memória com buscar dados de uma API.",
          "Veja que delay suspende a coroutine em vez de bloquear o thread.",
          "Leia a diferença entre estados carregando, pronto e falha."
        ],
        "Kotlin · trecho com kotlinx.coroutines",
        "suspend fun simularCarregamento(): String {\n    kotlinx.coroutines.delay(300)\n    return \"Sessões carregadas\"\n}",
        "Que ação deve acontecer se a tela for fechada durante uma requisição?",
        "Use um escopo ligado ao ciclo de vida para cancelar trabalho sem utilidade."
      ],
      [
        "Valide casos-limite",
        "Teste a regra de minutos separadamente da interface. No aparelho, verifique teclado, rolagem e tamanho do texto.",
        [
          "Experimente 1, 600, 0 e 601.",
          "Digite caracteres no campo e confirme que nenhum registro inválido é criado.",
          "Cadastre duas sessões e compare a soma."
        ],
        "Kotlin · dentro do mesmo módulo",
        "check(minutosValidos(\"1\") == 1)\ncheck(minutosValidos(\"600\") == 600)\ncheck(minutosValidos(\"0\") == null)\ncheck(minutosValidos(\"601\") == null)",
        "Que saída deve aparecer para 20 e 35 minutos?",
        "Total: 55 min."
      ]
    ]
  ],
  [
    "Projeto final Android",
    "Projeto",
    "Rode o app de sessões, confira a interface e documente a entrega.",
    [
      [
        "Monte o miniapp Android",
        "O projeto tem uma tela Compose com formulário, lista e soma. A validação aceita uma matéria e uma duração inteira de 1 a 600 minutos.",
        [
          "Crie um projeto Android Empty Activity com Compose.",
          "Baixe MainActivity.kt e substitua o arquivo da atividade mantendo o package correto.",
          "Rode num emulador ou aparelho Android."
        ],
        "Arquivo do projeto",
        "app/src/main/java/com/example/sessoesdeestudo/MainActivity.kt",
        "Adicione SQL por 20 min e Kotlin por 35 min.",
        "A lista deve exibir os dois registros e a soma de 55 minutos."
      ],
      [
        "Escolha onde guardar os dados",
        "A versão inicial mantém sessões na memória. DataStore serve a preferências e pequenos estados. Room é uma opção para registros estruturados que você quer consultar.",
        [
          "Feche o processo e observe o estado ao reabrir.",
          "Desenhe uma tabela de sessões com ID, matéria e minutos.",
          "Compare a tabela com o curso de SQL."
        ],
        "Esquema de persistência",
        "Sessao(id, materia, minutos)\nConsulta: listar sessões e somar minutos por matéria",
        "Qual opção faz sentido para consultar muitas sessões por matéria?",
        "Room é uma opção Android para registros estruturados e consultas."
      ],
      [
        "Registre o que você testou",
        "Uma apresentação esclarece como abrir o projeto, o que ele faz e em quais condições foi testado.",
        [
          "Anote o tipo de emulador ou dispositivo usado.",
          "Verifique texto ampliado, teclado e entradas inválidas.",
          "Escreva a próxima melhoria e grave a versão no Git."
        ],
        "Checklist",
        "Cadastro válido\nErro de duração inválida\nSoma conferida\nInterface com teclado e texto maior",
        "Que melhoria você implementaria primeiro?",
        "Uma possibilidade é guardar as sessões após fechar o app. Defina um teste antes de mudar o código."
      ]
    ]
  ]
];
