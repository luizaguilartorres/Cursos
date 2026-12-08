Attribute VB_Name = "PainelEstudos"
Option Explicit

Private Const ABA_DADOS As String = "Sessoes"
Private Const ABA_RESUMO As String = "Resumo"

Public Sub PrepararPainel()
    Dim sessoes As Worksheet
    Dim resumo As Worksheet

    On Error GoTo Falha
    Set sessoes = LocalizarPlanilha(ABA_DADOS)
    Set resumo = LocalizarPlanilha(ABA_RESUMO)

    If Not sessoes Is Nothing Then ConferirCabecalhos sessoes, "A1", "B1", "Materia", "Minutos"
    If Not resumo Is Nothing Then
        ConferirCabecalhos resumo, "A1", "B1", "Materia", "Total (min)"
        ConferirCabecalhos resumo, "D1", "E1", "Indicador", "Valor"
    End If

    If sessoes Is Nothing Then
        Set sessoes = CriarPlanilha(ABA_DADOS)
        With sessoes
            .Range("A1").Value2 = "Materia"
            .Range("B1").Value2 = "Minutos"
            .Range("A2").Value2 = "VBA"
            .Range("B2").Value2 = 25
            .Range("A3").Value2 = "SQL"
            .Range("B3").Value2 = 20
            .Range("A4").Value2 = "VBA"
            .Range("B4").Value2 = 35
        End With
    End If

    If resumo Is Nothing Then
        Set resumo = CriarPlanilha(ABA_RESUMO)
        resumo.Range("A1").Value2 = "Materia"
        resumo.Range("B1").Value2 = "Total (min)"
        resumo.Range("D1").Value2 = "Indicador"
        resumo.Range("E1").Value2 = "Valor"
        resumo.Range("D2").Value2 = "Total geral (min)"
        resumo.Range("D3").Value2 = "Linhas ignoradas"
    End If

    FormatarCabecalho sessoes.Range("A1:B1")
    FormatarCabecalho resumo.Range("A1:B1")
    FormatarCabecalho resumo.Range("D1:E1")
    sessoes.Columns("A").ColumnWidth = 24
    sessoes.Columns("B").ColumnWidth = 14
    resumo.Columns("A").ColumnWidth = 24
    resumo.Columns("B").ColumnWidth = 16
    resumo.Columns("D").ColumnWidth = 22
    resumo.Columns("E").ColumnWidth = 12
    Exit Sub

Falha:
    MsgBox "Falha ao preparar o painel: " & Err.Description, vbExclamation
End Sub

Public Sub AtualizarResumo()
    Dim sessoes As Worksheet
    Dim resumo As Worksheet
    Dim totais As Object
    Dim materias As Collection
    Dim dados As Variant
    Dim saida() As Variant
    Dim materia As String
    Dim minutos As Long
    Dim totalGeral As Double
    Dim ignoradas As Long
    Dim ultimaLinha As Long
    Dim linha As Long

    On Error GoTo Falha
    Set sessoes = LocalizarPlanilha(ABA_DADOS)
    Set resumo = LocalizarPlanilha(ABA_RESUMO)
    If sessoes Is Nothing Or resumo Is Nothing Then
        MsgBox "Execute PrepararPainel primeiro.", vbInformation
        Exit Sub
    End If
    ConferirCabecalhos sessoes, "A1", "B1", "Materia", "Minutos"
    ConferirCabecalhos resumo, "A1", "B1", "Materia", "Total (min)"
    ConferirCabecalhos resumo, "D1", "E1", "Indicador", "Valor"

    Set totais = CreateObject("Scripting.Dictionary")
    totais.CompareMode = vbTextCompare
    Set materias = New Collection

    ultimaLinha = UltimaLinhaDados(sessoes)
    If ultimaLinha >= 2 Then
        dados = sessoes.Range("A2:B" & ultimaLinha).Value2
        For linha = 1 To UBound(dados, 1)
            If SessaoValida(dados(linha, 1), dados(linha, 2), materia, minutos) Then
                If Not totais.Exists(materia) Then
                    materias.Add materia
                    totais.Add materia, CDbl(0)
                End If
                totais(materia) = totais(materia) + minutos
                totalGeral = totalGeral + minutos
            ElseIf Not (IsEmpty(dados(linha, 1)) And IsEmpty(dados(linha, 2))) Then
                ignoradas = ignoradas + 1
            End If
        Next linha
    End If

    If materias.Count > 0 Then
        ReDim saida(1 To materias.Count, 1 To 2)
        For linha = 1 To materias.Count
            materia = materias(linha)
            ' Grave o nome como texto literal, mesmo quando ele comeca com "=".
            saida(linha, 1) = "'" & materia
            saida(linha, 2) = totais(materia)
        Next linha
    End If

    With resumo
        ultimaLinha = UltimaLinhaDados(resumo)
        If ultimaLinha >= 2 Then .Range("A2:B" & ultimaLinha).ClearContents
        If materias.Count > 0 Then .Range("A2").Resize(materias.Count, 2).Value2 = saida
        .Range("E2").Value2 = totalGeral
        .Range("E3").Value2 = ignoradas
    End With
    Exit Sub

