const course = [
  [
    "Fundamentos de Go",
    "Iniciante",
    "Instale as ferramentas e escreva seus primeiros programas.",
    "⌘",
    [
      [
        "Seu primeiro programa",
        "Um programa executável usa package main e começa na função main. import disponibiliza um pacote. go run compila e executa o arquivo.",
        [
          "Instale Go 1.22 ou superior e rode go version no terminal.",
          "Baixe Exemplo.go e abra um terminal na pasta onde salvou o arquivo.",
          "Rode go run Exemplo.go. Altere a mensagem, salve e execute novamente."
        ],
        "Exemplo.go",
        "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tfmt.Println(\"Olá, Go!\")\n\tfmt.Println(\"Meu primeiro programa.\")\n}",
        "Mostre uma terceira linha com o assunto que você quer estudar.",
        "Acrescente outra chamada de fmt.Println com o texto entre aspas.",
        "Olá, Go!\nMeu primeiro programa."
      ],
      [
        "Variáveis, tipos e conversões",
        "Go verifica os tipos na compilação. := declara uma variável local inferindo o tipo. Uma divisão inteira descarta a parte fracionária. Converta um dos valores para float64 quando precisar de decimais.",
        [
          "Localize os valores de tipo string, int e bool.",
          "Compare a divisão inteira com a divisão decimal.",
          "Altere a quantidade de minutos e observe a meta."
        ],
        "Exemplo.go",
        "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tmateria := \"Go\"\n\tminutos := 95\n\tconst meta = 90\n\tfmt.Printf(\"%s: %d min\\n\", materia, minutos)\n\tfmt.Println(\"Blocos completos:\", minutos/30)\n\tfmt.Printf(\"Horas: %.2f\\n\", float64(minutos)/60)\n\tfmt.Println(\"Meta atingida:\", minutos >= meta)\n}",
        "Mostre quantos minutos sobram depois dos blocos completos.",
        "Use minutos % 30. Para 95 minutos, sobram 5.",
        "Go: 95 min\nBlocos completos: 3\nHoras: 1.58\nMeta atingida: true"
      ],
      [
        "Entrada e erros",
        "fmt.Scanln lê valores do terminal até o fim da linha. Ele devolve a quantidade de itens lidos e um erro. Verifique o erro antes de usar o valor lido.",
        [
          "Digite 25 e pressione Enter.",
          "Repita com vinte para fazer a conversão falhar.",
          "Observe como return encerra main no caso inválido."
        ],
        "Exemplo.go",
        "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tvar minutos int\n\tfmt.Println(\"Quantos minutos você estudou?\")\n\tif _, err := fmt.Scanln(&minutos); err != nil || minutos < 1 {\n\t\tfmt.Println(\"Informe um inteiro positivo.\")\n\t\treturn\n\t}\n\tfmt.Printf(\"Sessão de %d minutos.\\n\", minutos)\n}",
        "Aceite apenas durações de 1 a 1440 minutos.",
        "Acrescente || minutos > 1440 à condição e ajuste a mensagem.",
        "Quantos minutos você estudou?\nSessão de 25 minutos."
      ]
    ]
  ],
  [
    "Decisões, laços e funções",
    "Iniciante",
    "Crie regras, percorra valores e divida problemas.",
    "▤",
    [
      [
        "Condições e switch",
        "if escolhe um bloco conforme uma expressão booleana. switch verifica casos em ordem. Um caso executado termina o switch normalmente, sem continuar no seguinte.",
        [
          "Leia a saída com minutos igual a 45.",
          "Altere para 60 e depois para 0.",
          "Identifique o limite que pertence à primeira faixa."
        ],
        "Exemplo.go",
        "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tminutos := 45\n\tswitch {\n\tcase minutos >= 60:\n\t\tfmt.Println(\"Meta atingida\")\n\tcase minutos > 0:\n\t\tfmt.Println(\"Em andamento\")\n\tdefault:\n\t\tfmt.Println(\"Ainda não começou\")\n\t}\n}",
        "Inclua a categoria Meta superada para 90 minutos ou mais.",
        "Coloque case minutos >= 90 antes do caso de 60.",
        "Em andamento"
      ],
      [
        "for, range e acumuladores",
        "Go usa for para repetição. Com range em um slice, você recebe o índice e o valor de cada posição. Um acumulador guarda o resultado parcial.",
        [
          "Acompanhe a soma a cada volta do for.",
          "Observe por que o número da sessão é i+1.",
          "Adicione 10 ao slice de durações e confira o total."
        ],
        "Exemplo.go",
        "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tsessoes := []int{20, 15, 25}\n\ttotal := 0\n\tfor i, minutos := range sessoes {\n\t\ttotal += minutos\n\t\tfmt.Printf(\"Sessão %d: %d min\\n\", i+1, minutos)\n\t}\n\tfmt.Println(\"Total:\", total)\n}",
        "Use range sem imprimir o índice.",
        "Declare for _, minutos := range sessoes, usando _ para ignorar o índice.",
        "Sessão 1: 20 min\nSessão 2: 15 min\nSessão 3: 25 min\nTotal: 60"
      ],
      [
        "Funções e múltiplos retornos",
        "Uma função declara os tipos dos parâmetros e dos resultados. Go permite devolver mais de um valor. É comum devolver o resultado junto com um erro.",
        [
          "Observe a assinatura de media.",
          "Teste uma lista sem sessões e acompanhe o erro retornado.",
          "Calcule a média do primeiro caso à mão e compare."
        ],
        "Exemplo.go",
        "package main\n\nimport (\n\t\"errors\"\n\t\"fmt\"\n)\n\nfunc media(duracoes []int) (float64, error) {\n\tif len(duracoes) == 0 {\n\t\treturn 0, errors.New(\"nenhuma sessão\")\n\t}\n\ttotal := 0\n\tfor _, minutos := range duracoes {\n\t\ttotal += minutos\n\t}\n\treturn float64(total) / float64(len(duracoes)), nil\n}\n\nfunc main() {\n\tresultado, err := media([]int{20, 35, 5})\n\tif err != nil {\n\t\tfmt.Println(err)\n\t\treturn\n\t}\n\tfmt.Printf(\"Média: %.1f min\\n\", resultado)\n\t_, err = media(nil)\n\tfmt.Println(err)\n}",
        "O que acontece se utilizar apenas a sessão de 25 minutos?",
        "O total é 25 e a quantidade é 1. A média é 25.0 min.",
        "Média: 20.0 min\nnenhuma sessão"
      ]
    ]
  ],
  [
    "Coleções e tipos próprios",
    "Intermediário",
    "Represente os dados com slices, mapas e structs.",
    "◇",
    [
      [
        "Arrays, slices e append",
        "Um array tem comprimento fixo. Um slice descreve uma sequência que pode ser ampliada usando append. Atribua o valor devolvido por append para atualizar o slice.",
        [
          "Identifique o array de dois elementos e o slice criado com [:].",
          "Observe a lista antes e depois de append.",
          "Use uma fatia para acessar somente as duas primeiras sessões."
        ],
        "Exemplo.go",
        "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tfixos := [2]int{20, 15}\n\tsessoes := append(fixos[:], 25)\n\tfmt.Println(\"Array:\", fixos)\n\tfmt.Println(\"Slice:\", sessoes)\n\tfmt.Println(\"Primeiras duas:\", sessoes[:2])\n}",
        "Como copiar o slice antes de editar um elemento?",
        "Use append([]int(nil), sessoes...) e altere a cópia. Fatias sozinhas podem compartilhar os mesmos dados.",
        "Array: [20 15]\nSlice: [20 15 25]\nPrimeiras duas: [20 15]"
      ],
      [
        "Mapas e consulta com ok",
        "Um map associa chaves a valores. Ao consultar uma chave, o segundo resultado informa se ela foi encontrada. Se quiser imprimir em ordem, reúna e ordene as chaves antes.",
        [
          "Acompanhe a soma das duas sessões de Go.",
          "Observe os valores de minutos e ok para SQL.",
          "Inclua mais uma matéria e confira a ordem após slices.Sort."
        ],
        "Exemplo.go",
        "package main\n\nimport (\n\t\"fmt\"\n\t\"slices\"\n)\n\nfunc main() {\n\ttotais := map[string]int{}\n\ttotais[\"Go\"] += 25\n\ttotais[\"Git\"] += 15\n\ttotais[\"Go\"] += 10\n\tvar materias []string\n\tfor materia := range totais {\n\t\tmaterias = append(materias, materia)\n\t}\n\tslices.Sort(materias)\n\tfor _, materia := range materias {\n\t\tfmt.Printf(\"%s: %d min\\n\", materia, totais[materia])\n\t}\n\tminutos, ok := totais[\"SQL\"]\n\tfmt.Println(minutos, ok)\n}",
        "O que distingue uma chave com valor 0 de uma chave ausente?",
        "As duas podem devolver 0. O booleano ok vale true apenas se a chave existir.",
        "Git: 15 min\nGo: 35 min\n0 false"
      ],
      [
        "Structs, métodos e ponteiros",
        "Uma struct agrupa campos. Um método recebe um valor de um tipo específico. Um receptor ponteiro permite que o método altere o objeto original.",
        [
          "Leia como a struct Sessao representa a matéria e a duração.",
          "Observe que Acrescentar usa *Sessao.",
          "Compare o rótulo antes e depois de acrescentar cinco minutos."
        ],
        "Exemplo.go",
        "package main\n\nimport \"fmt\"\n\ntype Sessao struct {\n\tMateria string\n\tMinutos int\n}\n\nfunc (s Sessao) Rotulo() string {\n\treturn fmt.Sprintf(\"%s: %d min\", s.Materia, s.Minutos)\n}\n\nfunc (s *Sessao) Acrescentar(minutos int) {\n\ts.Minutos += minutos\n}\n\nfunc main() {\n\tleitura := Sessao{Materia: \"Go\", Minutos: 25}\n\tfmt.Println(leitura.Rotulo())\n\tleitura.Acrescentar(5)\n\tfmt.Println(leitura.Rotulo())\n}",
        "O que muda ao retirar o asterisco do receptor de Acrescentar?",
        "O método passa a modificar uma cópia. O valor em leitura permanece com 25 minutos.",
        "Go: 25 min\nGo: 30 min"
      ]
    ]
  ],
  [
    "Organização, interfaces e arquivos",
    "Intermediário",
    "Divida programas e trabalhe com dados persistentes.",
    "◎",
    [
      [
        "Pacotes e módulos",
        "Pacotes agrupam arquivos de Go. Um módulo reúne pacotes relacionados e guarda sua configuração em go.mod. Nomes que começam com maiúscula ficam disponíveis para outro pacote.",
        [
          "Crie uma pasta para a prática e execute go mod init exemplo.local/estudos.",
          "Salve o código na pasta criada e execute go run . para rodar o pacote main inteiro.",
          "Execute go fmt ./... para formatar o código no módulo."
        ],
        "Exemplo.go",
        "package main\n\nimport (\n\t\"fmt\"\n\t\"strings\"\n)\n\nfunc normalizar(nome string) string {\n\treturn strings.TrimSpace(nome)\n}\n\nfunc main() {\n\tfmt.Println(normalizar(\"  Go  \"))\n}",
        "Qual linha de go.mod identifica o módulo?",
        "A linha module contém o nome usado no comando go mod init.",
        "Go"
      ],
      [
        "Interfaces e composição",
        "Uma interface descreve um conjunto de métodos. Um tipo que fornece esses métodos satisfaz a interface automaticamente. Uma função pode receber qualquer implementação que cumpra esse contrato.",
        [
          "Identifique o método exigido por Material.",
          "Veja o comportamento dos dois tipos diferentes.",
          "Acrescente outro tipo com um método Rotulo e inclua uma instância na lista."
        ],
        "Exemplo.go",
        "package main\n\nimport \"fmt\"\n\ntype Material interface {\n\tRotulo() string\n}\n\ntype Livro struct{ Titulo string }\n\nfunc (l Livro) Rotulo() string { return l.Titulo + \" · livro\" }\n\ntype Video struct{ Titulo string }\n\nfunc (v Video) Rotulo() string { return v.Titulo + \" · vídeo\" }\n\nfunc main() {\n\tmateriais := []Material{Livro{\"Go na prática\"}, Video{\"Goroutines\"}}\n\tfor _, material := range materiais {\n\t\tfmt.Println(material.Rotulo())\n\t}\n}",
        "Como acrescentar um exercício sem mudar o laço?",
        "Defina um tipo Exercicio com Rotulo() string. Depois adicione uma instância a materiais.",
        "Go na prática · livro\nGoroutines · vídeo"
      ],
      [
        "JSON, arquivos e defer",
        "encoding/json converte dados entre valores de Go e texto JSON. os oferece acesso a arquivos. defer agenda uma chamada para o fim da função, como fechar ou apagar um arquivo de exemplo.",
        [
          "Observe onde a struct vira JSON e onde é reconstruída.",
          "Confira que o programa usa um arquivo temporário.",
          "Altere a duração e confira o valor lido de volta."
        ],
        "Exemplo.go",
        "package main\n\nimport (\n\t\"encoding/json\"\n\t\"fmt\"\n\t\"os\"\n)\n\ntype Sessao struct {\n\tMateria string\n\tMinutos int\n}\n\nfunc gravarELer() (Sessao, error) {\n\tarquivo, err := os.CreateTemp(\"\", \"sessao-*.json\")\n\tif err != nil {\n\t\treturn Sessao{}, err\n\t}\n\tdefer os.Remove(arquivo.Name())\n\tdefer arquivo.Close()\n\n\tif err := json.NewEncoder(arquivo).Encode(Sessao{\"Go\", 30}); err != nil {\n\t\treturn Sessao{}, err\n\t}\n\tif _, err := arquivo.Seek(0, 0); err != nil {\n\t\treturn Sessao{}, err\n\t}\n\tvar lida Sessao\n\terr = json.NewDecoder(arquivo).Decode(&lida)\n\treturn lida, err\n}\n\nfunc main() {\n\tsessao, err := gravarELer()\n\tif err != nil {\n\t\tfmt.Println(err)\n\t\treturn\n\t}\n\tfmt.Println(sessao.Materia, sessao.Minutos)\n}",
        "Por que o arquivo precisa voltar à posição 0 antes da leitura?",
        "A escrita avançou a posição até o fim. Seek(0, 0) volta ao início para o decodificador.",
        "Go 30"
      ]
    ]
  ],
  [
    "Concorrência e HTTP",
    "Avançado",
    "Coordene tarefas e exponha dados na web.",
    "⇄",
    [
      [
        "Goroutines e canais",
        "Uma goroutine leva uma função a executar de forma concorrente. Canais transmitem valores. Receber de um canal sem dados espera uma mensagem ou o fechamento.",
        [
          "Identifique onde a goroutine começa.",
          "Confira onde o resultado passa pelo canal.",
          "Mude a lista de durações e compare o resultado."
        ],
        "Exemplo.go",
        "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tresultado := make(chan int)\n\tgo func() {\n\t\ttotal := 0\n\t\tfor _, minutos := range []int{20, 15, 25} {\n\t\t\ttotal += minutos\n\t\t}\n\t\tresultado <- total\n\t}()\n\tfmt.Println(\"Total recebido:\", <-resultado)\n}",
        "Por que main não termina antes do cálculo nesse exemplo?",
        "A leitura <-resultado bloqueia até a goroutine enviar o valor.",
        "Total recebido: 60"
      ],
      [
        "Cancelamento com context",
        "Context carrega cancelamento e prazos de operações. Done retorna um canal que fecha ao cancelar. Err informa por que a operação foi interrompida.",
        [
          "Identifique quem controla o cancelamento.",
          "Observe por que o recebimento de Done não fica esperando depois de cancel.",
          "Use esse padrão como base para cancelar uma operação que não precisa mais continuar."
        ],
        "Exemplo.go",
        "package main\n\nimport (\n\t\"context\"\n\t\"fmt\"\n)\n\nfunc main() {\n\tctx, cancelar := context.WithCancel(context.Background())\n\tdefer cancelar()\n\n\tcancelar()\n\t<-ctx.Done()\n\tfmt.Println(ctx.Err())\n}",
        "O que aconteceria se retirar cancelar() antes de <-ctx.Done()?",
        "O recebimento esperaria o cancelamento. O defer só roda no fim de main, então use um prazo ou outro caminho que chame cancelar.",
        "context canceled"
      ],
      [
        "Rotas HTTP e httptest",
        "net/http oferece roteamento por método e caminho. Um handler recebe a requisição e escreve a resposta. httptest permite testar essa troca sem abrir uma porta.",
        [
          "Encontre o método GET e a rota /ola/{nome}.",
          "Identifique como PathValue lê o valor na rota.",
          "Troque o caminho do teste para /outra-rota e observe o código."
        ],
        "Exemplo.go",
        "package main\n\nimport (\n\t\"fmt\"\n\t\"net/http\"\n\t\"net/http/httptest\"\n)\n\nfunc main() {\n\tmux := http.NewServeMux()\n\tmux.HandleFunc(\"GET /ola/{nome}\", func(w http.ResponseWriter, r *http.Request) {\n\t\tfmt.Fprint(w, \"Olá, \"+r.PathValue(\"nome\")+\"!\")\n\t})\n\n\treq := httptest.NewRequest(http.MethodGet, \"/ola/Ana\", nil)\n\tres := httptest.NewRecorder()\n\tmux.ServeHTTP(res, req)\n\tfmt.Println(res.Code)\n\tfmt.Println(res.Body.String())\n}",
        "O que o roteador devolve se a requisição usar POST em /ola/Ana?",
        "405 Method Not Allowed, porque o caminho existe mas o método configurado é GET.",
        "200\nOlá, Ana!"
      ]
    ]
  ],
  [
    "Projeto final",
    "Avançado",
    "Construa uma API local para registrar sessões de estudo.",
    "▱",
    [
      [
        "Desenhe o contrato da API",
        "O contrato indica o método, o caminho e os dados da resposta. POST cria uma sessão. GET lê uma sessão, a coleção ou o resumo. Separe os dados enviados do registro completo que inclui ID.",
        [
          "Identifique as chaves do JSON do exemplo.",
          "Compare a criação de uma sessão com a consulta de um ID.",
          "Lembre que um 201 responde com a sessão criada e informa o caminho em Location."
        ],
        "Exemplo.go",
        "package main\n\nimport (\n\t\"encoding/json\"\n\t\"fmt\"\n)\n\nfunc main() {\n\tcadastro := map[string]any{\"materia\": \"Go\", \"minutos\": 25}\n\tdados, err := json.Marshal(cadastro)\n\tif err != nil {\n\t\tfmt.Println(err)\n\t\treturn\n\t}\n\tfmt.Println(string(dados))\n}",
        "Qual ID o cliente precisa informar no POST?",
        "Nenhum. A API cria o ID e o devolve no corpo da resposta.",
        "{\"materia\":\"Go\",\"minutos\":25}"
      ],
      [
        "Rode a API e registre uma sessão",
        "O servidor ouve no próprio computador. As rotas validam o JSON e o diário serializa gravações concorrentes com um mutex. O arquivo sessoes.json guarda os registros entre execuções.",
        [
          "Baixe main.go e inicie o servidor com go run main.go.",
          "Em outro PowerShell, crie uma sessão com Invoke-RestMethod -Method Post -Uri http://127.0.0.1:8080/sessoes -ContentType 'application/json' -Body (@{materia='Go'; minutos=25} | ConvertTo-Json -Compress).",
          "Abra http://127.0.0.1:8080/resumo e /sessoes/1 no navegador. Use Ctrl+C para parar e inicie de novo para conferir a persistência."
        ],
        "main.go",
        "package main\n\nimport (\n\t\"encoding/json\"\n\t\"errors\"\n\t\"fmt\"\n\t\"io\"\n\t\"log\"\n\t\"mime\"\n\t\"net/http\"\n\t\"os\"\n\t\"path/filepath\"\n\t\"slices\"\n\t\"strconv\"\n\t\"strings\"\n\t\"sync\"\n\t\"time\"\n\t\"unicode/utf8\"\n)\n\ntype Sessao struct {\n\tID      int    `json:\"id\"`\n\tMateria string `json:\"materia\"`\n\tMinutos int    `json:\"minutos\"`\n}\n\ntype Cadastro struct {\n\tMateria string `json:\"materia\"`\n\tMinutos int    `json:\"minutos\"`\n}\n\ntype Diario struct {\n\tcaminho string\n\tmu      sync.RWMutex\n\tsessoes []Sessao\n}\n\nfunc validar(c Cadastro) bool {\n\treturn strings.TrimSpace(c.Materia) != \"\" && utf8.RuneCountInString(c.Materia) <= 80 &&\n\t\tc.Minutos >= 1 && c.Minutos <= 1440\n}\n\nfunc abrirDiario(caminho string) (*Diario, error) {\n\td := &Diario{caminho: caminho, sessoes: []Sessao{}}\n\tdados, err := os.ReadFile(caminho)\n\tif errors.Is(err, os.ErrNotExist) {\n\t\treturn d, nil\n\t}\n\tif err != nil {\n\t\treturn nil, err\n\t}\n\tif err := json.Unmarshal(dados, &d.sessoes); err != nil {\n\t\treturn nil, fmt.Errorf(\"ler sessões: %w\", err)\n\t}\n\tif d.sessoes == nil {\n\t\treturn nil, errors.New(\"o arquivo precisa conter uma lista de sessões\")\n\t}\n\tfor i, s := range d.sessoes {\n\t\tif s.ID != i+1 || !validar(Cadastro{s.Materia, s.Minutos}) {\n\t\t\treturn nil, fmt.Errorf(\"sessão inválida na posição %d\", i+1)\n\t\t}\n\t}\n\treturn d, nil\n}\n\nfunc (d *Diario) listar() []Sessao {\n\td.mu.RLock()\n\tdefer d.mu.RUnlock()\n\treturn slices.Clone(d.sessoes)\n}\n\nfunc (d *Diario) buscar(id int) (Sessao, bool) {\n\td.mu.RLock()\n\tdefer d.mu.RUnlock()\n\tif id < 1 || id > len(d.sessoes) {\n\t\treturn Sessao{}, false\n\t}\n\treturn d.sessoes[id-1], true\n}\n\nfunc (d *Diario) registrar(c Cadastro) (Sessao, error) {\n\td.mu.Lock()\n\tdefer d.mu.Unlock()\n\ts := Sessao{ID: len(d.sessoes) + 1, Materia: c.Materia, Minutos: c.Minutos}\n\tatualizadas := append(slices.Clone(d.sessoes), s)\n\tif err := gravar(d.caminho, atualizadas); err != nil {\n\t\treturn Sessao{}, err\n\t}\n\td.sessoes = atualizadas\n\treturn s, nil\n}\n\nfunc gravar(caminho string, sessoes []Sessao) error {\n\tarquivo, err := os.CreateTemp(filepath.Dir(caminho), \"estudos-*.json\")\n\tif err != nil {\n\t\treturn err\n\t}\n\tnome := arquivo.Name()\n\tdefer os.Remove(nome)\n\n\tenc := json.NewEncoder(arquivo)\n\tenc.SetIndent(\"\", \"  \")\n\terrEscrita := enc.Encode(sessoes)\n\terrFechar := arquivo.Close()\n\tif errEscrita != nil {\n\t\treturn errEscrita\n\t}\n\tif errFechar != nil {\n\t\treturn errFechar\n\t}\n\treturn os.Rename(nome, caminho)\n}\n\nfunc enviarJSON(w http.ResponseWriter, status int, valor any) {\n\tw.Header().Set(\"Content-Type\", \"application/json; charset=utf-8\")\n\tw.WriteHeader(status)\n\t_ = json.NewEncoder(w).Encode(valor)\n}\n\nfunc enviarErro(w http.ResponseWriter, status int, mensagem string) {\n\tenviarJSON(w, status, map[string]string{\"erro\": mensagem})\n}\n\nfunc criarRotas(d *Diario) http.Handler {\n\tmux := http.NewServeMux()\n\tmux.HandleFunc(\"GET /sessoes\", func(w http.ResponseWriter, r *http.Request) {\n\t\tenviarJSON(w, http.StatusOK, d.listar())\n\t})\n\tmux.HandleFunc(\"GET /sessoes/{id}\", func(w http.ResponseWriter, r *http.Request) {\n\t\tid, err := strconv.Atoi(r.PathValue(\"id\"))\n\t\tif err != nil || id < 1 {\n\t\t\tenviarErro(w, http.StatusBadRequest, \"Informe um ID inteiro positivo.\")\n\t\t\treturn\n\t\t}\n\t\tsessao, ok := d.buscar(id)\n\t\tif !ok {\n\t\t\tenviarErro(w, http.StatusNotFound, \"Sessão não encontrada.\")\n\t\t\treturn\n\t\t}\n\t\tenviarJSON(w, http.StatusOK, sessao)\n\t})\n\tmux.HandleFunc(\"POST /sessoes\", func(w http.ResponseWriter, r *http.Request) {\n\t\ttipo, _, err := mime.ParseMediaType(r.Header.Get(\"Content-Type\"))\n\t\tif err != nil || tipo != \"application/json\" {\n\t\t\tenviarErro(w, http.StatusUnsupportedMediaType, \"Envie application/json.\")\n\t\t\treturn\n\t\t}\n\t\tdec := json.NewDecoder(http.MaxBytesReader(w, r.Body, 4096))\n\t\tdec.DisallowUnknownFields()\n\t\tvar cadastro Cadastro\n\t\tif err := dec.Decode(&cadastro); err != nil || dec.Decode(new(any)) != io.EOF {\n\t\t\tenviarErro(w, http.StatusBadRequest, \"O corpo precisa conter um objeto JSON válido.\")\n\t\t\treturn\n\t\t}\n\t\tcadastro.Materia = strings.TrimSpace(cadastro.Materia)\n\t\tif !validar(cadastro) {\n\t\t\tenviarErro(w, http.StatusBadRequest, \"Informe uma matéria de até 80 caracteres e de 1 a 1440 minutos.\")\n\t\t\treturn\n\t\t}\n\t\tsessao, err := d.registrar(cadastro)\n\t\tif err != nil {\n\t\t\tlog.Print(err)\n\t\t\tenviarErro(w, http.StatusInternalServerError, \"Não foi possível guardar a sessão.\")\n\t\t\treturn\n\t\t}\n\t\tw.Header().Set(\"Location\", \"/sessoes/\"+strconv.Itoa(sessao.ID))\n\t\tenviarJSON(w, http.StatusCreated, sessao)\n\t})\n\tmux.HandleFunc(\"GET /resumo\", func(w http.ResponseWriter, r *http.Request) {\n\t\ttotal := 0\n\t\tporMateria := map[string]int{}\n\t\tfor _, sessao := range d.listar() {\n\t\t\ttotal += sessao.Minutos\n\t\t\tporMateria[sessao.Materia] += sessao.Minutos\n\t\t}\n\t\tenviarJSON(w, http.StatusOK, map[string]any{\"total\": total, \"por_materia\": porMateria})\n\t})\n\treturn mux\n}\n\nfunc main() {\n\tcaminho := \"sessoes.json\"\n\tif len(os.Args) > 1 {\n\t\tcaminho = os.Args[1]\n\t}\n\tdiario, err := abrirDiario(caminho)\n\tif err != nil {\n\t\tlog.Fatal(err)\n\t}\n\tservidor := &http.Server{\n\t\tAddr:              \"127.0.0.1:8080\",\n\t\tHandler:           criarRotas(diario),\n\t\tReadHeaderTimeout: 5 * time.Second,\n\t}\n\tfmt.Println(\"API disponível em http://127.0.0.1:8080/\")\n\tlog.Fatal(servidor.ListenAndServe())\n}",
        "Registre outra sessão de 10 minutos em Go. Que total aparece?",
        "Se as duas sessões forem as únicas, GET /resumo devolve total 35 e por_materia com Go igual a 35.",
        "{\"por_materia\":{\"Go\":25},\"total\":25}"
      ],
      [
        "Teste as rotas e a persistência",
        "Os testes passam requisições ao roteador com httptest. Uma pasta temporária isola os dados. O caso concorrente registra quatro sessões e verifica se todas entram no total.",
        [
          "Baixe main_test.go na mesma pasta de main.go.",
          "Execute go test -v main.go main_test.go para rodar os três testes.",
          "Altere o caso inválido ou acrescente um teste de Content-Type. Confira o resultado ao executar de novo."
        ],
        "main_test.go",
        "package main\n\nimport (\n\t\"encoding/json\"\n\t\"net/http\"\n\t\"net/http/httptest\"\n\t\"path/filepath\"\n\t\"strings\"\n\t\"sync\"\n\t\"testing\"\n)\n\nfunc chamada(rotas http.Handler, metodo, caminho, corpo string) *httptest.ResponseRecorder {\n\treq := httptest.NewRequest(metodo, caminho, strings.NewReader(corpo))\n\tif metodo == http.MethodPost {\n\t\treq.Header.Set(\"Content-Type\", \"application/json\")\n\t}\n\tres := httptest.NewRecorder()\n\trotas.ServeHTTP(res, req)\n\treturn res\n}\n\nfunc TestRegistroEPersistencia(t *testing.T) {\n\tcaminho := filepath.Join(t.TempDir(), \"sessoes.json\")\n\tdiario, err := abrirDiario(caminho)\n\tif err != nil {\n\t\tt.Fatal(err)\n\t}\n\trotas := criarRotas(diario)\n\treq := chamada(rotas, http.MethodPost, \"/sessoes\", `{\"materia\":\"Go\",\"minutos\":35}`)\n\tif req.Code != http.StatusCreated || req.Header().Get(\"Location\") != \"/sessoes/1\" {\n\t\tt.Fatalf(\"criação: %d / %s\", req.Code, req.Body.String())\n\t}\n\n\treaberto, err := abrirDiario(caminho)\n\tif err != nil {\n\t\tt.Fatal(err)\n\t}\n\tres := chamada(criarRotas(reaberto), http.MethodGet, \"/sessoes/1\", \"\")\n\tvar sessao Sessao\n\tif err := json.NewDecoder(res.Body).Decode(&sessao); err != nil {\n\t\tt.Fatal(err)\n\t}\n\tif res.Code != http.StatusOK || sessao != (Sessao{ID: 1, Materia: \"Go\", Minutos: 35}) {\n\t\tt.Fatalf(\"sessão reaberta: %d / %+v\", res.Code, sessao)\n\t}\n}\n\nfunc TestInvalidosEInexistente(t *testing.T) {\n\tdiario, err := abrirDiario(filepath.Join(t.TempDir(), \"sessoes.json\"))\n\tif err != nil {\n\t\tt.Fatal(err)\n\t}\n\trotas := criarRotas(diario)\n\tfor _, corpo := range []string{`{\"materia\":\"Go\",\"minutos\":0}`, `{\"materia\":}`} {\n\t\tres := chamada(rotas, http.MethodPost, \"/sessoes\", corpo)\n\t\tif res.Code != http.StatusBadRequest {\n\t\t\tt.Fatalf(\"entrada inválida: %q, status %d\", corpo, res.Code)\n\t\t}\n\t}\n\tres := chamada(rotas, http.MethodGet, \"/sessoes/99\", \"\")\n\tif res.Code != http.StatusNotFound || len(diario.listar()) != 0 {\n\t\tt.Fatalf(\"busca: %d; sessões: %v\", res.Code, diario.listar())\n\t}\n}\n\nfunc TestResumoConcorrente(t *testing.T) {\n\tdiario, err := abrirDiario(filepath.Join(t.TempDir(), \"sessoes.json\"))\n\tif err != nil {\n\t\tt.Fatal(err)\n\t}\n\trotas := criarRotas(diario)\n\tvar grupo sync.WaitGroup\n\tfor range 4 {\n\t\tgrupo.Add(1)\n\t\tgo func() {\n\t\t\tdefer grupo.Done()\n\t\t\tres := chamada(rotas, http.MethodPost, \"/sessoes\", `{\"materia\":\"Go\",\"minutos\":10}`)\n\t\t\tif res.Code != http.StatusCreated {\n\t\t\t\tt.Errorf(\"cadastro concorrente: %d, %s\", res.Code, res.Body.String())\n\t\t\t}\n\t\t}()\n\t}\n\tgrupo.Wait()\n\n\tres := chamada(rotas, http.MethodGet, \"/resumo\", \"\")\n\tvar resumo struct {\n\t\tTotal      int            `json:\"total\"`\n\t\tPorMateria map[string]int `json:\"por_materia\"`\n\t}\n\tif err := json.NewDecoder(res.Body).Decode(&resumo); err != nil {\n\t\tt.Fatal(err)\n\t}\n\tif res.Code != http.StatusOK || resumo.Total != 40 || resumo.PorMateria[\"Go\"] != 40 {\n\t\tt.Fatalf(\"resumo: %d / %+v\", res.Code, resumo)\n\t}\n}",
        "Qual status a API usa quando o Content-Type é text/plain?",
        "415 Unsupported Media Type. Monte uma requisição POST com esse cabeçalho e compare o código.",
        "--- PASS: TestRegistroEPersistencia\n--- PASS: TestInvalidosEInexistente\n--- PASS: TestResumoConcorrente\nPASS"
      ]
    ]
  ]
];
