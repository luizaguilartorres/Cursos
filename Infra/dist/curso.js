const course = [
  [
    "Linux e terminal",
    "Linux",
    "Entenda arquivos, processos e permissões.",
    [
      [
        "Navegue por arquivos",
        "O terminal executa comandos no diretório atual. pwd mostra o caminho, ls lista os itens e cd troca de pasta.",
        [
          "Leia o exemplo e identifique a etapa que ele representa.",
          "Pratique em uma pasta de treino ou no serviço local do projeto. Confira o resultado antes de fazer o exercício."
        ],
        "Exemplo",
        "pwd\nls -la\nmkdir -p pratica-infra\ncd pratica-infra\nprintf 'serviço local\\n' > nota.txt\ncat nota.txt",
        "Crie um segundo arquivo e confira onde ele foi criado.",
        "Rode pwd antes de criar e ls depois."
      ],
      [
        "Permissões e arquivos próprios",
        "O Linux separa permissões de usuário, grupo e outros. chmod muda as permissões de um arquivo que você controla.",
        [
          "Leia o exemplo e identifique a etapa que ele representa.",
          "Pratique em uma pasta de treino ou no serviço local do projeto. Confira o resultado antes de fazer o exercício."
        ],
        "Exemplo",
        "ls -l nota.txt\nchmod u=rw,go= nota.txt\nls -l nota.txt",
        "Quais permissões o dono recebeu?",
        "Leitura e escrita. O comando atua no nota.txt da sua pasta de prática."
      ],
      [
        "Processos e serviços",
        "Um processo executa um programa. Um serviço costuma continuar rodando para responder a solicitações.",
        [
          "Leia o exemplo e identifique a etapa que ele representa.",
          "Pratique em uma pasta de treino ou no serviço local do projeto. Confira o resultado antes de fazer o exercício."
        ],
        "Exemplo",
        "ps -o pid,comm -p $$\npython3 servidor.py\n# Em outro terminal, confirme a resposta:\ncurl http://127.0.0.1:8080/health",
        "Como parar o servidor que você abriu nesse terminal?",
        "Use Ctrl+C na janela em que o servidor está executando."
      ]
    ]
  ],
  [
    "Redes e aplicações",
    "Redes",
    "Acompanhe o caminho de uma requisição.",
    [
      [
        "IPs, portas e localhost",
        "O IP identifica uma interface e a porta identifica um ponto de comunicação. O loopback 127.0.0.1 é o próprio computador.",
        [
          "Leia o exemplo e identifique a etapa que ele representa.",
          "Pratique em uma pasta de treino ou no serviço local do projeto. Confira o resultado antes de fazer o exercício."
        ],
        "Exemplo",
        "curl -i http://127.0.0.1:8080/health",
        "Qual porta o laboratório usa?",
        "8080. O endereço do projeto é local."
      ],
      [
        "DNS, HTTP e HTTPS",
        "DNS resolve nomes para endereços. HTTP troca mensagens. HTTPS protege a conexão com TLS.",
        [
          "Leia o exemplo e identifique a etapa que ele representa.",
          "Pratique em uma pasta de treino ou no serviço local do projeto. Confira o resultado antes de fazer o exercício."
        ],
        "Exemplo",
        "Nome → DNS → endereço IP\nNavegador → HTTPS → servidor\nServidor → resposta HTTP → navegador",
        "O que acontece se o nome não resolver?",
        "O cliente não consegue localizar o servidor por aquele nome."
      ],
      [
        "Diagnóstico local",
        "Observe o processo, a porta e a resposta antes de mudar configurações. Um 404 significa que houve resposta, mas aquele caminho não foi encontrado.",
        [
          "Leia o exemplo e identifique a etapa que ele representa.",
          "Pratique em uma pasta de treino ou no serviço local do projeto. Confira o resultado antes de fazer o exercício."
        ],
        "Exemplo",
        "curl -i http://127.0.0.1:8080/health\ncurl -i http://127.0.0.1:8080/rota-ausente",
        "Compare 404 com parar o serviço e tentar outra vez.",
        "Sem o serviço, a conexão ao endereço local pode falhar antes de existir uma resposta HTTP."
      ]
    ]
  ],
  [
    "Contêineres",
    "DevOps",
    "Empacote um serviço e rode localmente.",
    [
      [
        "Imagem e contêiner",
        "Uma imagem contém os arquivos e configurações usados para iniciar um contêiner. O processo executado usa um ambiente isolado.",
        [
          "Leia o exemplo e identifique a etapa que ele representa.",
          "Pratique em uma pasta de treino ou no serviço local do projeto. Confira o resultado antes de fazer o exercício."
        ],
        "Exemplo",
        "docker build -t infra-lab .\ndocker run --rm -p 127.0.0.1:8080:8080 infra-lab",
        "Qual porta está disponível no seu computador?",
        "8080, publicada apenas em 127.0.0.1."
      ],
      [
        "Dockerfile e execução",
        "FROM escolhe uma imagem de base. COPY inclui o código. CMD define o que será executado.",
        [
          "Leia o exemplo e identifique a etapa que ele representa.",
          "Pratique em uma pasta de treino ou no serviço local do projeto. Confira o resultado antes de fazer o exercício."
        ],
        "Exemplo",
        "FROM python:3.13-slim\nWORKDIR /app\nCOPY servidor.py .\nENV LAB_HOST=0.0.0.0\nCMD [\"python\", \"servidor.py\"]",
        "Por que o processo escuta em 0.0.0.0 no contêiner?",
        "Para receber conexões encaminhadas à interface do contêiner. A publicação no computador continua limitada ao loopback."
      ],
      [
        "Compose e logs",
        "Compose descreve serviços e portas num arquivo. Logs registram o que o serviço fez durante a execução.",
        [
          "Leia o exemplo e identifique a etapa que ele representa.",
          "Pratique em uma pasta de treino ou no serviço local do projeto. Confira o resultado antes de fazer o exercício."
        ],
        "Exemplo",
        "docker compose up --build -d\ndocker compose ps\ndocker compose logs servidor\ndocker compose down",
        "Onde conferir se GET /health chegou ao serviço?",
        "Use docker compose logs servidor depois de consultar a rota."
      ]
    ]
  ],
  [
    "Nuvem e operação",
    "Cloud",
    "Compare os componentes de uma hospedagem.",
    [
      [
        "Máquinas, serviços gerenciados e regiões",
        "Uma máquina virtual oferece um sistema para administrar. Um serviço gerenciado assume tarefas de operação. A região indica onde os recursos ficam.",
        [
          "Leia o exemplo e identifique a etapa que ele representa.",
          "Pratique em uma pasta de treino ou no serviço local do projeto. Confira o resultado antes de fazer o exercício."
        ],
        "Exemplo",
        "Aplicação → serviço de computação\nDados duráveis → armazenamento ou banco gerenciado\nUsuários → DNS e HTTPS",
        "Que recursos você mapearia para publicar o painel web?",
        "Computação para a API, armazenamento persistente, domínio e HTTPS."
      ],
      [
        "Configuração e ambientes",
        "Separe código de configuração. Variáveis de ambiente podem indicar host e porta. Segredos devem ficar no gerenciador de configuração do ambiente.",
        [
          "Leia o exemplo e identifique a etapa que ele representa.",
          "Pratique em uma pasta de treino ou no serviço local do projeto. Confira o resultado antes de fazer o exercício."
        ],
        "Exemplo",
        "LAB_PORT=8081 python3 servidor.py\n# Em outro terminal:\ncurl http://127.0.0.1:8081/health",
        "Por que não gravar um token no Git?",
        "O histórico pode continuar contendo o token mesmo depois de remover a linha."
      ],
      [
        "Dados, custos e disponibilidade",
        "Recursos de nuvem podem ter cobrança. Compare disponibilidade, região, persistência, monitoramento e orçamento antes de escolher.",
        [
          "Leia o exemplo e identifique a etapa que ele representa.",
          "Pratique em uma pasta de treino ou no serviço local do projeto. Confira o resultado antes de fazer o exercício."
        ],
        "Exemplo",
        "Checklist para um exercício de planejamento:\nRegião e recursos\nArmazenamento persistente\nAlertas de uso e custo\nProcedimento de recuperação",
        "O laboratório exige contratar uma nuvem?",
        "O projeto roda no próprio computador. A arquitetura de nuvem é uma atividade de planejamento."
      ]
    ]
  ],
  [
    "Automação e observabilidade",
    "DevOps",
    "Teste mudanças e acompanhe a saúde do serviço.",
    [
      [
        "Integração contínua",
        "CI executa verificações sempre que o código muda. Comece com o mesmo comando de teste que funciona localmente.",
        [
          "Leia o exemplo e identifique a etapa que ele representa.",
          "Pratique em uma pasta de treino ou no serviço local do projeto. Confira o resultado antes de fazer o exercício."
        ],
        "Exemplo",
        "python -m unittest -v",
        "O que a CI deve fazer quando um teste falha?",
        "Marcar a execução como falha e mostrar o log para permitir corrigir o problema."
      ],
      [
        "Logs, métricas e rota de saúde",
        "Logs registram eventos. Métricas agregam medidas como contagem e tempo. Uma rota de saúde pode responder se o serviço está ativo.",
        [
          "Leia o exemplo e identifique a etapa que ele representa.",
          "Pratique em uma pasta de treino ou no serviço local do projeto. Confira o resultado antes de fazer o exercício."
        ],
        "Exemplo",
        "GET /health → 200 {\"status\":\"ok\"}\nMétricas úteis: quantidade de respostas e duração",
        "O retorno 200 garante que cada dependência externa está saudável?",
        "Apenas o que a rota realmente verifica. Documente exatamente o que a verificação cobre."
      ],
      [
        "Versões e recuperação",
        "Registre quais mudanças entraram em cada versão. Tenha um caminho para voltar a uma versão que funcionava e confira se os dados também podem ser recuperados.",
        [
          "Leia o exemplo e identifique a etapa que ele representa.",
          "Pratique em uma pasta de treino ou no serviço local do projeto. Confira o resultado antes de fazer o exercício."
        ],
        "Exemplo",
        "Código revisado → testes → nova versão\nFalha → logs → restaurar versão estável → verificar /health",
        "O que vem depois de restaurar a versão?",
        "Confirme a rota de saúde e as operações principais."
      ]
    ]
  ],
  [
    "Projeto de infraestrutura",
    "Projeto",
    "Rode, teste e documente um serviço próprio.",
    [
      [
        "Suba o serviço local",
        "O pacote traz um servidor Python e uma configuração Docker. Comece pelo modo local para ver o processo e a porta.",
        [
          "Leia o exemplo e identifique a etapa que ele representa.",
          "Pratique em uma pasta de treino ou no serviço local do projeto. Confira o resultado antes de fazer o exercício."
        ],
        "Exemplo",
        "python servidor.py\n# Abra http://127.0.0.1:8080/health no navegador.",
        "Acesse /info e compare com /health.",
        "/info descreve o laboratório. /health retorna o estado do serviço."
      ],
      [
        "Repita com Compose",
        "Pare o servidor local antes de publicar a mesma porta pelo Docker. Compare as respostas e acompanhe os logs.",
        [
          "Leia o exemplo e identifique a etapa que ele representa.",
          "Pratique em uma pasta de treino ou no serviço local do projeto. Confira o resultado antes de fazer o exercício."
        ],
        "Exemplo",
        "docker compose up --build -d\ndocker compose logs servidor\ncurl -i http://127.0.0.1:8080/health\ndocker compose down",
        "Que alternativa você tem se já houver outro programa na porta?",
        "Use outra porta local na configuração de publicação e ajuste a URL de teste."
      ],
      [
        "Entregue um runbook",
        "Um runbook registra como iniciar, verificar e parar o serviço. Escreva os passos que alguém consegue repetir e o que olhar diante de uma falha.",
        [
          "Leia o exemplo e identifique a etapa que ele representa.",
          "Pratique em uma pasta de treino ou no serviço local do projeto. Confira o resultado antes de fazer o exercício."
        ],
        "Exemplo",
        "Iniciar serviço\nConfirmar /health\nConferir logs e porta\nParar o serviço\nRegistrar resultados dos testes",
        "O que escrever se Docker ainda não estiver instalado?",
        "Indique que o modo Python foi testado e deixe claro o requisito do modo Docker."
      ]
    ]
  ]
];