Falha:
    MsgBox "Falha ao atualizar o resumo: " & Err.Description, vbExclamation
End Sub

Private Function SessaoValida(ByVal valorMateria As Variant, ByVal valorMinutos As Variant, _
                             ByRef materia As String, ByRef minutos As Long) As Boolean
    If VarType(valorMateria) <> vbString Or VarType(valorMinutos) <> vbDouble Then Exit Function

    materia = Trim$(valorMateria)
    If Len(materia) = 0 Then Exit Function
    If valorMinutos < 1 Or valorMinutos > 1440 Then Exit Function
    If valorMinutos <> Fix(valorMinutos) Then Exit Function

    minutos = CLng(valorMinutos)
    SessaoValida = True
End Function

Private Function UltimaLinhaDados(ByVal planilha As Worksheet) As Long
    Dim coluna As Long
    Dim linha As Long

    For coluna = 1 To 2
        With planilha.Cells(planilha.Rows.Count, coluna)
            linha = .Row
            If IsEmpty(.Value2) Then linha = .End(xlUp).Row
        End With
        If linha > UltimaLinhaDados Then UltimaLinhaDados = linha
    Next coluna
End Function

Private Function LocalizarPlanilha(ByVal nome As String) As Worksheet
    Dim aba As Object

    For Each aba In ThisWorkbook.Sheets
        If StrComp(aba.Name, nome, vbTextCompare) = 0 Then
            If Not TypeOf aba Is Worksheet Then
                Err.Raise vbObjectError + 100, "PainelEstudos", "O nome " & nome & " pertence a outra aba."
            End If
            Set LocalizarPlanilha = aba
            Exit Function
        End If
    Next aba
End Function

Private Function CriarPlanilha(ByVal nome As String) As Worksheet
    With ThisWorkbook
        Set CriarPlanilha = .Worksheets.Add(After:=.Sheets(.Sheets.Count))
    End With
    CriarPlanilha.Name = nome
End Function

Private Sub ConferirCabecalhos(ByVal planilha As Worksheet, ByVal primeiraCelula As String, _
                               ByVal segundaCelula As String, ByVal primeiroTexto As String, _
                               ByVal segundoTexto As String)
    If CStr(planilha.Range(primeiraCelula).Value2) <> primeiroTexto Or _
       CStr(planilha.Range(segundaCelula).Value2) <> segundoTexto Then
        Err.Raise vbObjectError + 101, "PainelEstudos", "Confira os cabecalhos da aba " & planilha.Name & "."
    End If
End Sub

Private Sub FormatarCabecalho(ByVal intervalo As Range)
    intervalo.Font.Bold = True
    intervalo.Font.Color = RGB(255, 255, 255)
    intervalo.Interior.Color = RGB(31, 92, 61)
End Sub
