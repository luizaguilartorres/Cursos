const course = [
  [
    "Fundamentos de JavaScript",
    "Iniciante",
    "Escreva e execute os primeiros programas.",
    "JS",
    [
      [
        "Variáveis e interpolação",
        "const declara uma variável que não será reatribuída. Use uma template string para incluir valores no texto.",
        [
          "Baixe o exemplo e execute o comando no terminal.",
          "Compare a saída com a previsão e faça o exercício."
        ],
        "exemplo.js",
        "const nome = \"Ana\";\nconsole.log(`Olá, ${nome}!`);",
        "Troque o nome e preveja a saída.",
        "Altere o valor entre aspas.",
        "Olá, Ana!"
      ],
      [
        "Condições",
        "if escolhe um bloco quando a condição é verdadeira. O else cobre os outros casos.",
        [
          "Baixe o exemplo e execute o comando no terminal.",
          "Compare a saída com a previsão e faça o exercício."
        ],
        "exemplo.js",
        "const minutos = 30;\nif (minutos >= 25) console.log('Meta atingida');\nelse console.log('Continue estudando');",
        "Teste com 24 e 25.",
        "O operador >= inclui o próprio limite.",
        "Meta atingida"
      ],
      [
        "Funções e parâmetros",
        "Uma função recebe dados e devolve um resultado com return.",
        [
          "Baixe o exemplo e execute o comando no terminal.",
          "Compare a saída com a previsão e faça o exercício."
        ],
        "exemplo.js",
        "function emHoras(minutos) {\n  return minutos / 60;\n}\nconsole.log(emHoras(90));",
        "Calcule quantas horas há em 120 minutos.",
        "Chame emHoras(120).",
        "1.5"
      ]
    ],
    "JavaScript"
  ],
  [
    "Coleções e dados",
    "Intermediário",
    "Trabalhe com arrays, objetos e JSON.",
    "JS",
    [
      [
        "Arrays, filter e map",
        "filter seleciona itens. map transforma cada item selecionado.",
        [
          "Baixe o exemplo e execute o comando no terminal.",
          "Compare a saída com a previsão e faça o exercício."
        ],
        "exemplo.js",
        "const notas = [4, 7, 9];\nconsole.log(JSON.stringify(notas.filter(n => n >= 7).map(n => n * 10)));",
        "Inclua a nota 8.",
        "Acrescente 8 ao array. As saídas seguem a ordem original.",
        "[70,90]"
      ],
      [
        "Objetos e desestruturação",
        "Objetos associam propriedades a valores. A desestruturação cria variáveis a partir dessas propriedades.",
        [
          "Baixe o exemplo e execute o comando no terminal.",
          "Compare a saída com a previsão e faça o exercício."
        ],
        "exemplo.js",
        "const tarefa = { titulo: 'Revisar', estado: 'pendente' };\nconst { titulo, estado } = tarefa;\nconsole.log(titulo + ': ' + estado);",
        "Inclua uma prioridade e mostre seu valor.",
        "Inclua prioridade no objeto e na desestruturação.",
        "Revisar: pendente"
      ],
      [
        "Leitura de JSON e erros",
        "JSON.parse converte texto JSON. try/catch trata entradas que não puderam ser interpretadas.",
        [
          "Baixe o exemplo e execute o comando no terminal.",
          "Compare a saída com a previsão e faça o exercício."
        ],
        "exemplo.js",
        "for (const texto of ['{\"titulo\":\"Estudar\"}', '{']) {\n  try { console.log(JSON.parse(texto).titulo); }\n  catch { console.log('JSON inválido'); }\n}",
        "Inclua um segundo JSON válido.",
        "Use aspas duplas nas chaves e nos textos internos.",
        "Estudar\nJSON inválido"
      ]
    ],
    "JavaScript"
  ],
  [
    "JavaScript assíncrono e projeto",
    "Avançado",
    "Coordene promessas, teste regras e reúna o código.",
    "JS",
    [
      [
        "Promises e async/await",
        "Uma função async devolve uma promessa. await aguarda o resultado dentro dela.",
        [
          "Baixe o exemplo e execute o comando no terminal.",
          "Compare a saída com a previsão e faça o exercício."
        ],
        "exemplo.js",
        "async function carregar() {\n  const tarefas = await Promise.resolve(['Estudar', 'Praticar']);\n  console.log(tarefas.length);\n}\ncarregar().catch(console.error);",
        "Teste uma lista vazia.",
        "Passe [] para Promise.resolve.",
        "2"
      ],
      [
        "Testes de comportamento",
        "Um teste compara um resultado com o esperado e sinaliza uma falha.",
        [
          "Baixe o exemplo e execute o comando no terminal.",
          "Compare a saída com a previsão e faça o exercício."
        ],
        "exemplo.js",
        "function pendentes(itens) {\n  return itens.filter(item => !item.feito).length;\n}\nif (pendentes([{ feito: false }]) !== 1) throw Error('Falhou');\nif (pendentes([]) !== 0) throw Error('Lista vazia');\nconsole.log('Testes passaram');",
        "Teste uma tarefa concluída.",
        "Passe [{ feito: true }] e espere zero.",
        "Testes passaram"
      ],
      [
        "Projeto em JavaScript",
        "O painel resume uma lista de tarefas. A função recebe os dados e devolve um objeto reutilizável.",
        [
          "Baixe o exemplo e execute o comando no terminal.",
          "Compare a saída com a previsão e faça o exercício."
        ],
        "tarefas.js",
        "function resumir(tarefas) {\n  return {\n    total: tarefas.length,\n    pendentes: tarefas.filter(tarefa => tarefa.estado === \"pendente\").length,\n  };\n}\n\nconst tarefas = [\n  { titulo: \"Estudar funções\", estado: \"concluida\" },\n  { titulo: \"Praticar testes\", estado: \"pendente\" },\n];\nconsole.log(JSON.stringify(resumir(tarefas)));",
        "Cadastre mais uma tarefa pendente.",
        "Inclua outro objeto com estado pendente. O total será 3 e as pendências serão 2.",
        "{\"total\":2,\"pendentes\":1}"
      ]
    ],
    "JavaScript"
  ],
  [
    "Fundamentos de TypeScript",
    "Iniciante",
    "Adicione tipos ao JavaScript e compile os exemplos.",
    "TS",
    [
      [
        "Anotações e inferência",
        "TypeScript consegue inferir tipos de valores iniciais. Uma anotação explicita a regra do código.",
        [
          "Baixe o exemplo, compile com o comando da aula e execute o JavaScript gerado.",
          "Compare a saída e teste uma alteração no tipo ou nos dados."
        ],
        "exemplo.ts",
        "const materia: string = 'TypeScript';\nconst minutos = 25;\nconsole.log(materia + ': ' + minutos);",
        "Troque o valor de materia por um número e compile.",
        "O compilador recusa um número onde foi declarado string.",
        "TypeScript: 25"
      ],
      [
        "Funções tipadas",
        "Declare os tipos dos parâmetros e do retorno para verificar como uma função é chamada.",
        [
          "Baixe o exemplo, compile com o comando da aula e execute o JavaScript gerado.",
          "Compare a saída e teste uma alteração no tipo ou nos dados."
        ],
        "exemplo.ts",
        "function somar(a: number, b: number): number {\n  return a + b;\n}\nconsole.log(somar(20, 15));",
        "Teste somar com um argumento string.",
        "O compilador exige number nas duas posições.",
        "35"
      ],
      [
        "Tipos de objetos e opcionais",
        "Uma propriedade com ? pode estar ausente. Use ?? para definir o valor padrão.",
        [
          "Baixe o exemplo, compile com o comando da aula e execute o JavaScript gerado.",
          "Compare a saída e teste uma alteração no tipo ou nos dados."
        ],
        "exemplo.ts",
        "type Tarefa = { titulo: string; prazo?: string };\nconst tarefa: Tarefa = { titulo: 'Revisar' };\nconsole.log(tarefa.prazo ?? 'Sem prazo');",
        "Adicione um prazo ao objeto.",
        "Inclua prazo: 'amanhã' na declaração.",
        "Sem prazo"
      ]
    ],
    "TypeScript"
  ],
  [
    "Tipos para modelar regras",
    "Intermediário",
    "Modele estados e reutilize tipos.",
    "TS",
    [
      [
        "Uniões e narrowing",
        "Uma união aceita mais de um tipo. Uma condição com typeof reduz as possibilidades dentro do bloco.",
        [
          "Baixe o exemplo, compile com o comando da aula e execute o JavaScript gerado.",
          "Compare a saída e teste uma alteração no tipo ou nos dados."
        ],
        "exemplo.ts",
        "function rotulo(valor: string | number): string {\n  return typeof valor === 'number' ? String(valor) + ' min' : valor.trim();\n}\nconsole.log(rotulo(25));",
        "Chame rotulo com um texto cheio de espaços.",
        "O ramo de string usa trim.",
        "25 min"
      ],
      [
        "Estados discriminados",
        "Um campo literal distingue os casos de uma união. Cada caso pode exigir dados diferentes.",
        [
          "Baixe o exemplo, compile com o comando da aula e execute o JavaScript gerado.",
          "Compare a saída e teste uma alteração no tipo ou nos dados."
        ],
        "exemplo.ts",
        "type Resultado = { ok: true; total: number } | { ok: false; erro: string };\nfunction mostrar(r: Resultado): string {\n  return r.ok ? String(r.total) : r.erro;\n}\nconsole.log(mostrar({ ok: false, erro: 'Sem dados' }));",
        "Monte um resultado de sucesso.",
        "Passe { ok: true, total: 3 }.",
        "Sem dados"
      ],
      [
        "Genéricos",
        "Um genérico conserva a relação entre os tipos de entrada e saída.",
        [
          "Baixe o exemplo, compile com o comando da aula e execute o JavaScript gerado.",
          "Compare a saída e teste uma alteração no tipo ou nos dados."
        ],
        "exemplo.ts",
        "function primeiro<T>(itens: readonly T[]): T | undefined {\n  return itens[0];\n}\nconsole.log(primeiro(['Go', 'TypeScript']));",
        "Chame com um array vazio.",
        "A função devolve undefined.",
        "Go"
      ]
    ],
    "TypeScript"
  ],
  [
    "TypeScript aplicado",
    "Avançado",
    "Valide entradas, proteja contratos e conclua o projeto.",
    "TS",
    [
      [
        "Dados externos e unknown",
        "Uma anotação não valida JSON em execução. Trate dados externos como unknown e confira sua estrutura antes de usá-los.",
        [
          "Baixe o exemplo, compile com o comando da aula e execute o JavaScript gerado.",
          "Compare a saída e teste uma alteração no tipo ou nos dados."
        ],
        "exemplo.ts",
        "const valor: unknown = JSON.parse('{\"titulo\":\"Estudar\"}');\nif (typeof valor === 'object' && valor !== null && 'titulo' in valor && typeof valor.titulo === 'string') {\n  console.log(valor.titulo);\n}",
        "Passe um objeto com titulo numérico.",
        "A verificação typeof do título impede a saída.",
        "Estudar"
      ],
      [
        "readonly e funções de transformação",
        "readonly impede mutações por meio da referência tipada. Crie uma nova coleção quando quiser transformar dados.",
        [
          "Baixe o exemplo, compile com o comando da aula e execute o JavaScript gerado.",
          "Compare a saída e teste uma alteração no tipo ou nos dados."
        ],
        "exemplo.ts",
        "function dobrar(valores: readonly number[]): number[] {\n  return valores.map(n => n * 2);\n}\nconsole.log(JSON.stringify(dobrar([2, 4])));",
        "Tente usar valores.push(3) dentro da função.",
        "O parâmetro readonly não disponibiliza push.",
        "[4,8]"
      ],
      [
        "Projeto em TypeScript",
        "O painel tipado aceita somente tarefas com os estados definidos. A saída continua compatível com a versão JavaScript.",
        [
          "Baixe o exemplo, compile com o comando da aula e execute o JavaScript gerado.",
          "Compare a saída e teste uma alteração no tipo ou nos dados."
        ],
        "tarefas.ts",
        "type Estado = \"pendente\" | \"concluida\";\ntype Tarefa = { titulo: string; estado: Estado };\ntype Resumo = { total: number; pendentes: number };\n\nfunction resumir(tarefas: readonly Tarefa[]): Resumo {\n  return {\n    total: tarefas.length,\n    pendentes: tarefas.filter(tarefa => tarefa.estado === \"pendente\").length,\n  };\n}\n\nconst tarefas: Tarefa[] = [\n  { titulo: \"Estudar funções\", estado: \"concluida\" },\n  { titulo: \"Praticar testes\", estado: \"pendente\" },\n];\nconsole.log(JSON.stringify(resumir(tarefas)));",
        "Troque um estado por arquivada e compile.",
        "O compilador recusa um valor que não pertence à união Estado.",
        "{\"total\":2,\"pendentes\":1}"
      ]
    ],
    "TypeScript"
  ]
];
