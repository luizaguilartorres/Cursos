const course = [
  [
    "Fundamentos de C",
    "Iniciante",
    "Compile seu primeiro programa e controle o fluxo.",
    "C",
    [
      [
        "Primeiro programa em C",
        "C é compilado. O compilador traduz o arquivo .c para um executável. A função main é o ponto de entrada e printf escreve texto no terminal.",
        [
          "No Windows, use um terminal MSYS2 UCRT64 com GCC instalado. Confira gcc --version.",
          "Baixe exemplo.c. Abra o terminal na pasta do arquivo e use o comando de compilação da aula.",
          "Rode ./exemplo-c. Depois, edite a mensagem, compile e rode de novo."
        ],
        "exemplo.c",
        "#include <stdio.h>\n\nint main(void) {\n    printf(\"Olá, C!\\n\");\n    return 0;\n}",
        "Acrescente uma segunda linha com o nome do seu projeto.",
        "Use outro printf. Coloque \\n ao final da mensagem para quebrar a linha.",
        "Olá, C!"
      ],
      [
        "Tipos, operações e printf",
        "C declara o tipo de cada variável. int guarda inteiros. double representa valores com ponto flutuante. Os especificadores de printf devem corresponder aos tipos dos argumentos.",
        [
          "Identifique onde %d recebe um int e %.2f recebe um double.",
          "Compare a divisão inteira com a divisão após converter para double.",
          "Mude os pontos e preveja as duas saídas."
        ],
        "exemplo.c",
        "#include <stdio.h>\n\nint main(void) {\n    int pontos = 95;\n    int rodadas = 3;\n    printf(\"Divisão inteira: %d\\n\", pontos / rodadas);\n    printf(\"Média: %.2f\\n\", (double)pontos / rodadas);\n    return 0;\n}",
        "Mostre o resto da divisão inteira.",
        "Use printf com %d para pontos % rodadas. O resto é 2.",
        "Divisão inteira: 31\nMédia: 31.67"
      ],
      [
        "Condições e laços",
        "if escolhe um caminho. for repete de acordo com uma condição e uma atualização. Um acumulador guarda um resultado parcial.",
        [
          "Acompanhe total antes e depois de cada rodada.",
          "Troque o número de rodadas para 5.",
          "Veja quando a saída passa para Meta atingida."
        ],
        "exemplo.c",
        "#include <stdio.h>\n\nint main(void) {\n    int total = 0;\n    for (int rodada = 1; rodada <= 3; rodada++) {\n        total += 10;\n    }\n    printf(\"Total: %d\\n\", total);\n    if (total >= 50) {\n        puts(\"Meta atingida\");\n    } else {\n        puts(\"Abaixo da meta\");\n    }\n    return 0;\n}",
        "Some 5 pontos na primeira rodada, 10 na segunda e 15 na terceira.",
        "Dentro do laço, some rodada * 5. O total é 30.",
        "Total: 30\nAbaixo da meta"
      ]
    ],
    "C"
  ],
  [
    "Funções e dados em C",
    "Iniciante",
    "Divida operações e pratique arrays e strings.",
    "▤",
    [
      [
        "Funções e retorno",
        "Uma função descreve os tipos de entrada e saída. Em C, argumentos são passados por valor. Alterar o parâmetro dentro da função não altera a variável original.",
        [
          "Encontre o tipo de retorno de bonus.",
          "Compare base com o resultado devolvido.",
          "Chame a função com um valor diferente."
        ],
        "exemplo.c",
        "#include <stdio.h>\n\nstatic int bonus(int pontos) {\n    return pontos + 5;\n}\n\nint main(void) {\n    int base = 20;\n    printf(\"Original: %d\\n\", base);\n    printf(\"Com bônus: %d\\n\", bonus(base));\n    return 0;\n}",
        "Adicione um parâmetro para decidir quantos pontos de bônus somar.",
        "Use int bonus(int pontos, int extra) e chame bonus(base, 5).",
        "Original: 20\nCom bônus: 25"
      ],
      [
        "Arrays e limites",
        "O índice inicial é zero. Um array de três elementos tem índices 0, 1 e 2. Ao receber o array numa função, passe também a quantidade que pode ser lida.",
        [
          "Identifique como a quantidade é calculada em main.",
          "Veja a condição i < quantidade.",
          "Adicione um quarto valor ao array e compare o total."
        ],
        "exemplo.c",
        "#include <stdio.h>\n\nstatic int somar(const int valores[], size_t quantidade) {\n    int total = 0;\n    for (size_t i = 0; i < quantidade; i++) {\n        total += valores[i];\n    }\n    return total;\n}\n\nint main(void) {\n    int valores[] = {12, 9, 20};\n    size_t quantidade = sizeof valores / sizeof valores[0];\n    printf(\"%zu rodadas, %d pontos\\n\", quantidade, somar(valores, quantidade));\n    return 0;\n}",
        "Por que o sizeof do array fica em main?",
        "No parâmetro da função, valores se comporta como ponteiro. O sizeof ali mede o ponteiro.",
        "3 rodadas, 41 pontos"
      ],
      [
        "Strings terminadas em zero",
        "Uma string C é uma sequência de chars que termina em '\\0'. A função strlen conta os bytes anteriores ao terminador. O array precisa de espaço para o texto e para esse byte final.",
        [
          "Compare sizeof nome com strlen(nome).",
          "Identifique o primeiro caractere com nome[0].",
          "Troque Lia por Rui e confira os tamanhos."
        ],
        "exemplo.c",
        "#include <stdio.h>\n#include <string.h>\n\nint main(void) {\n    char nome[] = \"Lia\";\n    printf(\"Bytes no array: %zu\\n\", sizeof nome);\n    printf(\"Bytes do texto: %zu\\n\", strlen(nome));\n    printf(\"Primeira letra: %c\\n\", nome[0]);\n    return 0;\n}",
        "Que tamanho o array precisa ter para guardar Bia e o terminador?",
        "Quatro bytes. O literal \"Bia\" já traz o terminador quando inicia um array.",
        "Bytes no array: 4\nBytes do texto: 3\nPrimeira letra: L"
      ]
    ],
    "C"
  ],
  [
    "Memória e estruturas em C",
    "Intermediário",
    "Use ponteiros, tipos compostos e memória dinâmica.",
    "◇",
    [
      [
        "Ponteiros e endereços",
        "& obtém o endereço de uma variável. * lê ou altera o objeto apontado por um ponteiro válido. Com isso, uma função consegue atualizar um valor que pertence ao chamador.",
        [
          "Observe como &pontuacao é passado para somar.",
          "Identifique o uso de * dentro da função.",
          "Use outro valor inicial e confira a mudança."
        ],
        "exemplo.c",
        "#include <stdio.h>\n\nstatic void somar(int *destino, int valor) {\n    *destino += valor;\n}\n\nint main(void) {\n    int pontuacao = 20;\n    somar(&pontuacao, 8);\n    printf(\"Pontos: %d\\n\", pontuacao);\n    return 0;\n}",
        "Quantas vezes somar precisa ser chamada com 8 para chegar a 36?",
        "Duas chamadas partindo de 20.",
        "Pontos: 28"
      ],
      [
        "Structs e ponteiros para structs",
        "Uma struct reúne campos. Use ponto para acessar o campo de um objeto e seta para acessar um campo pelo ponteiro. Um typedef pode dar um nome curto ao tipo.",
        [
          "Identifique os campos nome e pontos.",
          "Veja como o ponteiro permite alterar a struct original.",
          "Crie uma segunda struct e confira qual objeto a função modifica."
        ],
        "exemplo.c",
        "#include <stdio.h>\n\ntypedef struct {\n    char nome[16];\n    int pontos;\n} Jogador;\n\nstatic void registrar(Jogador *jogador, int pontos) {\n    jogador->pontos += pontos;\n}\n\nint main(void) {\n    Jogador lia = {\"Lia\", 20};\n    registrar(&lia, 8);\n    printf(\"%s: %d pontos\\n\", lia.nome, lia.pontos);\n    return 0;\n}",
        "Crie outro Jogador e imprima sua pontuação.",
        "Inicialize com, por exemplo, Jogador rui = {\"Rui\", 19}; e consulte rui.pontos.",
        "Lia: 28 pontos"
      ],
      [
        "malloc, falhas e free",
        "malloc reserva memória e pode retornar NULL. Use a memória somente após conferir o retorno. free libera o espaço quando terminar. O exemplo usa uma quantidade fixa para que o cálculo do tamanho seja previsível.",
        [
          "Localize a verificação de NULL.",
          "Observe como sizeof *valores acompanha o tipo apontado.",
          "Compare o número de elementos com a quantidade de bytes alocada."
        ],
        "exemplo.c",
        "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n    size_t quantidade = 3;\n    int *valores = malloc(quantidade * sizeof *valores);\n    if (valores == NULL) {\n        fputs(\"Falha de alocação\\n\", stderr);\n        return EXIT_FAILURE;\n    }\n    for (size_t i = 0; i < quantidade; i++) {\n        valores[i] = (int)(i + 1) * 10;\n    }\n    printf(\"Último valor: %d\\n\", valores[quantidade - 1]);\n    free(valores);\n    return EXIT_SUCCESS;\n}",
        "O que é preciso mudar para alocar quatro valores nesse exemplo?",
        "Troque quantidade por 4. O laço preenche o novo item e a última posição passa a guardar 40.",
        "Último valor: 30"
      ]
    ],
    "C"
  ],
  [
    "Arquivos e projeto em C",
    "Avançado",
    "Valide dados e construa um placar de terminal.",
    "◎",
    [
      [
        "Leitura de arquivos e conversão",
        "fgets lê uma linha de um fluxo até um limite de bytes. Você pode usar stdin para receber texto do teclado ou de um arquivo redirecionado. strtol converte texto e indica onde parou.",
        [
          "Rode o exemplo e digite 28, seguido de Enter.",
          "Para ler de um arquivo no MSYS2, salve 28 numa linha de pontos.txt e rode ./exemplo-c < pontos.txt.",
          "Identifique onde strtol informa se sobrou texto inválido."
        ],
        "exemplo.c",
        "#include <errno.h>\n#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n    char linha[32];\n    if (fgets(linha, sizeof linha, stdin) == NULL) {\n        return EXIT_FAILURE;\n    }\n\n    char *fim = NULL;\n    errno = 0;\n    long pontos = strtol(linha, &fim, 10);\n    if (fim == linha || *fim != '\\n' || errno != 0 || pontos < 0 || pontos > 1000) {\n        puts(\"Pontuação inválida.\");\n    } else {\n        printf(\"Lidos: %ld\\n\", pontos);\n    }\n    return EXIT_SUCCESS;\n}",
        "Digite 28abc em uma nova execução.",
        "strtol para na letra a. A validação espera a quebra de linha e rejeita o texto.",
        "Lidos: 28"
      ],
      [
        "Ordenação com qsort",
        "qsort ordena um array a partir de uma função de comparação. O comparador recebe ponteiros genéricos e retorna negativo, zero ou positivo conforme a posição relativa.",
        [
          "Identifique o significado dos quatro argumentos de qsort.",
          "Observe que o maior valor deve vir primeiro.",
          "Troque os valores e confira a lista ordenada."
        ],
        "exemplo.c",
        "#include <stdio.h>\n#include <stdlib.h>\n\nstatic int decrescente(const void *esquerda, const void *direita) {\n    int a = *(const int *)esquerda;\n    int b = *(const int *)direita;\n    return (b > a) - (b < a);\n}\n\nint main(void) {\n    int valores[] = {19, 28, 17};\n    size_t total = sizeof valores / sizeof valores[0];\n    qsort(valores, total, sizeof valores[0], decrescente);\n    printf(\"%d, %d, %d\\n\", valores[0], valores[1], valores[2]);\n    return 0;\n}",
        "Como ordenar do menor para o maior?",
        "Inverta a comparação e retorne (a > b) - (a < b).",
        "28, 19, 17"
      ],
      [
        "Projeto em C: placar de torneio",
        "O placar lê linhas nome;pontos e guarda os registros num array de structs. A ordenação coloca mais pontos primeiro e usa o nome como desempate.",
        [
          "Baixe placar.c e placar.txt na mesma pasta.",
          "Compile com gcc -std=c17 -Wall -Wextra -Wpedantic placar.c -o placar-c.",
          "Rode ./placar-c placar.txt. Depois, teste uma cópia do arquivo com pontuação inválida, como 1001."
        ],
        "placar.c",
        "#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n\nenum { MAX_JOGADORES = 100, MAX_NOME = 63, MAX_PONTOS = 1000 };\n\ntypedef struct {\n    char nome[MAX_NOME + 1];\n    int pontos;\n} Jogador;\n\nstatic int ler_registro(char *linha, Jogador *jogador) {\n    char *separador = strchr(linha, ';');\n    if (separador == NULL) {\n        return 0;\n    }\n    *separador = '\\0';\n    const char *texto = separador + 1;\n    size_t tamanho = strlen(linha);\n    size_t quantidade = strlen(texto);\n    if (tamanho == 0 || tamanho > MAX_NOME || quantidade == 0 || quantidade > 4) {\n        return 0;\n    }\n    if (strspn(texto, \"0123456789\") != quantidade) {\n        return 0;\n    }\n    int pontos = (int)strtol(texto, NULL, 10);\n    if (pontos > MAX_PONTOS) {\n        return 0;\n    }\n    memcpy(jogador->nome, linha, tamanho + 1);\n    jogador->pontos = pontos;\n    return 1;\n}\n\nstatic int comparar(const void *esquerda, const void *direita) {\n    const Jogador *a = esquerda;\n    const Jogador *b = direita;\n    if (a->pontos != b->pontos) {\n        return a->pontos > b->pontos ? -1 : 1;\n    }\n    return strcmp(a->nome, b->nome);\n}\n\nint main(int argc, char *argv[]) {\n    if (argc != 2) {\n        fprintf(stderr, \"Uso: placar-c placar.txt\\n\");\n        return EXIT_FAILURE;\n    }\n\n    FILE *entrada = fopen(argv[1], \"r\");\n    if (entrada == NULL) {\n        perror(\"Não foi possível abrir o placar\");\n        return EXIT_FAILURE;\n    }\n\n    Jogador jogadores[MAX_JOGADORES];\n    size_t total = 0;\n    char linha[128];\n    while (fgets(linha, sizeof linha, entrada) != NULL) {\n        size_t fim = strcspn(linha, \"\\r\\n\");\n        if ((linha[fim] == '\\0' && !feof(entrada)) ||\n            total == MAX_JOGADORES) {\n            fputs(\"Linha muito longa ou limite de jogadores atingido.\\n\", stderr);\n            fclose(entrada);\n            return EXIT_FAILURE;\n        }\n        linha[fim] = '\\0';\n        if (!ler_registro(linha, &jogadores[total])) {\n            fprintf(stderr, \"Registro inválido na linha %zu.\\n\", total + 1);\n            fclose(entrada);\n            return EXIT_FAILURE;\n        }\n        total++;\n    }\n    int falha_leitura = ferror(entrada);\n    if (fclose(entrada) != 0 || falha_leitura) {\n        fputs(\"Falha de leitura do placar.\\n\", stderr);\n        return EXIT_FAILURE;\n    }\n\n    qsort(jogadores, total, sizeof jogadores[0], comparar);\n    puts(\"Classificação\");\n    for (size_t i = 0; i < total; i++) {\n        printf(\"%zu. %s · %d pontos\\n\", i + 1, jogadores[i].nome, jogadores[i].pontos);\n    }\n    return EXIT_SUCCESS;\n}",
        "Acrescente Ivo;25 aos dados e preveja a classificação.",
        "Bia e Lia ficam na frente com 28. Ivo vem em terceiro e Rui passa para quarto.",
        "Classificação\n1. Bia · 28 pontos\n2. Lia · 28 pontos\n3. Rui · 19 pontos"
      ]
    ],
    "C"
  ],
  [
    "Fundamentos de C++",
    "Iniciante",
    "Comece com entrada, saída e funções de C++ moderno.",
    "⌘",
    [
      [
        "Primeiro programa em C++",
        "Um arquivo .cpp é compilado como C++. std::cout escreve no terminal. O prefixo std:: indica um nome da biblioteca padrão.",
        [
          "Instale g++ e confira g++ --version. No Windows, use o terminal MSYS2 UCRT64 indicado na página.",
          "Baixe exemplo.cpp e use o comando de compilação da aula.",
          "Rode ./exemplo-cpp. Altere o texto e repita a compilação."
        ],
        "exemplo.cpp",
        "#include <iostream>\n\nint main() {\n    std::cout << \"Olá, C++!\\n\";\n}",
        "Mostre uma segunda linha depois da saudação.",
        "Encadeie outra string com <<. Use \\n para começar uma nova linha.",
        "Olá, C++!"
      ],
      [
        "std::string e entrada de texto",
        "std::string armazena texto e gerencia sua memória. std::getline lê uma linha completa, incluindo os espaços entre palavras. A condição de leitura permite detectar quando não há entrada.",
        [
          "Execute e digite Lia Costa.",
          "Observe por que o sobrenome permanece na variável.",
          "Teste com outro nome composto."
        ],
        "exemplo.cpp",
        "#include <iostream>\n#include <string>\n\nint main() {\n    std::string nome;\n    std::cout << \"Nome completo:\\n\";\n    if (std::getline(std::cin, nome)) {\n        std::cout << \"Bem-vinda, \" << nome << \"!\\n\";\n    }\n}",
        "Mostre a quantidade de bytes do nome lido.",
        "Use nome.size(). Em UTF-8 alguns caracteres ocupam mais de um byte.",
        "Nome completo:\nBem-vinda, Lia Costa!"
      ],
      [
        "Funções, referências e const",
        "Uma referência é outro nome para um objeto existente. Passe por referência quando quiser alterar o objeto. Use const& para compartilhar a leitura de objetos sem copiá-los.",
        [
          "Compare a chamada de acrescentar com a de exibir.",
          "Identifique qual parâmetro permite mudar o argumento.",
          "Veja por que exibir não precisa copiar o nome."
        ],
        "exemplo.cpp",
        "#include <iostream>\n#include <string>\n\nvoid acrescentar(int& pontos, int extra) {\n    pontos += extra;\n}\n\nvoid exibir(const std::string& nome, int pontos) {\n    std::cout << nome << \": \" << pontos << '\\n';\n}\n\nint main() {\n    int pontos = 20;\n    acrescentar(pontos, 8);\n    exibir(\"Lia\", pontos);\n}",
        "O que muda ao trocar int& por int em acrescentar?",
        "A função altera uma cópia. main continua com 20 pontos.",
        "Lia: 28"
      ]
    ],
    "C++"
  ],
  [
    "Coleções e objetos em C++",
    "Intermediário",
    "Modele elementos e percorra coleções que gerenciam memória.",
    "▤",
    [
      [
        "Vectors e laço por intervalo",
        "std::vector guarda elementos em sequência e administra a capacidade. push_back adiciona ao final. Um laço por intervalo percorre os valores sem calcular os índices.",
        [
          "Veja onde o terceiro valor entra no vetor.",
          "Acompanhe a soma dentro do laço.",
          "Troque push_back por outra pontuação e confira o total."
        ],
        "exemplo.cpp",
        "#include <iostream>\n#include <vector>\n\nint main() {\n    std::vector<int> pontos{12, 9};\n    pontos.push_back(20);\n    int total = 0;\n    for (int valor : pontos) {\n        total += valor;\n    }\n    std::cout << pontos.size() << \" rodadas, \" << total << \" pontos\\n\";\n}",
        "Como ver a última pontuação em um vetor que já tem itens?",
        "Use pontos.back(). Em código que pode receber vetor vazio, confira empty() antes.",
        "3 rodadas, 41 pontos"
      ],
      [
        "Classes e encapsulamento",
        "A classe reúne dados e ações relacionadas. private impede alterações diretas de fora da classe. Métodos const podem ser usados para consultar estado sem alterá-lo.",
        [
          "Identifique quais dados são privados.",
          "Veja como Registrar impede que a pontuação diminua com uma entrada negativa.",
          "Compare a saída antes e depois do valor válido."
        ],
        "exemplo.cpp",
        "#include <iostream>\n#include <string>\n\nclass Jogador {\npublic:\n    explicit Jogador(const std::string& nome) : nome_(nome) {}\n\n    void registrar(int pontos) {\n        if (pontos >= 0 && pontos <= 1000 - total_) {\n            total_ += pontos;\n        }\n    }\n\n    void exibir() const {\n        std::cout << nome_ << \": \" << total_ << '\\n';\n    }\n\nprivate:\n    std::string nome_;\n    int total_ = 0;\n};\n\nint main() {\n    Jogador lia(\"Lia\");\n    lia.registrar(28);\n    lia.registrar(-5);\n    lia.exibir();\n}",
        "Acrescente um método que devolva apenas o total.",
        "Defina int total() const { return total_; } na parte pública.",
        "Lia: 28"
      ],
      [
        "Mapas e pares estruturados",
        "std::map associa chaves a valores e as percorre em ordem de chave. Uma declaração com [chave, valor] desestrutura cada par em nomes separados.",
        [
          "Observe como a segunda pontuação de Lia é acumulada.",
          "Confira a ordem alfabética ao percorrer o mapa.",
          "Acrescente Bia e compare a nova sequência."
        ],
        "exemplo.cpp",
        "#include <iostream>\n#include <map>\n#include <string>\n\nint main() {\n    std::map<std::string, int> pontos;\n    pontos[\"Rui\"] = 19;\n    pontos[\"Lia\"] = 20;\n    pontos[\"Lia\"] += 8;\n\n    for (const auto& [nome, total] : pontos) {\n        std::cout << nome << \": \" << total << '\\n';\n    }\n}",
        "Como consultar se a chave Bia existe sem inserir novo item?",
        "Use pontos.contains(\"Bia\"). O operador [] pode criar a entrada quando ela não existe.",
        "Lia: 28\nRui: 19"
      ]
    ],
    "C++"
  ],
  [
    "Recursos e algoritmos em C++",
    "Intermediário",
    "Controle o tempo de vida dos objetos e transforme coleções.",
    "◇",
    [
      [
        "RAII e unique_ptr",
        "RAII associa a vida de um recurso à de um objeto. std::unique_ptr tem posse exclusiva e destrói o objeto ao sair do escopo. Use objetos locais ou coleções quando a alocação dinâmica não for necessária.",
        [
          "Identifique o escopo interno delimitado por chaves.",
          "Veja o momento em que o destrutor de Recurso roda.",
          "Compare as mensagens antes e depois de sair do bloco."
        ],
        "exemplo.cpp",
        "#include <iostream>\n#include <memory>\n\nstruct Recurso {\n    ~Recurso() {\n        std::cout << \"Recurso encerrado\\n\";\n    }\n};\n\nint main() {\n    {\n        auto recurso = std::make_unique<Recurso>();\n        std::cout << \"Recurso em uso\\n\";\n    }\n    std::cout << \"Fim do programa\\n\";\n}",
        "Em qual ordem as mensagens aparecem se mover recurso para o início de main?",
        "Fim do programa aparece antes do destrutor, porque recurso dura até o fim de main.",
        "Recurso em uso\nRecurso encerrado\nFim do programa"
      ],
      [
        "Lambdas e std::ranges::sort",
        "Uma lambda descreve uma operação que pode ser passada para outro código. std::ranges::sort recebe o intervalo e uma regra booleana que indica quando um elemento deve vir antes de outro.",
        [
          "Compare os critérios da lambda quando os pontos são iguais ou diferentes.",
          "Confira por que Bia aparece antes de Lia.",
          "Mude a ordem de inserção e compare a saída."
        ],
        "exemplo.cpp",
        "#include <algorithm>\n#include <iostream>\n#include <string>\n#include <vector>\n\nstruct Jogador {\n    std::string nome;\n    int pontos;\n};\n\nint main() {\n    std::vector<Jogador> jogadores{{\"Lia\", 28}, {\"Rui\", 19}, {\"Bia\", 28}};\n    std::ranges::sort(jogadores, [](const Jogador& a, const Jogador& b) {\n        if (a.pontos != b.pontos) {\n            return a.pontos > b.pontos;\n        }\n        return a.nome < b.nome;\n    });\n    for (const auto& jogador : jogadores) {\n        std::cout << jogador.nome << \": \" << jogador.pontos << '\\n';\n    }\n}",
        "Como usar pontos crescentes, mantendo a ordem alfabética nos empates?",
        "Troque a.pontos > b.pontos por a.pontos < b.pontos. Preserve a comparação dos nomes.",
        "Bia: 28\nLia: 28\nRui: 19"
      ],
      [
        "Templates e reaproveitamento",
        "Um template permite escrever uma função que funciona com diferentes tipos. O compilador gera a versão adequada para cada uso. Neste exemplo, o tipo precisa oferecer a comparação >.",
        [
          "Identifique o parâmetro de tipo T.",
          "Compare as chamadas com int e com double.",
          "Troque os valores e confira o retorno."
        ],
        "exemplo.cpp",
        "#include <iostream>\n\ntemplate <typename T>\nT maior(T a, T b) {\n    return a > b ? a : b;\n}\n\nint main() {\n    std::cout << maior(19, 28) << '\\n';\n    std::cout << maior(2.5, 1.5) << '\\n';\n}",
        "Por que maior(19, 2.5) pode dar erro de dedução?",
        "O compilador encontra dois candidatos para T. Escolha explicitamente maior<double>(19, 2.5) ou converta os argumentos.",
        "28\n2.5"
      ]
    ],
    "C++"
  ],
  [
    "Arquivos e projeto em C++",
    "Avançado",
    "Leia registros, trate falhas e compare as implementações.",
    "◎",
    [
      [
        "Fluxos e parsing com from_chars",
        "Fluxos transportam dados. Neste exemplo, istringstream tem a mesma ideia de leitura por linha de um arquivo. from_chars devolve a posição final e um código de erro.",
        [
          "Leia uma linha de texto com getline.",
          "Identifique onde a conversão verifica se consumiu a string inteira.",
          "Troque 28 por 28abc e confira o resultado."
        ],
        "exemplo.cpp",
        "#include <charconv>\n#include <iostream>\n#include <sstream>\n#include <string>\n\nint main() {\n    std::istringstream entrada(\"28\\n\");\n    std::string texto;\n    if (!std::getline(entrada, texto)) {\n        return 1;\n    }\n\n    int pontos = 0;\n    const char* fim = texto.data() + texto.size();\n    auto [posicao, erro] = std::from_chars(texto.data(), fim, pontos);\n    if (erro != std::errc{} || posicao != fim || pontos < 0 || pontos > 1000) {\n        std::cout << \"Pontuação inválida.\\n\";\n    } else {\n        std::cout << \"Lidos: \" << pontos << '\\n';\n    }\n}",
        "Qual teste detecta a parte abc na entrada 28abc?",
        "posicao != fim mostra que a conversão parou antes de consumir a string.",
        "Lidos: 28"
      ],
      [
        "Exceções e casos-limite",
        "Uma exceção interrompe a operação atual. catch trata um tipo de falha. Teste valores no limite e valores inválidos para conferir se a regra é aplicada.",
        [
          "Rode o programa e veja as três saídas.",
          "Identifique o tipo da exceção lançada.",
          "Substitua 1001 por -1 e confira se a regra também o rejeita."
        ],
        "exemplo.cpp",
        "#include <iostream>\n#include <stdexcept>\n\nint validar_pontos(int pontos) {\n    if (pontos < 0 || pontos > 1000) {\n        throw std::invalid_argument(\"Fora do intervalo.\");\n    }\n    return pontos;\n}\n\nint main() {\n    for (int entrada : {0, 1000, 1001}) {\n        try {\n            int pontos = validar_pontos(entrada);\n            std::cout << \"Válido: \" << pontos << '\\n';\n        } catch (const std::invalid_argument& erro) {\n            std::cout << erro.what() << '\\n';\n        }\n    }\n}",
        "Teste também o valor 1 e explique por que é válido.",
        "O intervalo inclui todos os valores de 0 até 1000, inclusive os limites.",
        "Válido: 0\nVálido: 1000\nFora do intervalo."
      ],
      [
        "Projeto em C++: o mesmo placar",
        "Esta versão lê o mesmo arquivo da trilha de C. Usa std::ifstream para abrir o arquivo, std::vector para guardar as linhas válidas e std::ranges::sort para classificar os jogadores.",
        [
          "Baixe placar.cpp e placar.txt na mesma pasta.",
          "Compile com g++ -std=c++20 -Wall -Wextra -Wpedantic placar.cpp -o placar-cpp.",
          "Rode ./placar-cpp placar.txt e compare o resultado com a versão C. Teste também um arquivo com pontos acima de 1000."
        ],
        "placar.cpp",
        "#include <algorithm>\n#include <charconv>\n#include <fstream>\n#include <iostream>\n#include <stdexcept>\n#include <string>\n#include <string_view>\n#include <vector>\n\nstruct Jogador {\n    std::string nome;\n    int pontos;\n};\n\nJogador ler_registro(std::string_view linha) {\n    auto separador = linha.find(';');\n    if (separador == std::string_view::npos || separador == 0 || separador > 63) {\n        throw std::invalid_argument(\"Nome ou separador inválido.\");\n    }\n    std::string_view texto = linha.substr(separador + 1);\n    if (texto.empty() || texto.size() > 4 ||\n        texto.find_first_not_of(\"0123456789\") != std::string_view::npos) {\n        throw std::invalid_argument(\"Trecho de pontos inválido.\");\n    }\n    int pontos = 0;\n    const char* fim = texto.data() + texto.size();\n    auto [posicao, erro] = std::from_chars(texto.data(), fim, pontos);\n    if (erro != std::errc{} || posicao != fim || pontos > 1000) {\n        throw std::invalid_argument(\"Pontos fora do intervalo.\");\n    }\n    return {std::string(linha.substr(0, separador)), pontos};\n}\n\nstd::vector<Jogador> carregar(const char* caminho) {\n    std::ifstream entrada(caminho);\n    if (!entrada) {\n        throw std::runtime_error(\"Não foi possível abrir o placar.\");\n    }\n\n    std::vector<Jogador> jogadores;\n    std::string linha;\n    while (std::getline(entrada, linha)) {\n        if (!linha.empty() && linha.back() == '\\r') {\n            linha.pop_back();\n        }\n        if (jogadores.size() == 100) {\n            throw std::runtime_error(\"Limite de jogadores atingido.\");\n        }\n        try {\n            jogadores.push_back(ler_registro(linha));\n        } catch (const std::invalid_argument&) {\n            throw std::runtime_error(\n                \"Registro inválido na linha \" + std::to_string(jogadores.size() + 1) + \".\");\n        }\n    }\n    if (entrada.bad() || !entrada.eof()) {\n        throw std::runtime_error(\"Falha de leitura do placar.\");\n    }\n    return jogadores;\n}\n\nint main(int argc, char* argv[]) {\n    if (argc != 2) {\n        std::cerr << \"Uso: placar-cpp placar.txt\\n\";\n        return 1;\n    }\n    try {\n        auto jogadores = carregar(argv[1]);\n        std::ranges::sort(jogadores, [](const Jogador& a, const Jogador& b) {\n            if (a.pontos != b.pontos) {\n                return a.pontos > b.pontos;\n            }\n            return a.nome < b.nome;\n        });\n\n        std::cout << \"Classificação\\n\";\n        for (std::size_t i = 0; i < jogadores.size(); ++i) {\n            const auto& jogador = jogadores[i];\n            std::cout << i + 1 << \". \" << jogador.nome << \" · \" << jogador.pontos << \" pontos\\n\";\n        }\n    } catch (const std::runtime_error& erro) {\n        std::cerr << erro.what() << '\\n';\n        return 1;\n    }\n}",
        "Que responsabilidade o std::vector assume nesta versão?",
        "Ele administra o armazenamento em memória e libera seus recursos quando é destruído.",
        "Classificação\n1. Bia · 28 pontos\n2. Lia · 28 pontos\n3. Rui · 19 pontos"
      ]
    ],
    "C++"
  ]
];
