const course = [
  [
    "Primeiros algoritmos",
    "Iniciante",
    "Transforme problemas em passos que o computador pode executar.",
    "⌘",
    [
      [
        "Entrada, processamento e saída",
        "Um algoritmo é uma sequência de passos para resolver um problema. A entrada são os dados que ele recebe. O processamento transforma esses dados. A saída é o resultado.",
        [
          "Identifique a quantidade de cadernos e o preço de cada um.",
          "Multiplique os valores para descobrir o total.",
          "Execute o código e compare a saída com a sua previsão."
        ],
        "JavaScript",
        "const quantidade = 3;\nconst preco = 12;\nconst total = quantidade * preco;\nconsole.log(total);",
        "Calcule o custo de 5 cadernos de R$ 8.",
        "Troque quantidade por 5 e preco por 8. O resultado esperado é 40."
      ],
      [
        "Variáveis e tipos",
        "Use const quando o nome continuará apontando para o mesmo valor. Use let quando precisar reatribuir o valor. Textos têm aspas, números podem participar de contas e valores booleanos representam verdadeiro ou falso.",
        [
          "Leia os três primeiros valores e identifique o tipo de cada um.",
          "Preveja o valor de pontos depois da soma.",
          "Execute e confirme com typeof."
        ],
        "JavaScript",
        "const nome = \"Ana\";\nlet pontos = 10;\nconst inscrita = true;\npontos = pontos + 5;\nconsole.log(nome, pontos, inscrita);\nconsole.log(typeof nome, typeof pontos, typeof inscrita);",
        "Acrescente 7 pontos depois da primeira soma e confira o novo total.",
        "Use pontos = pontos + 7 após a soma inicial. O valor passa a ser 22."
      ],
      [
        "Operadores e conversão",
        "Parênteses agrupam operações. O operador % devolve o resto da divisão. Quando um número chega como texto, use Number para convertê-lo antes de somar.",
        [
          "Calcule mentalmente o resultado de cada linha.",
          "Compare Number(caixas) + 2 com caixas + 2.",
          "Use o resto para descobrir quantos itens sobram depois de montar grupos completos."
        ],
        "JavaScript",
        "const caixas = \"12\";\nconsole.log(Number(caixas) + 2);\nconsole.log(caixas + 2);\nconsole.log((6 + 2) * 3);\nconsole.log(17 % 5);",
        "Descubra quantas equipes completas de 4 pessoas saem de uma turma de 23 e quantas pessoas sobram.",
        "Math.floor(23 / 4) devolve 5. O resto de 23 % 4 é 3."
      ]
    ]
  ],
  [
    "Decisões",
    "Iniciante",
    "Use comparações e condições para escolher o que executar.",
    "▤",
    [
      [
        "Comparações e booleanos",
        "Comparações devolvem true ou false. Em JavaScript, === compara valor e tipo. Use >= quando o próprio limite deve entrar na condição.",
        [
          "Preveja quais comparações são verdadeiras.",
          "Execute o exemplo com pontos igual a 10.",
          "Troque pontos por 9 e repita."
        ],
        "JavaScript",
        "const pontos = 10;\nconsole.log(pontos >= 10);\nconsole.log(pontos > 10);\nconsole.log(pontos === \"10\");\nconsole.log(pontos !== 9);",
        "Escreva uma comparação que seja verdadeira para notas exatamente iguais a 7.",
        "Com const nota = 7, teste nota === 7."
      ],
      [
        "Se, senão e faixas",
        "if executa um bloco quando a condição é verdadeira. else if testa uma alternativa. else cobre os casos restantes. A ordem importa quando condições incluem faixas que se sobrepõem.",
        [
          "Teste o exemplo com 75 pontos.",
          "Troque por 90, 70 e 69.",
          "Verifique quais condições incluem o valor exato do limite."
        ],
        "JavaScript",
        "const pontos = 75;\nif (pontos >= 90) {\n  console.log(\"Ouro\");\n} else if (pontos >= 70) {\n  console.log(\"Prata\");\n} else {\n  console.log(\"Bronze\");\n}",
        "Acrescente uma categoria Platina para quem tem pelo menos 100 pontos.",
        "Teste pontos >= 100 antes de pontos >= 90."
      ],
      [
        "E, ou, não e validação",
        "&& exige duas condições verdadeiras. || aceita pelo menos uma. ! inverte um booleano. Valide os dados antes de aplicar as regras do problema.",
        [
          "Confira o resultado para 8 minutos.",
          "Teste 0, 180 e 181 para descobrir os limites.",
          "Troque o valor por um texto e observe Number.isInteger."
        ],
        "JavaScript",
        "const minutos = 8;\nconst inteiro = Number.isInteger(minutos);\nconst noLimite = minutos >= 1 && minutos <= 180;\nif (!inteiro || !noLimite) {\n  console.log(\"Informe de 1 a 180 minutos inteiros.\");\n} else {\n  console.log(\"Minutos registrados:\", minutos);\n}",
        "Aceite 0 como valor válido sem aumentar o limite máximo.",
        "Altere minutos >= 1 para minutos >= 0 e teste com -1, 0 e 180."
      ]
    ]
  ],
  [
    "Repetição",
    "Intermediário",
    "Conte, some e simule processos passo a passo.",
    "◇",
    [
      [
        "Laço for e contadores",
        "Um for típico inicializa um contador, testa um limite e atualiza o contador a cada volta. Identifique o primeiro e o último valor antes de executar.",
        [
          "Leia as três partes do for.",
          "Liste no papel os valores de i que passam no teste.",
          "Execute e confirme por que o valor 6 não aparece."
        ],
        "JavaScript",
        "for (let i = 1; i <= 5; i += 1) {\n  console.log(i);\n}",
        "Mostre apenas 2, 4, 6, 8 e 10.",
        "Comece com i = 2, teste i <= 10 e aumente de 2 em 2."
      ],
      [
        "while e condições de parada",
        "while repete enquanto a condição continuar verdadeira. Atualize o estado em cada volta para que a condição possa se tornar falsa.",
        [
          "Acompanhe total e dias antes e depois de cada volta.",
          "Execute e compare com o que escreveu.",
          "Troque a meta para 0 e verifique quantas voltas acontecem."
        ],
        "JavaScript",
        "const meta = 60;\nlet total = 0;\nlet dias = 0;\nwhile (total < meta) {\n  total += 20;\n  dias += 1;\n}\nconsole.log(dias, total);",
        "Com uma meta de 65 minutos, quantos dias são necessários nesse ritmo?",
        "Depois de três dias, o total é 60 e o teste ainda passa. São quatro dias e 80 minutos."
      ],
      [
        "Acumuladores e laços aninhados",
        "Um acumulador guarda um resultado parcial. Com laços aninhados, o laço interno reinicia para cada volta do externo.",
        [
          "Preveja quantas vezes a soma será executada.",
          "Acompanhe total ao fim dos dias 1 e 2.",
          "Modifique as sessões por dia e compare os resultados."
        ],
        "JavaScript",
        "let total = 0;\nfor (let dia = 1; dia <= 3; dia += 1) {\n  for (let sessao = 1; sessao <= 2; sessao += 1) {\n    total += 15;\n  }\n  console.log(\"Dia\", dia, \"total até agora:\", total);\n}",
        "Conte quantas sessões aconteceram e mostre a quantidade ao final.",
        "Crie let sessoes = 0 antes dos laços e aumente de 1 dentro do laço interno. O total é 6."
      ]
    ]
  ],
  [
    "Coleções e funções",
    "Intermediário",
    "Organize dados e divida problemas em partes menores.",
    "◎",
    [
      [
        "Arrays e objetos",
        "Arrays guardam itens em ordem. O primeiro índice é zero. Objetos dão nome às propriedades de cada registro.",
        [
          "Identifique o primeiro registro e a propriedade minutos.",
          "Percorra o array com for...of.",
          "Acrescente um registro e confirme a saída."
        ],
        "JavaScript",
        "const estudos = [\n  { materia: \"Matemática\", minutos: 25 },\n  { materia: \"História\", minutos: 15 },\n];\nconsole.log(estudos[0].materia);\nfor (const estudo of estudos) {\n  console.log(estudo.materia, estudo.minutos);\n}",
        "Mostre apenas a última matéria, mesmo depois de adicionar registros.",
        "O último índice é estudos.length - 1 quando há pelo menos um item."
      ],
      [
        "Funções, parâmetros e retorno",
        "Uma função recebe dados por parâmetros. return termina a função e devolve um valor ao chamador. Use console.log fora da função para exibir a resposta.",
        [
          "Identifique o parâmetro registros e o argumento da primeira chamada.",
          "Teste com uma lista vazia.",
          "Chame a função com registros que somem 90 minutos."
        ],
        "JavaScript",
        "function totalMinutos(registros) {\n  let total = 0;\n  for (const registro of registros) {\n    total += registro.minutos;\n  }\n  return total;\n}\nconsole.log(totalMinutos([{ minutos: 25 }, { minutos: 15 }]));\nconsole.log(totalMinutos([]));",
        "Escreva uma função que calcule a média de minutos por registro.",
        "Devolva 0 para um array vazio. Nos outros casos, use totalMinutos(registros) / registros.length."
      ],
      [
        "Filtrar, transformar e resumir",
        "filter seleciona itens. map transforma cada item. reduce combina os valores em um resultado. Cada passo pode ser observado separadamente.",
        [
          "Observe quais registros passam pelo filtro.",
          "Confira o array criado por map.",
          "Identifique o valor inicial, zero, no reduce."
        ],
        "JavaScript",
        "const estudos = [\n  { materia: \"História\", minutos: 15 },\n  { materia: \"Matemática\", minutos: 25 },\n  { materia: \"História\", minutos: 20 },\n];\nconst historia = estudos.filter((item) => item.materia === \"História\");\nconst duracoes = historia.map((item) => item.minutos);\nconst total = duracoes.reduce((soma, minutos) => soma + minutos, 0);\nconsole.log(duracoes, total);",
        "Some os minutos de todas as matérias.",
        "Comece o map a partir de estudos. O resultado esperado é 60."
      ]
    ]
  ],
  [
    "Estratégias de algoritmos",
    "Avançado",
    "Compare buscas, ordene dados e estime o trabalho.",
    "⇄",
    [
      [
        "Busca linear e busca binária",
        "A busca linear testa itens um a um. A busca binária descarta metade da região a cada comparação e exige dados ordenados. A função devolve -1 quando o alvo está ausente.",
        [
          "Acompanhe início, fim e meio na busca pelo valor 21.",
          "Teste o primeiro valor, o último e um valor ausente.",
          "Compare o número de passos com uma busca do início ao fim."
        ],
        "JavaScript",
        "function buscaBinaria(lista, alvo) {\n  let inicio = 0;\n  let fim = lista.length - 1;\n  while (inicio <= fim) {\n    const meio = Math.floor((inicio + fim) / 2);\n    if (lista[meio] === alvo) return meio;\n    if (lista[meio] < alvo) inicio = meio + 1;\n    else fim = meio - 1;\n  }\n  return -1;\n}\nconsole.log(buscaBinaria([3, 7, 10, 15, 21, 28], 21));",
        "Qual é o retorno para 20 ou para uma lista vazia?",
        "Nos dois casos, é -1. Em uma lista vazia, o laço nem começa."
      ],
      [
        "Ordenação e custo",
        "Uma maneira de ordenar é achar o menor elemento restante e colocá-lo na próxima posição. Nesta implementação, a ordem de seleção faz cerca de n² comparações quando n cresce.",
        [
          "Observe a cópia do array criada com spread.",
          "Acompanhe o índice menor durante a primeira volta.",
          "Teste uma lista com valores repetidos e confirme que a original continua igual."
        ],
        "JavaScript",
        "function ordenar(valores) {\n  const copia = [...valores];\n  for (let i = 0; i < copia.length - 1; i += 1) {\n    let menor = i;\n    for (let j = i + 1; j < copia.length; j += 1) {\n      if (copia[j] < copia[menor]) menor = j;\n    }\n    [copia[i], copia[menor]] = [copia[menor], copia[i]];\n  }\n  return copia;\n}\nconst numeros = [25, 5, 30, 10];\nconsole.log(ordenar(numeros), numeros);",
        "Altere a função para ordenar do maior para o menor.",
        "Compare copia[j] > copia[menor]. Renomeie menor para maior para deixar o código fácil de ler."
      ],
      [
        "Recursão e caso base",
        "Uma função recursiva chama a si mesma com um problema menor. Um caso base devolve um resultado direto e encerra a cadeia de chamadas.",
        [
          "Leia os retornos de somaAte(3), somaAte(2) e somaAte(1).",
          "Confirme que somaAte(0) encerra as chamadas.",
          "Use apenas entradas inteiras pequenas para acompanhar a pilha sem dificuldade."
        ],
        "JavaScript",
        "function somaAte(n) {\n  if (!Number.isInteger(n) || n < 0) {\n    throw new Error(\"Use um inteiro não negativo.\");\n  }\n  if (n === 0) return 0;\n  return n + somaAte(n - 1);\n}\nconsole.log(somaAte(4));",
        "Reescreva a função com um for e compare a saída para 0, 1 e 4.",
        "Comece com let soma = 0 e acumule os inteiros de 1 até n. Preserve a validação."
      ]
    ]
  ],
  [
    "Testes e projeto final",
    "Avançado",
    "Encontre erros e construa um relatório de estudos.",
    "▱",
    [
      [
        "Rastreamento e depuração",
        "Para depurar, registre o estado antes e depois da instrução que suspeita estar errada. Compare a execução com um resultado calculado à mão.",
        [
          "Calcule a média esperada de 10, 20 e 30.",
          "Execute o código e identifique por que o índice 0 ficou de fora.",
          "Corrija o índice inicial sem mudar os números."
        ],
        "JavaScript",
        "const valores = [10, 20, 30];\nlet soma = 0;\nfor (let i = 1; i < valores.length; i += 1) {\n  soma += valores[i];\n  console.log({ i, soma });\n}\nconsole.log(\"Média:\", soma / valores.length);",
        "Qual resultado o trecho imprime e como corrigir?",
        "O índice 0 ficou de fora. O programa imprime soma 50 dividida por 3. Comece em i = 0 para obter média 20."
      ],
      [
        "Casos de teste e valores-limite",
        "Um teste compara o que a função retorna com um resultado esperado. Escolha casos comuns, casos exatamente no limite e entradas inválidas.",
        [
          "Leia cada par de entrada e resultado esperado.",
          "Execute com as comparações originais.",
          "Troque >= por > e confira qual caso passa a falhar."
        ],
        "JavaScript",
        "function atingiuMeta(total, meta) {\n  return Number.isInteger(total) && total >= 0 &&\n    Number.isInteger(meta) && meta > 0 && total >= meta;\n}\nconst casos = [[59, 60, false], [60, 60, true], [61, 60, true], [2, 0, false]];\nfor (const [total, meta, esperado] of casos) {\n  const passou = atingiuMeta(total, meta) === esperado;\n  console.log(total, meta, passou ? \"OK\" : \"FALHOU\");\n}",
        "Acrescente um teste em que total é o texto \"60\".",
        "O resultado esperado após passar [\"60\", 60] é false, porque o total precisa ser um inteiro."
      ],
      [
        "Relatório de tempo de estudo",
        "Combine validação, funções, coleções e decisões para resumir sessões de estudo. O relatório tem total de minutos, quantidade de sessões, progresso da meta e subtotais por matéria.",
        [
          "Execute o exemplo e confira o total de 60 minutos.",
          "Teste uma lista vazia, uma meta de 61 e um registro com minutos negativos.",
          "Acrescente a média por sessão ao resultado e compare com um cálculo manual."
        ],
        "JavaScript",
        "function relatorio(registros, meta) {\n  if (!Number.isInteger(meta) || meta <= 0) throw new Error(\"Meta inválida.\");\n  const porMateria = new Map();\n  let total = 0;\n\n  for (const { materia, minutos } of registros) {\n    if (typeof materia !== \"string\" || !materia.trim() ||\n        !Number.isInteger(minutos) || minutos <= 0) {\n      throw new Error(\"Sessão inválida.\");\n    }\n    const nome = materia.trim();\n    total += minutos;\n    porMateria.set(nome, (porMateria.get(nome) ?? 0) + minutos);\n  }\n\n  return {\n    total,\n    sessoes: registros.length,\n    metaAtingida: total >= meta,\n    porMateria: Object.fromEntries(porMateria),\n  };\n}\n\nconsole.log(relatorio([\n  { materia: \"Matemática\", minutos: 25 },\n  { materia: \"História\", minutos: 15 },\n  { materia: \"Matemática\", minutos: 20 },\n], 60));",
        "Faça seu relatório devolver a matéria com mais minutos. Defina o que deve acontecer se houver empate ou se não houver sessões.",
        "Percorra porMateria e guarde a matéria e o maior valor observado. Use > para manter a primeira matéria em caso de empate. Comece com null como matéria para a lista vazia."
      ]
    ]
  ]
];
