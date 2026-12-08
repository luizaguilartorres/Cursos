const course = [
  [
    "Primeiros passos",
    "Iniciante",
    "Prepare uma pasta de trabalho e entenda o que uma macro faz.",
    "▷",
    [
      [
        "Sua primeira macro",
        "VBA significa Visual Basic for Applications. No Excel, uma macro pode executar uma sequência de ações. Uma Sub agrupa essas instruções e MsgBox abre uma caixa de mensagem.",
        [
          "Crie uma pasta de trabalho em branco no Excel para computador e salve no formato Pasta de Trabalho Habilitada para Macro do Excel (.xlsm).",
          "Pressione Alt + F11 para abrir o Editor do VBA. Use Inserir → Módulo e cole o código. Para usar um exemplo .bas baixado, use Arquivo → Importar arquivo em vez de colar o arquivo inteiro.",
          "Posicione o cursor dentro de OlaVBA e pressione F5. No Excel, Alt + F8 também abre a lista de macros. Use uma pasta de prática e mantenha as configurações de segurança padrão."
        ],
        "Aula01.bas",
        `Option Explicit

Sub OlaVBA()
    MsgBox "Ola, VBA!"
End Sub`,
        "Troque a mensagem pelo nome de uma atividade que você quer automatizar.",
        "Edite o texto entre aspas, salve e execute a mesma macro novamente.",
        "Uma caixa mostra Ola, VBA! e pode ser fechada com OK."
      ],
      [
        "Gravador de macros e referências",
        "O Gravador de Macros traduz ações da interface para VBA. A gravação costuma refletir a sequência de cliques. Você pode editar a macro para apontar diretamente à célula que precisa alterar.",
        [
          "Na planilha de prática, ative Desenvolvedor em Arquivo → Opções → Personalizar Faixa de Opções.",
          "Na guia Desenvolvedor, clique em Gravar Macro, dê um nome diferente de DestacarTitulo, aplique negrito em A1 e pare a gravação. Inspecione o módulo gerado no editor.",
          "Execute o exemplo abaixo em um módulo padrão e veja a primeira planilha da pasta que contém o código."
        ],
        "Aula02.bas",
        `Option Explicit

Sub DestacarTitulo()
    With ThisWorkbook.Worksheets(1).Range("A1")
        .Value2 = "Materias"
        .Font.Bold = True
    End With
End Sub`,
        "Faça B1 receber o cabeçalho Minutos em negrito.",
        "Altere o endereço dentro de Range e o texto atribuído a .Value2.",
        "A1 da primeira planilha mostra Materias em negrito."
      ],
      [
        "Variáveis e tipos",
        "Option Explicit exige que as variáveis sejam declaradas. Use String para texto, Long para inteiros, Double para números com casas decimais e Boolean para verdadeiro ou falso. O operador & concatena textos.",
        [
          "Abra a Janela Imediata no editor com Ctrl + G para ver a saída de Debug.Print.",
          "Execute MostrarMeta e identifique onde cada variável recebe um valor.",
          "Compare a saída ao trocar minutos de 45 para 25."
        ],
        "Aula03.bas",
        `Option Explicit

Sub MostrarMeta()
    Dim materia As String
    Dim minutos As Long
    Dim metaAtingida As Boolean

    materia = "VBA"
    minutos = 45
    metaAtingida = minutos >= 30

    Debug.Print materia & ": " & minutos & " min"
    Debug.Print metaAtingida
End Sub`,
        "Calcule quantas horas correspondem aos minutos de estudo.",
        "Declare horas As Double e calcule minutos / 60.",
        "VBA: 45 min\nTrue"
      ]
    ]
  ],
  [
    "Lógica e procedimentos",
    "Iniciante",
    "Escreva regras, percorra dados e extraia cálculos reutilizáveis.",
    "▤",
    [
      [
        "Decisões com If",
        "If avalia uma condição. ElseIf avalia a próxima quando as anteriores falham. Else cobre os casos restantes. A ordem das condições determina o primeiro bloco executado.",
        [
          "Execute a macro com 25 minutos.",
          "Teste 0 e 30 minutos.",
          "Confirme a mensagem exibida em cada faixa na Janela Imediata."
        ],
        "Aula04.bas",
        `Option Explicit

Sub ClassificarSessao()
    Dim minutos As Long
    minutos = 25

    If minutos <= 0 Then
        Debug.Print "Informe um valor positivo"
    ElseIf minutos >= 30 Then
        Debug.Print "Meta atingida"
    Else
        Debug.Print "Em progresso"
    End If
End Sub`,
        "Inclua a mensagem Meta superada para 60 minutos ou mais.",
        "Teste minutos >= 60 antes de minutos >= 30.",
        "Em progresso"
      ],
      [
        "Laços e acumuladores",
        "For...Next repete um bloco com um contador. For Each percorre itens de uma coleção ou array. A função Array retorna um Variant que contém um array.",
        [
          "Some 20, 15 e 25 à mão.",
          "Execute a macro e veja o total na Janela Imediata.",
          "Coloque um ponto de interrupção em total = total + minutos com F9 e use F8 para acompanhar o acumulador."
        ],
        "Aula05.bas",
        `Option Explicit

Sub SomarDuracoes()
    Dim duracoes As Variant
    Dim minutos As Variant
    Dim total As Long

    duracoes = Array(20, 15, 25)
    For Each minutos In duracoes
        total = total + minutos
    Next minutos

    Debug.Print "Total: " & total
End Sub`,
        "Mostre quantas sessões duraram pelo menos 20 minutos.",
        "Adicione um contador Long. Dentro do laço, incremente-o quando minutos >= 20.",
        "Total: 60"
      ],
      [
        "Sub, Function e parâmetros",
        "Use Sub para executar ações e Function para devolver um resultado. Atribua o resultado ao próprio nome da função. ByVal entrega ao procedimento uma cópia do valor do argumento.",
        [
          "Execute TestarMinutos e siga a chamada de MinutosRestantes.",
          "Calcule o resultado esperado para 35 de 60 minutos.",
          "Teste 70 de 60 minutos e confira o retorno zero."
        ],
        "Aula06.bas",
        `Option Explicit

Private Function MinutosRestantes(ByVal feitos As Long, ByVal meta As Long) As Long
    If feitos < meta Then
        MinutosRestantes = meta - feitos
    End If
End Function

Sub TestarMinutos()
    Debug.Print MinutosRestantes(35, 60)
    Debug.Print MinutosRestantes(70, 60)
End Sub`,
        "Crie uma função MetaAtingida que devolva Boolean.",
        "Atribua feitos >= meta ao nome da função e teste os dois casos com Debug.Print.",
        "25\n0"
      ]
    ]
  ],
  [
    "Objetos do Excel",
    "Intermediário",
    "Aponte para a pasta, a planilha e o intervalo certos.",
    "◇",
    [
      [
        "Workbook, Worksheet e Set",
        "Workbook é uma pasta de trabalho e Worksheet é uma planilha. ThisWorkbook aponta para a pasta que contém o código. Set atribui uma referência a um objeto.",
        [
          "Insira o código em uma pasta de trabalho de prática com pelo menos uma planilha.",
          "Execute IdentificarPlanilha e compare o nome exibido com o nome da primeira aba.",
          "Abra outra pasta e execute a macro pelo editor na pasta original. Veja qual nome aparece."
        ],
        "Aula07.bas",
        `Option Explicit

Sub IdentificarPlanilha()
    Dim pasta As Workbook
    Dim planilha As Worksheet

    Set pasta = ThisWorkbook
    Set planilha = pasta.Worksheets(1)

    Debug.Print pasta.Name
    Debug.Print planilha.Name
End Sub`,
        "Liste os nomes de todas as planilhas da pasta.",
        "Use For Each planilha In pasta.Worksheets e imprima planilha.Name no laço.",
        "A Janela Imediata mostra o nome do arquivo e o nome da primeira planilha."
      ],
      [
        "Ler e gravar com Range e Cells",
        "Range aceita endereços como A1:B3. Cells usa índices de linha e coluna a partir de 1. Value2 lê ou grava o conteúdo sem conversão para os tipos Date e Currency do VBA.",
        [
          "Use uma planilha de prática com A1:B2 livres.",
          "Execute PreencherSessao e confira os valores escritos.",
          "Altere a segunda linha e execute de novo."
        ],
        "Aula08.bas",
        `Option Explicit

Sub PreencherSessao()
    Dim planilha As Worksheet
    Set planilha = ThisWorkbook.Worksheets(1)

    planilha.Range("A1").Value2 = "Materia"
    planilha.Range("B1").Value2 = "Minutos"
    planilha.Cells(2, 1).Value2 = "VBA"
    planilha.Cells(2, 2).Value2 = 25

    Debug.Print planilha.Range("B2").Value2
End Sub`,
        "Acrescente Git e 15 na linha 3.",
        "Mantenha as colunas 1 e 2 e troque o primeiro argumento de Cells para 3.",
        "A1:B2 mostra os cabeçalhos e a sessão VBA de 25 minutos. A Janela Imediata mostra 25."
      ],
      [
        "Encontrar a última linha",
        "Cells(Rows.Count, coluna).End(xlUp) funciona como Ctrl + seta para cima a partir da última linha. Nesta aula, a coluna A tem um cabeçalho e a última célula da coluna fica livre.",
        [
          "Use a primeira planilha de prática. Ponha Materia em A1, VBA em A2 e SQL em A4. Deixe A3 vazia.",
          "Execute UltimaMateria e confira a linha na Janela Imediata.",
          "Apague os dados abaixo do cabeçalho e teste novamente."
        ],
        "Aula09.bas",
        `Option Explicit

Sub UltimaMateria()
    Dim planilha As Worksheet
    Dim ultimaLinha As Long
    Set planilha = ThisWorkbook.Worksheets(1)

    ultimaLinha = planilha.Cells(planilha.Rows.Count, 1).End(xlUp).Row
    If ultimaLinha = 1 Then
        Debug.Print "Sem dados"
    Else
        Debug.Print "Ultima linha: " & ultimaLinha
    End If
End Sub`,
        "Obtenha a última linha preenchida da coluna B.",
        "Troque o índice da coluna de 1 para 2 e teste com valores em linhas diferentes.",
        "Com SQL em A4, a saída é Ultima linha: 4. Com apenas o cabeçalho, a saída é Sem dados."
      ]
    ]
  ],
  [
    "Tabelas, arrays e depuração",
    "Intermediário",
    "Trabalhe com grupos de dados e descubra onde a macro falha.",
    "▦",
    [
      [
        "Tabelas com ListObject",
        "Uma tabela do Excel é representada por ListObject. ListRows.Add acrescenta uma linha. A propriedade Range da nova ListRow permite preencher as células relativas àquela linha.",
        [
          "Na primeira planilha, escreva Materia e Minutos em A1:B1 e preencha uma sessão em A2:B2.",
          "Selecione A1:B2, use Inserir → Tabela, confirme que há cabeçalhos e mude o nome da tabela para tblSessoes na guia de Design da Tabela.",
          "Execute AdicionarNaTabela e confira a linha acrescentada. Cada execução inclui uma nova sessão."
        ],
        "Aula10.bas",
        `Option Explicit

Sub AdicionarNaTabela()
    Dim tabela As ListObject
    Dim novaLinha As ListRow

    Set tabela = ThisWorkbook.Worksheets(1).ListObjects("tblSessoes")
    Set novaLinha = tabela.ListRows.Add
    novaLinha.Range.Cells(1, 1).Value2 = "VBA"
    novaLinha.Range.Cells(1, 2).Value2 = 25
End Sub`,
        "Mostre o número de linhas de dados depois de inserir a sessão.",
        "Use Debug.Print tabela.ListRows.Count no final da macro.",
        "A tabela tblSessoes ganha uma linha com VBA e 25."
      ],
      [
        "Ler blocos em um array",
        "Value2 devolve um array bidimensional para um intervalo com várias células. Use a primeira dimensão para linhas e a segunda para colunas. LBound e UBound indicam os limites.",
        [
          "Escreva VBA e 20 em A2:B2, SQL e 15 em A3:B3 e VBA e 25 em A4:B4.",
          "Execute SomarEmMemoria e confira o resultado na Janela Imediata.",
          "Inspecione dados(linha, 2) com F8 para ver cada duração."
        ],
        "Aula11.bas",
        `Option Explicit

Sub SomarEmMemoria()
    Dim dados As Variant
    Dim linha As Long
    Dim total As Double

    dados = ThisWorkbook.Worksheets(1).Range("A2:B4").Value2
    For linha = LBound(dados, 1) To UBound(dados, 1)
        total = total + dados(linha, 2)
    Next linha

    Debug.Print total
End Sub`,
        "Some apenas as sessões de VBA.",
        "Teste dados(linha, 1) = \"VBA\" antes de acrescentar os minutos ao total. O resultado é 45.",
        "60"
      ],
      [
        "Depuração e tratamento de erros",
        "F8 executa uma instrução por vez. On Error GoTo encaminha erros de execução a um bloco que pode explicar a falha. Exit Sub impede que o bloco de erro rode no caminho normal.",
        [
          "Teste em uma pasta sem uma planilha chamada Sessoes.",
          "Crie a planilha Sessoes, preencha A1 com Materia e execute novamente.",
          "Use F8 e inspecione Err.Number e Err.Description na Janela Imediata quando houver erro."
        ],
        "Aula12.bas",
        `Option Explicit

Sub LerCabecalho()
    Dim planilha As Worksheet
    On Error GoTo Falha

    Set planilha = ThisWorkbook.Worksheets("Sessoes")
    Debug.Print planilha.Range("A1").Value2
    Exit Sub

Falha:
    MsgBox "Erro " & Err.Number & ": " & Err.Description, vbExclamation
End Sub`,
        "Acrescente à mensagem de erro o nome da aba que a macro esperava.",
        "Inclua o texto Sessoes na mensagem sem remover o número e a descrição do erro.",
        "Sem a aba, uma mensagem apresenta o erro 9. Com a aba preparada, a Janela Imediata imprime Materia."
      ]
    ]
  ],
  [
    "Automação e desempenho",
    "Avançado",
    "Valide entradas, reaja a alterações e reduza operações no Excel.",
    "⚡",
    [
      [
        "Validar entrada com Application.InputBox",
        "Application.InputBox com Type:=1 solicita um número. Cancelar devolve Boolean False. Use VarType para distinguir o cancelamento do número zero. Fix permite conferir se o número tem parte decimal.",
        [
          "Execute PedirDuracao e digite 25.",
          "Repita com 0, -5 e um número decimal.",
          "Clique em Cancelar e confira que a macro termina sem escrever na Janela Imediata."
        ],
        "Aula13.bas",
        `Option Explicit

Sub PedirDuracao()
    Dim entrada As Variant
    entrada = Application.InputBox("Quantos minutos?", "Sessao", Type:=1)

    If VarType(entrada) = vbBoolean Then Exit Sub
    If entrada < 1 Or entrada > 1440 Or entrada <> Fix(entrada) Then
        MsgBox "Informe um inteiro de 1 a 1440.", vbExclamation
        Exit Sub
    End If

    Debug.Print CLng(entrada) & " min"
End Sub`,
        "Adapte a validação para aceitar só sessões de até 180 minutos.",
        "Altere o limite na condição e atualize a mesma informação na mensagem.",
        "Com 25, a saída é 25 min. Valores fora do intervalo e decimais exibem a mensagem de validação."
      ],
      [
        "Eventos de planilha",
        "Worksheet_Change é executado quando o usuário ou um código altera células da planilha. Target pode representar várias células. Intersect retorna Nothing quando os intervalos não se cruzam.",
        [
          "No Editor do VBA, abra com dois cliques a planilha de prática no Explorador de Projetos. Cole o exemplo no módulo dessa planilha, com uma única linha Option Explicit e um único Worksheet_Change.",
          "Abra a Janela Imediata e edite A2, depois B2. Retorne ao editor para verificar a saída.",
          "Cole valores em B3:B4 de uma vez e observe o endereço registrado. O evento reage a edições e não ao recálculo de fórmulas."
        ],
        "Aula14.txt",
        `Option Explicit

Private Sub Worksheet_Change(ByVal Target As Range)
    Dim alteradas As Range
    Set alteradas = Application.Intersect(Target, Me.Range("B2:B100"))

    If alteradas Is Nothing Then Exit Sub
    Debug.Print "Duracao alterada em " & alteradas.Address
End Sub`,
        "Observe também a coluna A das linhas 2 a 100.",
        "Use Me.Range(\"A2:B100\") como segundo argumento de Intersect.",
        "Editar B2 registra Duracao alterada em $B$2. Editar A2 não registra nada."
      ],
      [
        "Escrita em bloco e estado do Excel",
        "Escrever um array em um intervalo reduz as chamadas ao Excel. ScreenUpdating controla o redesenho da janela. Quando você mudar essa configuração, guarde e restaure seu valor anterior mesmo se ocorrer um erro.",
        [
          "Use uma planilha de prática com a coluna D livre. Execute PreencherEmBloco.",
          "Confira D2 e D501. O destino tem o mesmo tamanho que o array.",
          "Leia o caminho de erro e veja em que linha ScreenUpdating é restaurado."
        ],
        "Aula15.bas",
        `Option Explicit

Sub PreencherEmBloco()
    Dim dados(1 To 500, 1 To 1) As Variant
    Dim linha As Long
    Dim telaAnterior As Boolean
    Dim mensagem As String

    telaAnterior = Application.ScreenUpdating
    On Error GoTo Falha
    Application.ScreenUpdating = False

    For linha = LBound(dados, 1) To UBound(dados, 1)
        dados(linha, 1) = linha
    Next linha
    ThisWorkbook.Worksheets(1).Range("D2").Resize(500, 1).Value2 = dados

Finalizar:
    Application.ScreenUpdating = telaAnterior
    If Len(mensagem) > 0 Then MsgBox mensagem, vbExclamation
    Exit Sub

Falha:
    mensagem = Err.Description
    Resume Finalizar
End Sub`,
        "Escreva apenas 100 números, usando o tamanho do array também para definir Resize.",
        "Troque o limite do array para 100 e passe UBound(dados, 1) para Resize.",
        "A coluna D recebe os números de 1 a 500, de D2 a D501."
      ]
    ]
  ],
  [
    "Projeto final",
    "Avançado",
    "Monte um painel de estudos, gere o resumo e confira os resultados.",
    "✓",
    [
      [
        "Preparar as abas do painel",
        "O projeto guarda os dados em Sessoes e escreve o relatório em Resumo. O módulo tem duas macros públicas. PrepararPainel cria e formata as abas. Na primeira criação, a aba Sessoes ganha dados de exemplo.",
        [
          "Crie uma nova pasta .xlsm. Na seção Projeto final da página, baixe PainelEstudos.bas e importe o arquivo pelo Editor do VBA.",
          "Execute PrepararPainel com Alt + F8. Confira as abas Sessoes e Resumo e leia a macro de preparação no editor.",
          "Cole o exemplo desta aula em outro módulo padrão da mesma pasta e execute ConferirAbasPainel."
        ],
        "Aula16.bas",
        `Option Explicit

Sub ConferirAbasPainel()
    With ThisWorkbook
        Debug.Print .Worksheets("Sessoes").Range("A1").Value2
        Debug.Print .Worksheets("Resumo").Range("D1").Value2
    End With
End Sub`,
        "Execute PrepararPainel outra vez e confira se as três sessões de exemplo continuam sendo três.",
        "A macro preenche os exemplos só quando a aba Sessoes acaba de ser criada.",
        "As abas foram criadas. A Janela Imediata mostra Materia e Indicador."
      ],
      [
        "Gerar e atualizar o resumo",
        "AtualizarResumo lê as duas colunas da aba Sessoes. Uma linha válida traz uma matéria em texto e uma duração inteira entre 1 e 1440. A macro agrupa matérias ignorando maiúsculas e espaços nas extremidades e recalcula o total.",
        [
          "Na pasta do projeto criada na aula anterior, execute AtualizarResumo com os dados iniciais.",
          "Na aba Resumo, confira as colunas A:B com os totais e D:E com os indicadores. Rode o exemplo abaixo em um módulo padrão da mesma pasta.",
          "Adicione Git e 15 à aba Sessoes e gere o resumo de novo. Você também pode inserir uma forma na aba Resumo e atribuir a macro AtualizarResumo pelo menu de contexto."
        ],
        "Aula17.bas",
        `Option Explicit

Sub MostrarIndicadores()
    With ThisWorkbook.Worksheets("Resumo")
        Debug.Print "Total: " & .Range("E2").Value2
        Debug.Print "Linhas ignoradas: " & .Range("E3").Value2
    End With
End Sub`,
        "Acrescente mais 10 minutos para vba em minúsculas e gere o resumo.",
        "A aba Resumo deve manter uma única linha VBA, agora com 70 minutos. Se Git estiver na lista, o total geral será 105.",
        "Com os dados iniciais: VBA = 60, SQL = 20, Total = 80 e Linhas ignoradas = 0."
      ],
      [
        "Testar e salvar o painel",
        "Teste as regras com dados conhecidos. Debug.Assert pausa o código quando uma condição é falsa. Uma boa verificação cobre o resultado inicial, a repetição da macro, as entradas inválidas e o caso sem dados.",
        [
          "Em uma cópia nova do projeto com as três sessões originais, adicione uma linha com VBA e -5. Rode AtualizarResumo.",
          "Execute TestarResumoInicial no mesmo arquivo. Se uma asserção parar, confira as células em Resumo e encerre ou reinicie a execução pelo editor.",
          "Teste uma base vazia em uma cópia, excluindo somente os dados abaixo dos cabeçalhos em Sessoes. Atualize e confira que o total cai a zero e as linhas detalhadas somem. Salve o .xlsm e reabra para conferir a persistência."
        ],
        "Aula18.bas",
        `Option Explicit

Sub TestarResumoInicial()
    With ThisWorkbook.Worksheets("Resumo")
        Debug.Assert .Range("A2").Value2 = "VBA"
        Debug.Assert .Range("B2").Value2 = 60
        Debug.Assert .Range("A3").Value2 = "SQL"
        Debug.Assert .Range("B3").Value2 = 20
        Debug.Assert .Range("E2").Value2 = 80
        Debug.Assert .Range("E3").Value2 = 1
    End With
    Debug.Print "Verificacoes passaram."
End Sub`,
        "Execute AtualizarResumo duas vezes com os mesmos dados e confira se os totais continuam iguais.",
        "O relatório é gerado a partir de Sessoes em toda execução. Compare os indicadores e confira se nenhuma linha foi duplicada.",
        "Verificacoes passaram. O total segue em 80 e a duração negativa conta como uma linha ignorada."
      ]
    ]
  ]
];
