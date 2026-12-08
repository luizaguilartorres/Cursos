const course = [
  ["Importação e limpeza", "Iniciante", "Abra um CSV, aplique tipos e separe linhas inválidas.", "▤", [
    ["Importe um CSV e leia as etapas",
      "Cada transformação aparece em Etapas Aplicadas. O Editor Avançado mostra a sequência em M. let nomeia as etapas e in indica qual delas é devolvida.",
      ["Baixe e extraia os arquivos de prática. No Excel, abra Dados → Obter Dados → De Arquivo → De Texto/CSV e selecione sessoes_brutas.csv.", "Escolha UTF-8, delimitador ponto e vírgula e Transformar Dados. Abra Página Inicial → Editor Avançado.", "Para reproduzir o exemplo, substitua o conteúdo pelo código, ajuste o caminho e renomeie a consulta para SessoesBrutas. Carregue como somente conexão."],
      "SessoesBrutas.pq", `let
    Caminho = "C:\\Dados\\sessoes_brutas.csv",
    Fonte = Csv.Document(
        File.Contents(Caminho),
        [Delimiter=";", Encoding=65001, QuoteStyle=QuoteStyle.Csv]
    ),
    Cabecalhos = Table.PromoteHeaders(Fonte, [PromoteAllScalars=true])
in
    Cabecalhos`,
      "Inspecione as etapas Fonte e Cabecalhos na prévia.", "Clique nos nomes do painel Etapas Aplicadas para comparar a primeira linha antes e depois.", "A prévia mostra 11 linhas de dados e três colunas, Data, Materia e Minutos."],
    ["Tipos de dados e localidade",
      "A localidade orienta a leitura de datas e números. Nesta base, pt-BR interpreta 05/01/2026 como 5 de janeiro. Uma duração com texto gera erro ao converter.",
      ["No painel de consultas, clique com o botão direito em SessoesBrutas e escolha Referência.", "Renomeie para SessoesTipadas e substitua o conteúdo do Editor Avançado pelo exemplo.", "Confira o tipo Data e localize a linha com erro de conversão na coluna Minutos."],
      "SessoesTipadas.pq", `let
    Fonte = SessoesBrutas,
    Tipos = Table.TransformColumnTypes(
        Fonte,
        {{"Data", type date}, {"Materia", type text}, {"Minutos", type number}},
        "pt-BR"
    )
in
    Tipos`,
      "Mostre o valor original que causou o erro.", "Abra a etapa da consulta original ou clique na célula de erro para ver a mensagem.", "A data da primeira linha é 05/01/2026. A duração abc se torna um erro."],
    ["Limpe texto e remova dados inválidos",
      "Remova espaços e normalize a capitalização. Para este relatório, cada sessão deve ter data, matéria preenchida e duração inteira de 1 a 1440 minutos.",
      ["Crie uma referência de SessoesTipadas. Dê a ela o nome SessoesLimpas.", "Cole o exemplo no Editor Avançado e compare as etapas de remoção de erros, limpeza e filtro.", "Verifique que Excel, EXCEL e Excel com espaços ficam com a mesma grafia."],
      "SessoesLimpas.pq", `let
    SemErros = Table.RemoveRowsWithErrors(SessoesTipadas, {"Data", "Minutos"}),
    Materias = Table.TransformColumns(
        SemErros,
        {{"Materia", each Text.Proper(Text.Trim(_), "pt-BR"), type text}}
    ),
    Validas = Table.SelectRows(Materias, each
        [Data] <> null and [Materia] <> null and [Materia] <> ""
        and [Minutos] <> null and [Minutos] >= 1 and [Minutos] <= 1440
        and [Minutos] = Number.RoundDown([Minutos])
    ),
    Resultado = Table.TransformColumnTypes(Validas, {{"Minutos", Int64.Type}})
in
    Resultado`,
      "Descubra por que três registros saem da base.", "Compare a quantidade de linhas antes da remoção de erros e depois do filtro.", "Restam 8 sessões. Foram excluídos abc, a matéria vazia e a duração -5."]
  ]],
  ["Combinação de fontes", "Intermediário", "Acrescente linhas, importe uma pasta e mescle tabelas por chave.", "◇", [
    ["Acrescente consultas com as mesmas colunas",
      "Acrescentar empilha registros de duas tabelas. Os nomes das colunas guiam a combinação, então mantenha os mesmos nomes nas duas fontes.",
      ["Importe mensal/janeiro.csv e mensal/fevereiro.csv como na aula 1. Renomeie as consultas para Janeiro e Fevereiro.", "Em ambas, confirme Data como data e Minutos como número inteiro, utilizando a localidade pt-BR.", "No Editor, use Página Inicial → Nova Fonte → Outras Fontes → Consulta Nula. Dê à consulta o nome SessoesMensais e cole o exemplo no Editor Avançado."],
      "SessoesMensais.pq", `let
    Resultado = Table.Combine({Janeiro, Fevereiro})
in
    Resultado`,
      "Troque a ordem das tabelas e compare o resultado.", "Inverta Janeiro e Fevereiro dentro da lista. A contagem de linhas continua a mesma.", "A consulta combina quatro sessões de janeiro e quatro de fevereiro."],
    ["Combine todos os CSVs de uma pasta",
      "Folder.Contents lista os itens da pasta sem descer nas subpastas. Cada binário CSV é importado com o mesmo delimitador e seus cabeçalhos são promovidos antes de combinar.",
      ["Localize a subpasta mensal. Use apenas janeiro.csv e fevereiro.csv durante esta aula.", "Crie uma Consulta Nula chamada MensaisPasta. No Editor Avançado, cole o código e ajuste Caminho para a sua subpasta mensal.", "Confirme as oito linhas. Mantenha os arquivos mensais no mesmo formato."],
      "MensaisPasta.pq", `let
    Caminho = "C:\\Dados\\mensal",
    Arquivos = Folder.Contents(Caminho),
    Csvs = Table.SelectRows(Arquivos, each
        Text.Lower([Extension] ?? "") = ".csv" and Value.Is([Content], type binary)
    ),
    Tabelas = List.Transform(Csvs[Content], each
        Table.PromoteHeaders(
            Csv.Document(_, [Delimiter=";", Encoding=65001, QuoteStyle=QuoteStyle.Csv]),
            [PromoteAllScalars=true]
        )
    ),
    Combinado = if List.IsEmpty(Tabelas)
        then #table({"Data", "Materia", "Minutos"}, {})
        else Table.Combine(Tabelas),
    Tipos = Table.TransformColumnTypes(
        Combinado,
        {{"Data", type date}, {"Materia", type text}, {"Minutos", Int64.Type}},
        "pt-BR"
    )
in
    Tipos`,
      "Crie um arquivo notas.txt na mesma pasta e atualize a consulta.", "O filtro usa a extensão .csv e o conteúdo do tipo binário.", "A consulta tem oito sessões e ignora notas.txt."],
    ["Mescle sessões com categorias",
      "Uma junção à esquerda preserva as sessões e adiciona a categoria encontrada pela chave Materia. Uma tabela de categorias deve ter uma linha por matéria para evitar multiplicação de registros.",
      ["Importe categorias.csv e renomeie a consulta para Categorias. Confira os cabeçalhos Materia e Categoria.", "Crie uma referência de MensaisPasta chamada SessoesComCategoria e cole o exemplo no Editor Avançado.", "Inspecione a coluna aninhada antes e depois de expandir. Confira o número de linhas."],
      "SessoesComCategoria.pq", `let
    Juncao = Table.NestedJoin(
        MensaisPasta, {"Materia"}, Categorias, {"Materia"}, "Detalhes", JoinKind.LeftOuter
    ),
    Resultado = Table.ExpandTableColumn(Juncao, "Detalhes", {"Categoria"}, {"Categoria"})
in
    Resultado`,
      "Em uma cópia, remova Git da consulta Categorias e atualize.", "Git continua aparecendo. A categoria fica nula porque não houve correspondência.", "A consulta inicial continua com 8 linhas. Excel, Power Query e Git recebem suas categorias."]
  ]],
  ["Relatórios e auditoria", "Intermediário", "Agrupe sessões, crie uma coluna de mês e descubra por que uma linha foi rejeitada.", "▦", [
    ["Agrupe e some os minutos",
      "Table.Group cria um grupo para cada matéria. List.Sum soma a lista de minutos daquele grupo, e Table.RowCount devolve sua contagem de sessões.",
      ["Crie uma referência de SessoesLimpas chamada ResumoMateria.", "Cole o exemplo no Editor Avançado. Pela faixa de opções, a operação equivalente começa em Agrupar Por.", "Compare a soma e a contagem de cada matéria."],
      "ResumoMateria.pq", `let
    Resultado = Table.Group(SessoesLimpas, {"Materia"}, {
        {"TotalMinutos", each List.Sum([Minutos]), Int64.Type},
        {"Sessoes", each Table.RowCount(_), Int64.Type}
    })
in
    Resultado`,
      "Inclua a duração média em cada grupo.", "Acrescente uma terceira agregação com each List.Average([Minutos]) e type number.", "Excel 80 em 3 sessões, Power Query 90 em 3 e Git 30 em 2."],
    ["Crie um resumo por mês",
      "Date.StartOfMonth devolve o primeiro dia do mês. Usar uma data como chave preserva o ano e deixa a ordenação cronológica explícita.",
      ["Crie uma referência de SessoesComCategoria chamada ResumoMensal.", "Cole o exemplo no Editor Avançado e inspecione a coluna Mes antes do agrupamento.", "Confira a ordem dos meses depois de Table.Sort."],
      "ResumoMensal.pq", `let
    ComMes = Table.AddColumn(SessoesComCategoria, "Mes", each Date.StartOfMonth([Data]), type date),
    Totais = Table.Group(ComMes, {"Mes"}, {
        {"TotalMinutos", each List.Sum([Minutos]), Int64.Type}
    }),
    Resultado = Table.Sort(Totais, {{"Mes", Order.Ascending}})
in
    Resultado`,
      "Separe o total de cada mês por categoria.", "Adicione Categoria à lista de chaves da etapa Table.Group.", "Na base de dois meses, janeiro soma 95 e fevereiro soma 105."],
    ["Audite registros rejeitados com try",
      "try devolve um registro que permite verificar HasError antes de ler Value. Uma consulta de auditoria mostra a razão de cada rejeição enquanto o relatório usa os registros válidos.",
      ["Crie uma referência de SessoesBrutas chamada SessoesRejeitadas.", "Cole o exemplo no Editor Avançado. Navegue nas etapas e observe a coluna Motivo.", "Compare as três linhas rejeitadas com a base que você limpou na aula 3."],
      "SessoesRejeitadas.pq", `let
    Motivos = Table.AddColumn(SessoesBrutas, "Motivo", each
        let
            DataLida = try Date.FromText([Data], [Culture="pt-BR"]),
            Duracao = try Number.FromText([Minutos], "pt-BR"),
            MateriaLimpa = Text.Trim([Materia] ?? "")
        in
            if DataLida[HasError] then "Data inválida"
            else if DataLida[Value] = null then "Data vazia"
            else if MateriaLimpa = "" then "Matéria vazia"
            else if Duracao[HasError] then "Duração inválida"
            else if Duracao[Value] = null then "Duração vazia"
            else if Duracao[Value] < 1 or Duracao[Value] > 1440
                or Duracao[Value] <> Number.RoundDown(Duracao[Value]) then "Duração fora da regra"
            else null,
        type text
    ),
    Resultado = Table.SelectRows(Motivos, each [Motivo] <> null)
in
    Resultado`,
      "Adicione temporariamente uma data impossível ao CSV bruto e atualize a consulta.", "Confira se o motivo aponta o erro de data. Desfaça a edição ao terminar.", "A base inicial retorna três linhas rejeitadas e a coluna Motivo."]
  ]],
  ["Atualização e projeto", "Avançado", "Parametrize o caminho, carregue o relatório e teste uma atualização mensal.", "✓", [
    ["Transforme o caminho em parâmetro",
      "Um parâmetro de texto permite trocar a pasta de origem sem reescrever a consulta. A variável Caminho pode receber o valor do parâmetro.",
      ["No Editor, abra Página Inicial → Gerenciar Parâmetros e crie CaminhoPasta do tipo Texto com o caminho da pasta mensal.", "Edite MensaisPasta no Editor Avançado. Troque apenas a definição de Caminho pela linha do exemplo.", "Clique em Concluído. Verifique novamente os oito registros na prévia."],
      "parametro.txt", "Caminho = CaminhoPasta,",
      "Aponte o parâmetro para outra pasta com cópias dos mesmos CSVs.", "Altere o valor atual de CaminhoPasta e confira a prévia de MensaisPasta.", "A troca de caminho preserva o resultado com os mesmos arquivos."],
    ["Carregue e atualize no Excel",
      "O Power Query repete as etapas quando a origem muda. Carregue a saída do relatório em uma planilha. As consultas intermediárias podem ficar como somente conexão.",
      ["Carregue ResumoMensal como tabela em uma nova planilha pelo menu Fechar e Carregar Para ou pelo painel Consultas e Conexões.", "No material extraído, copie teste/marco.csv para a pasta mensal.", "No Excel, use Dados → Atualizar Tudo e aguarde o fim da atualização."],
      "atualizacao.txt", "Pasta inicial: janeiro.csv e fevereiro.csv\nArquivo de atualização: teste/marco.csv\nDestino: pasta mensal\nComando: Dados → Atualizar Tudo",
      "Remova a cópia de março da pasta mensal e atualize de novo.", "A lista de arquivos é relida pelo Power Query a cada atualização.", "Março entra com 15 minutos. Quando o arquivo sai, o relatório volta aos dois meses originais."],
    ["Projeto final e verificação de totais",
      "Acompanhe o total de registros e de minutos entre as etapas para detectar perdas ou duplicações. Uma junção usada apenas para adicionar categorias deve preservar a quantidade de sessões.",
      ["Consolide MensaisPasta, SessoesComCategoria e ResumoMensal. Use somente janeiro e fevereiro no primeiro teste.", "Crie uma Consulta Nula chamada Controle, cole o exemplo e confira as contagens e as somas.", "Copie teste/marco.csv para mensal, atualize o relatório e verifique de novo. Mantenha SessoesRejeitadas como auditoria da base bruta."],
      "Controle.pq", `let
    Antes = Table.RowCount(MensaisPasta),
    Depois = Table.RowCount(SessoesComCategoria),
    Detalhe = List.Sum(MensaisPasta[Minutos]) ?? 0,
    Resumo = List.Sum(ResumoMensal[TotalMinutos]) ?? 0,
    Resultado = #table(
        type table [Indicador = text, Valor = number],
        {{"Sessões de origem", Antes}, {"Sessões com categoria", Depois},
         {"Minutos de origem", Detalhe}, {"Minutos do resumo", Resumo}}
    )
in
    Resultado`,
      "Em uma cópia de Categorias, duplique a chave Excel e confira Controle.", "Remova a duplicata antes de concluir. Compare as contagens e as somas antes e depois da mesclagem.", "Base inicial: 8 sessões e 200 minutos em ambas as conferências. Com março: 9 sessões e 215 minutos."]
  ]]
];
