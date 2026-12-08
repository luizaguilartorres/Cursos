const course = [
  [
    "Fundamentos de dados",
    "Base",
    "Transforme uma pergunta em dados que você pode analisar.",
    [
      [
        "Da pergunta à tabela",
        "Uma análise começa com uma pergunta que os dados conseguem responder. Neste curso, cada linha representa uma lista fictícia de exercícios. As colunas registram o identificador, a quantidade de questões e a duração em minutos.",
        [
          "Abra listas.csv, no ZIP do projeto.",
          "Identifique qual coluna mede a quantidade e qual mede a duração.",
          "Compare duas listas com o mesmo número de questões. Elas podem durar tempos diferentes."
        ],
        "CSV · exemplo",
        "id,questoes,minutos\n1,11,31.2\n2,18,48.6",
        "Qual coluna você tentaria prever a partir das questões?",
        "minutos é o alvo. questoes é a entrada. id identifica a linha."
      ],
      [
        "Tipos, unidades e qualidade",
        "Uma coluna numérica pode chegar como texto. Definir unidades e regras evita somar valores incompatíveis. Antes de calcular, verifique valores ausentes, duplicados e registros fora do intervalo.",
        [
          "Marque as linhas válidas no exemplo.",
          "Use id para identificar duplicidade.",
          "Mantenha a duração em minutos em todos os registros."
        ],
        "CSV · exercício",
        "id,questoes,minutos\n1,12,35\n2,18,\n3,8,-4\n1,12,35",
        "Quais problemas precisam ser resolvidos antes da análise?",
        "Há uma duração ausente, uma negativa e um ID repetido. A primeira linha de dados está válida."
      ],
      [
        "Média, mediana e distribuição",
        "A média divide a soma pelo número de observações. A mediana é o valor central após ordenar os números. Um valor muito grande pode puxar a média.",
        [
          "Calcule os dois valores à mão antes de executar.",
          "Rode o trecho em Python.",
          "Troque 90 por 30 e compare as duas medidas."
        ],
        "Python",
        "from statistics import mean, median\n\nduracoes = [20, 25, 30, 35, 90]\nprint(mean(duracoes))\nprint(median(duracoes))",
        "Por que a mediana é menor neste exemplo?",
        "O valor 90 pesa na soma usada pela média. A mediana depende da posição central, que é 30."
      ]
    ]
  ],
  [
    "Análise com Python",
    "Python",
    "Leia arquivos tabulares e transforme registros.",
    [
      [
        "Leia CSV com DictReader",
        "DictReader transforma cada linha em um dicionário cujas chaves são os nomes das colunas. Os valores chegam como texto, então converta os campos antes de calcular.",
        [
          "Baixe listas.csv e deixe o exemplo na mesma pasta.",
          "Use utf-8-sig para aceitar um marcador UTF-8 exportado por algumas planilhas.",
          "Execute o código e observe a primeira linha lida."
        ],
        "Python",
        "import csv\n\nwith open(\"listas.csv\", encoding=\"utf-8-sig\", newline=\"\") as arquivo:\n    linhas = csv.DictReader(arquivo)\n    primeira = next(linhas)\n    print(int(primeira[\"questoes\"]), float(primeira[\"minutos\"]))",
        "Como exibir a média de duração de todas as linhas?",
        "Percorra o leitor uma vez, converta minutos para float e use statistics.mean."
      ],
      [
        "Validação e duplicatas",
        "Uma função de importação deve dizer qual registro falhou. Verifique a conversão, a faixa e valores que não são finitos, como NaN. Um conjunto guarda IDs já vistos.",
        [
          "Rode o trecho e confira o comportamento para 25 e nan.",
          "Acrescente um valor negativo à lista de teste.",
          "Leia a função importar em pipeline.py para ver a validação por número de linha."
        ],
        "Python",
        "from math import isfinite\n\nfor texto in [\"25\", \"nan\", \"-4\"]:\n    minutos = float(texto)\n    valido = isfinite(minutos) and minutos > 0\n    print(texto, valido)",
        "Como detectar um ID repetido em várias linhas?",
        "Antes de guardar o ID em um set, use if id_registro in vistos. Assim a duplicata fica explícita."
      ],
      [
        "Agregue dados por faixa",
        "Agrupar linhas ajuda a comparar grupos de listas. Use uma faixa com nomes claros, conte registros e some as durações antes de calcular médias.",
        [
          "Separe as listas curtas das longas.",
          "Compare as quantidades antes de interpretar a média.",
          "Acrescente outra lista longa e rode os cálculos novamente."
        ],
        "Python",
        "from statistics import mean\n\nlistas = [(8, 24), (14, 38), (10, 32), (24, 62)]\ngrupos = {\"curtas\": [], \"longas\": []}\nfor questoes, minutos in listas:\n    faixa = \"curtas\" if questoes < 12 else \"longas\"\n    grupos[faixa].append(minutos)\n\nfor faixa, duracoes in grupos.items():\n    print(faixa, len(duracoes), mean(duracoes))",
        "Mude o limite para 15 questões e compare os grupos.",
        "A lista de 14 muda para curtas. Recalcule tamanho e média dos dois grupos."
      ]
    ]
  ],
  [
    "Consultas e análise com SQL",
    "SQL",
    "Faça perguntas ao SQLite e conecte as consultas ao Python.",
    [
      [
        "SELECT, filtros e ordenação",
        "SELECT escolhe as colunas. WHERE filtra linhas. ORDER BY define a ordem. O pipeline cria a tabela listas no banco de saída.",
        [
          "Execute python pipeline.py na pasta do projeto.",
          "Abra saida/estudos.db num cliente SQLite ou use o exemplo da aula 9.",
          "Filtre as listas com 20 ou mais questões."
        ],
        "SQL",
        "SELECT id, questoes, minutos\nFROM listas\nWHERE questoes >= 20\nORDER BY minutos DESC, id\nLIMIT 5;",
        "Mostre as cinco menores durações do grupo.",
        "Troque DESC por ASC. Preserve id para desempatar."
      ],
      [
        "GROUP BY e estatísticas",
        "GROUP BY reúne registros. COUNT conta as linhas, AVG calcula médias e ROUND arredonda para apresentação.",
        [
          "Separe as listas pela quantidade de questões.",
          "Compare a contagem e a média entre faixas.",
          "Use um critério de tamanho mínimo antes de interpretar um grupo."
        ],
        "SQL",
        "SELECT CASE WHEN questoes < 12 THEN 'curtas'\n            ELSE 'demais' END AS faixa,\n       COUNT(*) AS total,\n       ROUND(AVG(minutos), 2) AS media\nFROM listas\nGROUP BY faixa;",
        "Exiba grupos que tenham pelo menos cinco linhas.",
        "Acrescente HAVING COUNT(*) >= 5 depois de GROUP BY."
      ],
      [
        "SQLite pelo Python",
        "sqlite3 permite consultar um banco no próprio programa. Passe valores como parâmetros. A consulta e o valor ficam separados.",
        [
          "Depois de executar o projeto, rode o trecho na mesma pasta.",
          "Altere o limite para 25 e compare a quantidade.",
          "Observe o ponto de interrogação e a vírgula que forma a tupla."
        ],
        "Python",
        "import sqlite3\nfrom contextlib import closing\n\nwith closing(sqlite3.connect(\"saida/estudos.db\")) as banco:\n    consulta = \"SELECT COUNT(*) FROM listas WHERE questoes >= ?\"\n    total = banco.execute(consulta, (20,)).fetchone()[0]\n    print(total)",
        "Como mostrar a média em vez da contagem?",
        "Substitua COUNT(*) por AVG(minutos). Uma média sem registros pode retornar None."
      ]
    ]
  ],
  [
    "Automação de relatórios",
    "Automação",
    "Transforme etapas repetitivas em um comando reproduzível.",
    [
      [
        "Do CSV ao relatório",
        "Um pipeline recebe dados, valida, transforma e salva resultados. Separe as etapas em funções para conseguir testar cada uma.",
        [
          "Leia as funções importar, preparar_banco e executar em pipeline.py.",
          "Rode o projeto e observe os três arquivos de saída.",
          "Associe cada artefato à etapa que o produziu."
        ],
        "Fluxo da automação",
        "listas.csv → validação → consultas SQL → estudos.db\n                          treino e teste → relatorio.json\n                                          → previsoes.csv",
        "O que deve acontecer se o CSV estiver inválido?",
        "A importação deve parar com uma mensagem clara antes de gerar novos resultados."
      ],
      [
        "Parâmetros, caminhos e repetição",
        "Um comando configurável aceita entrada e saída como parâmetros. Gravar para uma pasta separada ajuda a comparar execuções. Repetir uma execução com os mesmos dados deve produzir os mesmos resultados.",
        [
          "Rode os dois comandos com pastas de saída diferentes.",
          "Abra os relatórios e compare as quantidades.",
          "Repita um comando e veja se o banco mantém 48 linhas."
        ],
        "Terminal",
        "python pipeline.py --teste 25 --saida saida-25\npython pipeline.py --teste 35 --saida saida-35",
        "Qual argumento muda a quantidade de registros de teste?",
        "--teste. Ele representa a porcentagem reservada para avaliação."
      ],
      [
        "Testes e mensagens de erro",
        "Um teste precisa dizer qual regra quebrou. Verifique a leitura, a separação de dados e a repetição da automação. Faça o programa encerrar com uma mensagem quando não puder continuar.",
        [
          "Rode os testes incluídos no ZIP.",
          "Crie uma cópia do CSV e altere um ID para duplicar outro.",
          "Execute com --entrada apontando para a cópia e observe a mensagem."
        ],
        "Terminal",
        "python -m unittest -v\npython pipeline.py --entrada listas-invalidas.csv --saida pratica-invalida",
        "Por que testar a repetição do pipeline?",
        "Ela verifica se o processo evita duplicar linhas e se as saídas continuam reproduzíveis."
      ]
    ]
  ],
  [
    "Primeiros modelos de machine learning",
    "Machine learning",
    "Entenda alvo, treino, referência e regressão.",
    [
      [
        "O que o modelo aprende",
        "Em aprendizado supervisionado, o modelo vê exemplos com a resposta conhecida. Regressão estima um número. Classificação escolhe uma categoria.",
        [
          "No CSV, identifique a entrada questoes e o alvo minutos.",
          "Compare prever uma duração com classificar uma lista como curta ou longa.",
          "Descreva o que o modelo deve receber na hora da previsão."
        ],
        "Esquema",
        "Entrada: 16 questões\nAlvo: minutos observados numa lista já feita\nPrevisão: minutos estimados para uma nova lista",
        "Prever se uma lista termina antes de 30 minutos é regressão ou classificação?",
        "Se a saída for apenas sim ou não, é classificação. Se a saída for a quantidade de minutos, é regressão."
      ],
      [
        "Referência antes do modelo",
        "Uma previsão de referência simples ajuda a interpretar ganhos. Para regressão, uma referência pode devolver sempre a média das durações de treino.",
        [
          "Calcule a média do treino.",
          "Use a mesma previsão para as duas linhas de teste.",
          "Compare essa referência com a regressão no laboratório."
        ],
        "Python",
        "from statistics import mean\n\ntreino = [20, 30, 40]\nreferencia = mean(treino)\nprint([referencia, referencia])",
        "Por que a média é calculada apenas com o treino?",
        "Ela faz parte do modelo de referência. Usar respostas de teste no cálculo compromete a comparação."
      ],
      [
        "Regressão linear",
        "A reta prevê b + a × questões. O coeficiente a indica quanto a previsão muda por questão. O ajuste usa as observações de treino para escolher a reta.",
        [
          "Use o laboratório para mudar o número de questões.",
          "Leia ajustar em pipeline.py e identifique a inclinação e o intercepto.",
          "Compare a previsão de 10 questões com a de 20."
        ],
        "Python",
        "def estimar(questoes, intercepto, inclinacao):\n    return intercepto + inclinacao * questoes\n\nprint(estimar(16, 9, 2.2))",
        "Com a mesma inclinação, o que muda ao aumentar o intercepto em 5?",
        "A previsão aumenta 5 minutos para qualquer tamanho de lista."
      ]
    ]
  ],
  [
    "Avaliação e interpretação",
    "Machine learning",
    "Meça erros em dados separados e reconheça limites.",
    [
      [
        "Divida em treino e teste",
        "Treino é usado para aprender a regra. Teste é usado para medir o resultado em observações separadas. Se houver registros repetidos ou sequências temporais reais, a divisão deve respeitar essa estrutura.",
        [
          "Veja o total de 48 observações no laboratório.",
          "Compare os tamanhos com 25% e 35% de teste.",
          "Conferir os IDs de treino e teste é uma forma de detectar sobreposição."
        ],
        "Python · com scikit-learn instalado",
        "from sklearn.model_selection import train_test_split\n\nquestoes = [[8], [12], [16], [20], [24], [28]]\nminutos = [25, 34, 44, 55, 62, 71]\nx_treino, x_teste, y_treino, y_teste = train_test_split(\n    questoes, minutos, test_size=0.33, random_state=42\n)",
        "O que usar se os dados chegarem em ordem temporal e a previsão for para o futuro?",
        "Separe observações antigas para treino e posteriores para teste, sem embaralhar."
      ],
      [
        "MAE e comparação de modelos",
        "O erro absoluto médio mede a distância média entre valores reais e previstos. Sua unidade é a mesma do alvo. Calcule a mesma métrica nas mesmas linhas para comparar modelos.",
        [
          "Calcule os erros de cada par do exemplo.",
          "Compare os dois valores de MAE no relatório do projeto.",
          "Mude a divisão do laboratório e veja se os erros variam."
        ],
        "Python",
        "from statistics import mean\n\nreais = [10, 20]\nprevistos = [8, 24]\nerros = [abs(real - previsto) for real, previsto in zip(reais, previstos)]\nprint(mean(erros))  # 3 minutos",
        "Um MAE de 3 significa que todo erro é exatamente 3?",
        "Os erros individuais podem ser diferentes. No exemplo, são 2 e 4."
      ],
      [
        "Vazamento de dados e limites",
        "Há vazamento quando o treino recebe informação que só estaria disponível depois ou no conjunto de teste. Uma boa avaliação também descreve a população e o intervalo que os dados cobrem.",
        [
          "Imagine adicionar ao modelo uma coluna escrita depois de concluir a lista.",
          "Separe as informações disponíveis antes da previsão.",
          "Consulte a faixa de questões antes de usar a reta para um tamanho muito maior."
        ],
        "Exemplo de revisão",
        "Disponível antes: número de questões.\nDisponível depois: duração observada.\nEntrada permitida para prever a duração: número de questões.",
        "Por que o resultado do laboratório não garante precisão em listas reais?",
        "Os dados foram gerados por uma regra fictícia. Listas reais podem variar por tema, dificuldade e condições de execução."
      ]
    ]
  ],
  [
    "Projeto de análise e IA",
    "Projeto",
    "Execute a automação, compare modelos e documente o resultado.",
    [
      [
        "Gere o relatório completo",
        "O projeto treina uma regressão simples em Python, consulta o SQLite e gera arquivos para reproduzir a análise. O laboratório usa a mesma base fictícia.",
        [
          "Baixe o ZIP e extraia na mesma pasta.",
          "Com Python 3.10 ou superior, execute o comando.",
          "Abra relatorio.json e confira registros, treino, teste e as duas métricas."
        ],
        "Terminal",
        "python pipeline.py --teste 25 --prever 16 --saida saida\npython -m unittest -v",
        "Quais arquivos resultam da execução?",
        "estudos.db, relatorio.json e previsoes.csv na pasta especificada."
      ],
      [
        "Compare duas execuções",
        "Uma divisão diferente muda quais registros o modelo vê. Compare o MAE de referência e o da regressão dentro de cada execução, nas mesmas linhas de teste.",
        [
          "Rode a divisão de 25% e a de 35% em pastas distintas.",
          "Leia previsoes.csv e procure um erro acima da média.",
          "Registre os dois resultados e a porcentagem usada em cada teste."
        ],
        "Terminal",
        "python pipeline.py --teste 25 --saida experimento-25\npython pipeline.py --teste 35 --saida experimento-35",
        "Se o MAE da regressão varia entre as duas divisões, isso invalida a análise?",
        "Não. É uma oportunidade de relatar a sensibilidade à divisão. Em um projeto maior, avalie com mais dados ou divisões adequadas."
      ],
      [
        "Apresente o resultado com limites claros",
        "Uma apresentação explica o que foi previsto, quais dados foram usados e onde a conclusão se aplica. Use o Git para guardar o código e um README para registrar como reproduzir.",
        [
          "Escreva a pergunta, a origem fictícia dos dados e a unidade do erro.",
          "Inclua as duas métricas e o comando usado.",
          "Registre uma melhoria possível, como testar dados novos com dificuldade registrada antes da execução."
        ],
        "Checklist do projeto",
        "Pergunta e descrição do CSV\nComando reproduzível e divisão de teste\nComparação entre referência e regressão\nUma limitação e uma próxima verificação",
        "Como explicar o resultado para alguém sem experiência em programação?",
        "Diga quanto a previsão errou em média, em minutos, nas listas separadas para teste e explique que os dados são fictícios."
      ]
    ]
  ]
];
