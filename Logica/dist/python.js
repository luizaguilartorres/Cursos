const pythonLessons = [
  [
    "Multiplique entradas para calcular uma saída.",
    "quantidade = 3\npreco = 12\nprint(quantidade * preco)",
    "Calcule cinco itens de oito reais.",
    "Use quantidade = 5 e preco = 8."
  ],
  [
    "Python associa nomes a valores e usa True e False para booleanos.",
    "nome = 'Ana'\npontos = 10\npontos += 5\nprint(nome, pontos, True)",
    "Some mais sete pontos.",
    "Use pontos += 7 antes de print."
  ],
  [
    "int converte texto inteiro. // e % calculam quociente e resto.",
    "caixas = '12'\nprint(int(caixas) + 2)\nprint(23 // 4, 23 % 4)",
    "Divida 31 pessoas em grupos de cinco.",
    "Use 31 // 5 e 31 % 5."
  ],
  [
    "Comparações produzem valores booleanos. == compara igualdade.",
    "pontos = 10\nprint(pontos >= 10, pontos > 10, pontos == 10)",
    "Teste o valor 9.",
    "Compare as três saídas."
  ],
  [
    "Use if, elif e else com blocos indentados.",
    "pontos = 75\nif pontos >= 90:\n    print('Ouro')\nelif pontos >= 70:\n    print('Prata')\nelse:\n    print('Bronze')",
    "Acrescente Platina a partir de 100.",
    "Teste a maior faixa primeiro."
  ],
  [
    "and exige ambas as condições. not inverte o resultado.",
    "minutos = 8\nvalido = type(minutos) is int and 1 <= minutos <= 180\nprint(valido)",
    "Aceite zero e teste o limite.",
    "Troque 1 <= por 0 <=."
  ],
  [
    "range exclui o limite final.",
    "for i in range(1, 6):\n    print(i)",
    "Mostre 2, 4, 6, 8 e 10.",
    "Use range(2, 11, 2)."
  ],
  [
    "Atualize o estado dentro do while para chegar à condição de parada.",
    "total = dias = 0\nwhile total < 60:\n    total += 20\n    dias += 1\nprint(dias, total)",
    "Aumente a meta para 65.",
    "São quatro dias e 80 minutos."
  ],
  [
    "Laços aninhados repetem o laço interno para cada valor externo.",
    "total = 0\nfor dia in range(1, 4):\n    for sessao in range(2):\n        total += 15\n    print(dia, total)",
    "Conte as sessões.",
    "Aumente um contador dentro do laço interno."
  ],
  [
    "Listas organizam registros e dicionários nomeiam campos.",
    "estudos = [{'materia': 'História', 'minutos': 15}, {'materia': 'SQL', 'minutos': 25}]\nfor estudo in estudos:\n    print(estudo['materia'])",
    "Mostre apenas a última matéria.",
    "Use estudos[-1]['materia']."
  ],
  [
    "def cria funções e return devolve um resultado.",
    "def total_minutos(registros):\n    return sum(item['minutos'] for item in registros)\n\nprint(total_minutos([{'minutos': 25}, {'minutos': 15}]))",
    "Calcule a média.",
    "Divida por len(registros) quando a lista tiver itens."
  ],
  [
    "Uma compreensão filtra e transforma registros. sum resume os valores.",
    "estudos = [('História', 15), ('SQL', 25), ('História', 20)]\nduracoes = [min for materia, min in estudos if materia == 'História']\nprint(duracoes, sum(duracoes))",
    "Some todas as matérias.",
    "Retire a condição if."
  ],
  [
    "A busca binária reduz o intervalo numa lista ordenada.",
    "def buscar(lista, alvo):\n    inicio, fim = 0, len(lista) - 1\n    while inicio <= fim:\n        meio = (inicio + fim) // 2\n        if lista[meio] == alvo:\n            return meio\n        if lista[meio] < alvo:\n            inicio = meio + 1\n        else:\n            fim = meio - 1\n    return -1\n\nprint(buscar([3, 7, 10, 21], 21))",
    "Busque 20 e teste uma lista vazia.",
    "Ambos devolvem -1."
  ],
  [
    "A ordenação por seleção busca o menor valor restante a cada rodada.",
    "numeros = [25, 5, 30, 10]\nfor i in range(len(numeros) - 1):\n    menor = min(range(i, len(numeros)), key=lambda j: numeros[j])\n    numeros[i], numeros[menor] = numeros[menor], numeros[i]\nprint(numeros)",
    "Ordene de forma decrescente.",
    "Use max em vez de min."
  ],
  [
    "A recursão precisa de um caso base.",
    "def soma_ate(n):\n    if n < 0:\n        raise ValueError('Use um valor não negativo')\n    return 0 if n == 0 else n + soma_ate(n - 1)\n\nprint(soma_ate(4))",
    "Reescreva com um laço.",
    "Some de 1 a n usando range(1, n + 1)."
  ],
  [
    "Imprimir o índice e a soma parcial ajuda a localizar uma falha.",
    "valores = [10, 20, 30]\nsoma = 0\nfor i in range(1, len(valores)):\n    soma += valores[i]\n    print(i, soma)\nprint(soma / len(valores))",
    "Corrija a média.",
    "Comece range em 0 para obter 20."
  ],
  [
    "Teste valores abaixo, no limite e acima.",
    "def atingiu(total, meta):\n    return meta > 0 and total >= meta\n\nfor total, meta, esperado in [(59, 60, False), (60, 60, True), (61, 60, True)]:\n    assert atingiu(total, meta) == esperado\nprint('Testes passaram')",
    "Teste a meta zero.",
    "Use assert not atingiu(5, 0)."
  ],
  [
    "Monte um relatório com uma lista e subtotais por matéria.",
    "def relatorio(registros, meta):\n    if type(meta) is not int or meta <= 0:\n        raise ValueError('Meta inválida')\n    totais = {}\n    for materia, minutos in registros:\n        if not materia.strip() or type(minutos) is not int or minutos <= 0:\n            raise ValueError('Sessão inválida')\n        chave = materia.strip()\n        totais[chave] = totais.get(chave, 0) + minutos\n    total = sum(totais.values())\n    return {'total': total, 'sessoes': len(registros), 'meta_atingida': total >= meta, 'por_materia': totais}\n\nprint(relatorio([('SQL', 25), ('História', 15), ('SQL', 20)], 60))",
    "Acrescente a média por sessão.",
    "Divida total por len(registros), retornando zero na lista vazia."
  ]
];
