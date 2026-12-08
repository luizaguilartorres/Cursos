const course = [
  [
    "Primeiros passos com Git",
    "Iniciante",
    "Crie um repositório e entenda o que o Git registra.",
    "⌘",
    [
      [
        "Git, repositório e histórico",
        "Git é um programa que registra versões de arquivos. Um repositório inclui o histórico e as configurações locais. GitHub hospeda repositórios e oferece ferramentas para colaboração.",
        [
          "Instale o Git e confirme a instalação com o primeiro comando.",
          "No terminal, crie uma pasta chamada meu-portfolio-git e entre nela. Execute git init lá dentro.",
          "Use git status para conferir que o comando está rodando na pasta certa."
        ],
        "Terminal",
        "git --version\nmkdir meu-portfolio-git\ncd meu-portfolio-git\ngit init -b main\ngit status",
        "Em qual pasta fica o histórico do Git desse projeto?",
        "Na pasta oculta .git. Os arquivos visíveis ficam na área de trabalho."
      ],
      [
        "Área de trabalho, preparação e commit",
        "O arquivo que você edita fica na área de trabalho. git add guarda uma versão dele na área de preparação. git commit grava o conteúdo preparado no histórico.",
        [
          "Crie README.md num editor de texto e escreva # Meu portfólio de estudos.",
          "Confira o status antes e depois de git add.",
          "Se o Git solicitar identidade, configure user.name e user.email neste repositório. Para publicar, você pode usar o endereço noreply exibido nas configurações do GitHub."
        ],
        "Terminal",
        "git status --short\ngit add README.md\ngit status --short\n# Se precisar configurar a identidade deste projeto:\n# git config user.name \"Seu nome\"\n# git config user.email \"Seu endereço de commit\"\ngit commit -m \"Cria README do portfólio\"\ngit status --short",
        "O que acontece se você editar README.md de novo depois de git add?",
        "O Git continua com a versão anterior na área de preparação. Use git add outra vez para preparar a edição mais recente."
      ],
      [
        "Histórico e diferenças",
        "git log lista commits. git diff mostra as mudanças fora da preparação. git diff --staged mostra o conteúdo que entrará no próximo commit.",
        [
          "Adicione uma frase ao README.md sem fazer commit.",
          "Compare as duas formas de diff antes e depois de preparar o arquivo.",
          "Faça o commit da nova descrição e use o histórico para encontrar seu identificador."
        ],
        "Terminal",
        "git diff\ngit add README.md\ngit diff --staged\ngit commit -m \"Descreve a trilha de estudos\"\ngit log --oneline -5",
        "Por que git diff pode sair vazio mesmo quando git diff --staged mostra algo?",
        "Porque a edição foi preparada e a área de trabalho já coincide com o que está preparado."
      ]
    ]
  ],
  [
    "Histórico bem organizado",
    "Iniciante",
    "Escolha o que versionar e aprenda a corrigir mudanças.",
    "▤",
    [
      [
        "Arquivos ignorados",
        ".gitignore define padrões de arquivos que o Git deve deixar fora da preparação quando ainda não são rastreados. Inclua o próprio .gitignore no repositório.",
        [
          "Crie .gitignore na raiz com os padrões abaixo.",
          "Crie um rascunho em rascunhos/ e confira git status --short.",
          "Prepare e faça commit apenas de .gitignore. Use um arquivo de exemplo com valores fictícios quando precisar mostrar configurações."
        ],
        ".gitignore",
        ".env\nnode_modules/\nrascunhos/\n*.log",
        "Adicionar um nome ao .gitignore remove um arquivo que já entrou em um commit?",
        "O histórico continua com o arquivo. O padrão se aplica a arquivos ainda não rastreados."
      ],
      [
        "Imagine a revisão do seu commit",
        "Um commit pequeno registra uma mudança com um objetivo claro. A mensagem pode começar por um verbo e explicar o resultado. Confira o diff preparado antes de gravar.",
        [
          "Adicione uma seção Materiais ao README.",
          "Prepare só README.md e revise o que mudará.",
          "Faça o commit e use git show para conferir o conteúdo gravado."
        ],
        "Terminal",
        "git status --short\ngit add README.md\ngit diff --staged\ngit commit -m \"Adiciona seção de materiais ao README\"\ngit show --stat HEAD",
        "Você mudou a documentação e adicionou um exercício independente. Como organizaria os commits?",
        "Prepare os arquivos da documentação e faça um commit. Em seguida, prepare o exercício e faça outro."
      ],
      [
        "Despreparar e reverter",
        "git restore --staged retira um arquivo da preparação e preserva o conteúdo editado. git revert grava um novo commit que compensa a mudança de um commit anterior.",
        [
          "Faça uma edição de teste no README, prepare o arquivo e use o primeiro comando.",
          "Com git diff, confira que a edição continua na área de trabalho.",
          "Para praticar revert, faça commit da edição isolada, veja se a árvore está limpa e execute os dois últimos comandos."
        ],
        "Terminal",
        "git restore --staged README.md\ngit diff -- README.md\n\n# Depois de gravar um commit de teste, com a área limpa:\ngit revert --no-edit HEAD\ngit log --oneline -3",
        "Qual evento fica no histórico após git revert?",
        "O commit anterior e um novo commit que aplica sua mudança inversa."
      ]
    ]
  ],
  [
    "Branches e integração",
    "Intermediário",
    "Trabalhe em paralelo e reúna mudanças com segurança.",
    "◇",
    [
      [
        "Abra uma branch",
        "Uma branch é um nome que aponta para um commit. Ao gravar um commit, a branch atual avança. Crie uma branch para experimentar sem avançar main.",
        [
          "Com main limpa, crie a branch docs-links.",
          "Acrescente uma seção Links ao README e grave a mudança.",
          "Volte a main e confira que a seção ainda está apenas na branch docs-links."
        ],
        "Terminal",
        "git switch -c docs-links\n# Edite README.md\ngit add README.md\ngit commit -m \"Adiciona links de estudo\"\ngit switch main\ngit log --oneline -3",
        "Em qual branch aparece o commit Adiciona links de estudo?",
        "Em docs-links. main só recebe a mudança depois da integração."
      ],
      [
        "Merge e fast-forward",
        "git merge incorpora mudanças da branch informada à branch atual. Quando a branch atual é ancestral direto da outra, o Git pode avançar o ponteiro por fast-forward.",
        [
          "Confira que main é a branch atual.",
          "Integre docs-links usando --ff-only, que só aceita fast-forward.",
          "Revise o gráfico e veja em que commit os dois nomes apontam."
        ],
        "Terminal",
        "git switch main\ngit merge --ff-only docs-links\ngit log --graph --oneline --decorate --all",
        "O que acontece se main também ganhar commits independentes?",
        "--ff-only recusa a integração. Um merge comum pode combinar as duas linhas de trabalho."
      ],
      [
        "Resolva um conflito",
        "Um conflito ocorre quando o Git precisa de uma decisão para combinar mudanças, por exemplo quando duas branches editam a mesma linha de formas diferentes.",
        [
          "A partir de main, crie git switch -c titulo-alternativo. Altere a primeira linha do README e faça commit.",
          "Volte a main, faça outra edição na mesma linha e grave. Execute git merge titulo-alternativo.",
          "Abra o README, escolha o título final e remova os marcadores de conflito. Prepare o arquivo e conclua o merge."
        ],
        "Terminal",
        "git merge titulo-alternativo\ngit status\n# Resolva README.md no editor antes de continuar.\ngit add README.md\ngit commit -m \"Integra versões do título\"\ngit log --graph --oneline --all",
        "Em que momento o Git sabe que a resolução do README está pronta?",
        "Depois de editar o conteúdo final, git add README.md marca o conflito do arquivo como resolvido."
      ]
    ]
  ],
  [
    "GitHub e repositórios remotos",
    "Intermediário",
    "Envie seu projeto e acompanhe novas versões.",
    "⇄",
    [
      [
        "Crie o repositório remoto",
        "Um remoto é um repositório acessado por URL. origin é o nome padrão quando você clona. Ao conectar um repositório já criado localmente, comece com um remoto vazio para compartilhar o histórico existente.",
        [
          "No GitHub, crie um repositório vazio, sem adicionar README, licença ou .gitignore nessa etapa.",
          "Escolha privado para acesso controlado ou público se já quiser expor o material. Substitua SEU-USUARIO e SEU-REPO pela URL do seu repositório.",
          "Confira o remoto antes de enviar a branch main. Siga o fluxo de autenticação indicado pelo seu cliente Git."
        ],
        "Terminal",
        "git remote add origin https://github.com/SEU-USUARIO/SEU-REPO.git\ngit remote -v\ngit push -u origin main",
        "O que a opção -u configura?",
        "Ela associa a branch local main à branch remota correspondente, facilitando push e pull futuros nessa branch."
      ],
      [
        "Clone, fetch e pull",
        "clone cria uma cópia local do repositório. fetch atualiza as referências remotas sem alterar os arquivos da branch atual. pull --ff-only baixa as mudanças e avança a branch local quando isso é possível sem merge.",
        [
          "Clone seu repositório em uma pasta irmã chamada copia-portfolio.",
          "No projeto original, faça e envie um pequeno commit. Na cópia, compare main com origin/main após fetch.",
          "Depois de conferir a diferença, traga os commits para a branch local."
        ],
        "Terminal",
        "git clone https://github.com/SEU-USUARIO/SEU-REPO.git copia-portfolio\ncd copia-portfolio\ngit fetch origin\ngit log --oneline main..origin/main\ngit pull --ff-only",
        "Por que a cópia pode mostrar commits novos em origin/main antes de o README mudar?",
        "fetch atualiza a referência remota; sua branch local e a área de trabalho só mudam depois da integração."
      ],
      [
        "Pull request e revisão",
        "Uma pull request propõe que commits de uma branch entrem em outra. No GitHub, o seletor base aponta para o destino e compare identifica os commits propostos.",
        [
          "Na cópia sincronizada, crie uma branch docs-portfolio. Edite e faça commit de uma seção Projeto no README.",
          "Envie a branch e abra uma pull request com base main e compare docs-portfolio.",
          "Revise os arquivos alterados, explique como você verificou a mudança e integre a proposta quando estiver pronta."
        ],
        "Terminal",
        "git switch -c docs-portfolio\n# Edite README.md\ngit add README.md\ngit commit -m \"Documenta o projeto de portfólio\"\ngit push -u origin docs-portfolio",
        "Como você atualiza uma pull request que já está aberta?",
        "Faça outro commit na mesma branch e envie-o com git push. A proposta passa a incluir o novo commit."
      ]
    ]
  ],
  [
    "Colaboração e recuperação",
    "Avançado",
    "Trate divergências, rastreie mudanças e preserve o histórico.",
    "◎",
    [
      [
        "Divergência entre branches",
        "Quando as duas cópias avançam em direções diferentes, a branch local e a remota têm commits próprios. Use fetch e o gráfico para entender a situação antes de integrar.",
        [
          "Trabalhe em main com a área limpa e execute fetch.",
          "Leia o gráfico e identifique commits exclusivos de cada lado.",
          "Se houver divergência neste projeto de prática, use merge para combinar os históricos. Revise o resultado antes de enviar."
        ],
        "Terminal",
        "git switch main\ngit fetch origin\ngit log --left-right --graph --oneline main...origin/main\ngit merge origin/main\ngit status",
        "O que os marcadores < e > indicam no gráfico?",
        "< marca commits exclusivos de main, à esquerda do comando, e > marca commits exclusivos de origin/main."
      ],
      [
        "Investigue com log, show e blame",
        "git log limitado por caminho ajuda a localizar alterações em um arquivo. git show abre o conteúdo de um commit. git blame identifica o último commit que alterou cada linha na revisão consultada.",
        [
          "Liste o histórico do README com os patches.",
          "Inspecione as primeiras cinco linhas com git blame.",
          "Copie o identificador de uma linha e substitua HASH no último comando."
        ],
        "Terminal",
        "git log -p -- README.md\ngit blame -L 1,5 -- README.md\ngit show HASH",
        "O que fazer se o README tiver menos de cinco linhas?",
        "Reduza o intervalo ao tamanho real, por exemplo git blame -L 1,2 -- README.md."
      ],
      [
        "Tags para marcar versões",
        "Uma tag dá um nome a um commit, como v1.0.0. Uma tag anotada guarda também uma mensagem e metadados. Ela pode marcar uma versão apresentada no portfólio.",
        [
          "Sincronize main e confira o último commit.",
          "Crie uma tag anotada e veja seus detalhes.",
          "Envie apenas a tag v1.0.0 ao remoto configurado."
        ],
        "Terminal",
        "git switch main\ngit pull --ff-only\ngit tag -a v1.0.0 -m \"Primeira versão do portfólio\"\ngit show v1.0.0\ngit push origin v1.0.0",
        "O que acontece com a tag se você fizer mais commits depois?",
        "Ela continua apontando para o commit que marcou. A branch main avança."
      ]
    ]
  ],
  [
    "Portfólio no GitHub",
    "Avançado",
    "Documente, revise e compartilhe uma versão do seu trabalho.",
    "▱",
    [
      [
        "Um README que apresenta o projeto",
        "O README costuma ser o primeiro lugar que alguém lê ao abrir um repositório. Explique para que serve o projeto, como experimentá-lo e o que você fez.",
        [
          "Adapte o modelo para um projeto seu, com instruções que você já verificou.",
          "Inclua exemplos ou uma imagem própria se ajudarem a entender o trabalho.",
          "Revise a leitura pelo GitHub depois de enviar as mudanças."
        ],
        "README.md",
        "# Meu projeto\n\n## O que faz\nOrganiza as anotações e exercícios que usei para estudar.\n\n## Como consultar\nAbra a pasta de exercícios e siga as instruções de cada arquivo.\n\n## O que aprendi\nCriei branches, revisei mudanças e integrei uma pull request.",
        "Como uma pessoa consegue experimentar seu projeto sem ter seu computador?",
        "Escreva as dependências, os comandos de instalação e um exemplo de execução usando caminhos relativos."
      ],
      [
        "Revise o que será compartilhado",
        "A visibilidade do repositório determina quem pode acessá-lo. Faça uma revisão do histórico e dos arquivos antes de divulgar o link. Inclua materiais que você tem autorização para compartilhar.",
        [
          "Confira no GitHub a visibilidade que você escolheu para seu repositório.",
          "Revise os arquivos rastreados e procure dados pessoais, senhas e materiais de outras pessoas.",
          "Abra o README e confira instruções, caminhos de imagens e links."
        ],
        "Terminal",
        "git status --short\ngit ls-files\ngit log --oneline -10\ngit remote -v",
        "Um arquivo aparece em git ls-files, embora esteja no .gitignore. O que isso indica?",
        "Ele já está rastreado. Revise também o histórico antes de compartilhar o repositório."
      ],
      [
        "Entregue seu portfólio",
        "O projeto final reúne um histórico legível, um README que apresenta seu trabalho e uma mudança integrada por pull request. A tag identifica a versão que você quer demonstrar.",
        [
          "Sincronize main e confira se a branch e a tag aparecem no repositório remoto.",
          "Abra um link para a pull request integrada e verifique o que ela demonstra.",
          "Compartilhe o endereço com alguém que pode acessá-lo e peça que siga as instruções do README."
        ],
        "Terminal",
        "git switch main\ngit pull --ff-only\ngit status --short\ngit log --graph --oneline --decorate -8\ngit tag --list",
        "Que evidências mostram que outra pessoa pode acompanhar sua evolução?",
        "Um README claro, commits que explicam etapas, uma pull request revisável e uma tag ligada à versão apresentada."
      ]
    ]
  ]
];
