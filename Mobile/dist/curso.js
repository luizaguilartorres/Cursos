const course = [
  [
    "Fundamentos mobile",
    "Base",
    "Entenda as plataformas, prepare o ambiente e rode a primeira tela.",
    [
      [
        "Android, iOS e as opções de desenvolvimento",
        "Um aplicativo mobile leva a interface ao sistema do aparelho. Android e iOS têm controles, permissões e ferramentas próprias. React Native reaproveita código da interface e usa componentes que renderizam nas plataformas.",
        [
          "Compare uma tela mobile com um site aberto pelo navegador.",
          "Identifique o papel de Kotlin no Android, de Swift no iOS e de TypeScript com React Native.",
          "Abra a demonstração do curso para conhecer o app de cartões."
        ],
        "Mapa das opções",
        "Android nativo → Kotlin e Android Studio\niOS nativo     → Swift e Xcode\nApp compartilhado → TypeScript, React Native e Expo",
        "Qual abordagem usaremos para compartilhar código entre Android e iOS?",
        "React Native com TypeScript. Algumas decisões, como permissões e testes no aparelho, ainda dependem da plataforma."
      ],
      [
        "Prepare Expo, Android e iOS",
        "Expo organiza o ambiente e a execução do projeto. Use Node.js LTS e um aparelho com o Expo Go compatível ou uma build de desenvolvimento. O simulador de iOS do Xcode exige macOS.",
        [
          "Baixe o ZIP, extraia e abra um terminal dentro da pasta.",
          "Instale as dependências e inicie o servidor do Expo.",
          "Use um aparelho compatível, o emulador Android ou o simulador iOS no Mac. Se estiver sem aparelho, use npm run web para praticar no navegador."
        ],
        "Terminal",
        "node --version\nnpm install\nnpm start\n# Para praticar pelo navegador:\nnpm run web",
        "De quais maneiras você consegue testar usando Windows?",
        "Em um aparelho compatível, em um emulador Android ou na versão web. O simulador do Xcode fica no Mac."
      ],
      [
        "Sua primeira tela com TSX",
        "Componentes React descrevem a interface. No React Native, View funciona como contêiner e Text mostra texto. TSX permite misturar a estrutura do componente com expressões TypeScript.",
        [
          "Em uma cópia de prática do projeto, substitua App.tsx pelo exemplo.",
          "Abra o app e confira o título.",
          "Troque a constante nome e observe o texto mudar."
        ],
        "App.tsx",
        "import { Text, View } from \"react-native\";\n\nexport default function App() {\n  const nome = \"Ana\";\n  return (\n    <View style={{ flex: 1, justifyContent: \"center\", padding: 24 }}>\n      <Text>Olá, {nome}!</Text>\n    </View>\n  );\n}",
        "Adicione uma linha abaixo da saudação.",
        "Insira outro componente Text dentro da View."
      ]
    ]
  ],
  [
    "Interface e interação",
    "Interface",
    "Monte telas legíveis em diferentes aparelhos.",
    [
      [
        "Flexbox, medidas e áreas seguras",
        "O Flexbox organiza elementos com base no espaço disponível. A tela pode ter recortes, barra de status ou indicador de gestos. Uma área segura ajuda o conteúdo a ficar visível.",
        [
          "Abra App.tsx e localize SafeAreaProvider e SafeAreaView.",
          "Observe a linha de botões com flexWrap.",
          "Teste a interface numa largura estreita e confirme que os controles ainda aparecem."
        ],
        "Estilos do app",
        "const linha = {\n  flexDirection: \"row\",\n  flexWrap: \"wrap\",\n  gap: 8,\n} as const;",
        "O que acontece se a tela não tiver espaço para todos os botões na mesma linha?",
        "Com flexWrap, os botões seguintes passam para outra linha."
      ],
      [
        "Props e componentes reutilizáveis",
        "Props são dados enviados a um componente. Um botão reutilizável recebe um rótulo e uma ação. A mesma peça pode aparecer em várias telas.",
        [
          "Encontre o componente Botao no projeto.",
          "Compare as chamadas Ver resposta e Próximo.",
          "Crie uma variação de estilo sem repetir o componente inteiro."
        ],
        "TSX · trecho",
        "type Props = { rotulo: string; acao: () => void };\n\nfunction Acao({ rotulo, acao }: Props) {\n  return (\n    <Pressable accessibilityRole=\"button\" onPress={acao}>\n      <Text>{rotulo}</Text>\n    </Pressable>\n  );\n}",
        "Qual prop permite que os dois botões façam coisas diferentes?",
        "acao recebe uma função diferente em cada uso."
      ],
      [
        "Acessibilidade e área de toque",
        "Botões precisam de nomes claros, espaço suficiente para tocar e contraste. Leitores de tela usam funções e rótulos para descrever a interface.",
        [
          "Ative TalkBack ou VoiceOver se tiver aparelho. Na web, experimente navegar pelo teclado.",
          "Confira se cada campo anuncia Pergunta ou Resposta.",
          "Aumente o tamanho do texto e observe se as ações continuam visíveis."
        ],
        "TSX · trecho",
        "<Pressable accessibilityRole=\"button\" onPress={mostrarResposta}\n  style={{ minHeight: 48, justifyContent: \"center\" }}>\n  <Text>Ver resposta</Text>\n</Pressable>",
        "Que rótulo explica melhor a ação depois de revelar o cartão?",
        "Ocultar resposta. O rótulo deve indicar o que acontece no próximo toque."
      ]
    ]
  ],
  [
    "Telas, estado e listas",
    "Interface",
    "Controle o fluxo de revisão com componentes React.",
    [
      [
        "Estado e resposta revelada",
        "useState guarda valores que afetam o que a tela mostra. Atualizar o estado provoca uma nova renderização.",
        [
          "Abra o projeto e toque em Ver resposta.",
          "No código, encontre o estado aberto e os lugares que o alteram.",
          "Passe ao próximo cartão e confirme que a resposta volta a ficar oculta."
        ],
        "TSX · trecho",
        "const [aberto, setAberto] = useState(false);\n\n<Pressable onPress={() => setAberto(valor => !valor)}>\n  <Text>{aberto ? \"Ocultar resposta\" : \"Ver resposta\"}</Text>\n</Pressable>",
        "Que estado deve mudar ao passar para o próximo cartão?",
        "Mude o índice e volte aberto para false."
      ],
      [
        "Navegação entre revisão e cadastro",
        "Aplicativos costumam ter telas e rotas. Este projeto alterna duas telas com estado. Um roteador, como Expo Router, é útil ao adicionar mais rotas e histórico de navegação.",
        [
          "Toque em Criar cartão e volte a Revisar.",
          "Localize o estado tela em App.tsx.",
          "Relacione cada valor desse estado ao trecho que aparece na interface."
        ],
        "TypeScript",
        "type Tela = \"revisar\" | \"criar\";\nconst [tela, setTela] = useState<Tela>(\"revisar\");\n\n// Ao tocar em Criar cartão:\nsetTela(\"criar\");",
        "Que nome você daria a uma tela que lista todos os cartões?",
        "Por exemplo, colecao. Acrescente o valor ao tipo e então implemente a tela correspondente."
      ],
      [
        "Identificadores e listas de cartões",
        "Uma chave estável identifica o mesmo item entre renderizações. Para listas longas, FlatList pode renderizar sob demanda.",
        [
          "Abra cartoes.ts e encontre o ID de cada cartão inicial.",
          "Adicione um cartão e veja como o próximo ID é escolhido.",
          "Imagine uma tela com 500 cartões e compare FlatList com uma lista construída toda de uma vez."
        ],
        "TSX · trecho para expansão",
        "<FlatList\n  data={cartoes}\n  keyExtractor={cartao => String(cartao.id)}\n  renderItem={({ item }) => <Text>{item.pergunta}</Text>}\n/>",
        "Por que o ID é melhor que a posição da lista como chave?",
        "Ao reordenar a lista, a posição muda. O ID continua representando o mesmo cartão."
      ]
    ]
  ],
  [
    "Dados e funcionamento offline",
    "Dados e APIs",
    "Valide entradas e preserve o estado no aparelho.",
    [
      [
        "Formulários e teclado",
        "TextInput recebe texto do teclado. Valide as entradas antes de persistir. Uma pergunta composta só de espaços deve ser rejeitada.",
        [
          "Abra Criar cartão e tente salvar sem pergunta.",
          "Preencha os dois campos e confira o resultado.",
          "Gire o aparelho ou reduza a altura da janela e teste a área rolável."
        ],
        "TypeScript · regra",
        "const pergunta = entrada.trim();\nif (!pergunta || pergunta.length > 120) {\n  throw Error(\"Informe uma pergunta de até 120 caracteres.\");\n}",
        "Por que trim vem antes da validação?",
        "Ele remove espaços das extremidades para que uma entrada só com espaços seja detectada como vazia."
      ],
      [
        "AsyncStorage e persistência",
        "AsyncStorage salva pares de chave e valor em texto. O projeto usa JSON para guardar cartões e revisões. Ao abrir, valida os dados antes de reconstruir o estado.",
        [
          "Crie um cartão e marque um como revisado.",
          "Feche completamente o app e abra novamente.",
          "Leia armazenamento.ts e identifique a chave que agrupa os dados."
        ],
        "TypeScript",
        "import AsyncStorage from \"@react-native-async-storage/async-storage\";\n\nawait AsyncStorage.setItem(\"cartoes\", JSON.stringify(colecao));\nconst texto = await AsyncStorage.getItem(\"cartoes\");",
        "Que tipo de informação cabe nessa coleção de exercícios?",
        "Perguntas, respostas e IDs de revisão. Dados sensíveis exigem outro tipo de armazenamento."
      ],
      [
        "Offline, carregamento e mensagens",
        "Uma aplicação pode funcionar com dados locais quando não há rede. Operações assíncronas podem demorar ou falhar. Mostre o estado atual e uma forma clara de tentar novamente.",
        [
          "Abra o app já carregado e faça uma revisão.",
          "Encontre a tela Carregando cartões… e o aviso de falha de gravação.",
          "Explique o que o usuário ainda pode fazer com os cartões locais."
        ],
        "Estados da tela",
        "Carregando → leitura em andamento\nPronto      → cartões disponíveis\nFalha       → informe o que aconteceu e indique como tentar novamente",
        "O que ajuda a distinguir falha de leitura de uma coleção vazia?",
        "Uma mensagem específica para cada estado. O app mantém exemplos iniciais quando a coleção ainda não existe."
      ]
    ]
  ],
  [
    "APIs e diferenças de plataforma",
    "Dados e APIs",
    "Conecte sistemas e entenda os recursos do aparelho.",
    [
      [
        "HTTP e integração com APIs",
        "Uma API pode disponibilizar cartões de um servidor. Use GET para consultar JSON, valide a resposta e trate erros antes de atualizar a tela.",
        [
          "Revise GET e JSON no curso de Banco de Dados.",
          "Compare um app com dados locais e um app que sincroniza com um servidor.",
          "Use o trecho como ponto de partida quando tiver uma API HTTPS de cartões."
        ],
        "TypeScript · trecho",
        "async function carregar(url: string) {\n  const resposta = await fetch(url);\n  if (!resposta.ok) throw Error(\"HTTP \" + resposta.status);\n  const dados: unknown = await resposta.json();\n  return dados;\n}",
        "O que fazer antes de renderizar dados recebidos de uma API?",
        "Valide se há uma lista e se cada cartão contém ID, pergunta e resposta nos tipos esperados."
      ],
      [
        "Permissões e privacidade",
        "Câmera, localização e notificações exigem decisões sobre permissões. Peça somente o acesso necessário quando a pessoa iniciar uma ação que depende dele.",
        [
          "Liste quais permissões o app de cartões realmente precisa.",
          "Imagine um recurso de fotografar um cartão e descreva quando a câmera seria pedida.",
          "Descreva o fluxo caso a pessoa negue a permissão."
        ],
        "Fluxo de permissão",
        "A pessoa toca em Fotografar\n→ o app apresenta o motivo\n→ o sistema pede a permissão\n→ a pessoa pode permitir ou continuar digitando",
        "O app precisa pedir câmera para cadastrar um cartão digitado?",
        "O formulário de texto funciona sem acesso à câmera."
      ],
      [
        "Comportamentos de Android e iOS",
        "Botão de voltar, teclado, tamanho do texto e áreas seguras podem variar. Use componentes compartilhados quando satisfizerem as duas plataformas e adapte apenas os pontos que precisam de comportamento específico.",
        [
          "Compare o comportamento do teclado em duas plataformas disponíveis.",
          "Teste a tela com texto maior e com pouco espaço vertical.",
          "Observe como Platform.OS distingue o ambiente atual."
        ],
        "TypeScript",
        "import { Platform } from \"react-native\";\n\nconst plataforma = Platform.OS === \"ios\" ? \"iOS\"\n  : Platform.OS === \"android\" ? \"Android\" : \"Web\";",
        "Qual comportamento deve ser verificado separadamente em Android e iOS?",
        "Por exemplo, a ação Voltar e o que acontece com o formulário quando o teclado está aberto."
      ]
    ]
  ],
  [
    "Testes e entrega mobile",
    "Publicação",
    "Verifique regras, teste no aparelho e planeje uma build.",
    [
      [
        "Teste as regras sem abrir o aplicativo",
        "Funções puras podem ser verificadas em Node.js. Os testes do projeto cobrem cadastro, duplicidade de revisão e recuperação de dados.",
        [
          "Rode npm test na pasta do projeto.",
          "Leia o teste que rejeita texto vazio.",
          "Altere uma regra em uma cópia e veja qual teste detecta a mudança."
        ],
        "Terminal",
        "npm run typecheck\nnpm test",
        "Onde testar se tocar num botão realmente mudou a tela?",
        "Num teste de interface ou numa verificação com o app rodando. O teste da regra cobre o resultado da função."
      ],
      [
        "Teste em aparelho, emulador e navegador",
        "O navegador ajuda a conferir layout e fluxo. Teste recursos nativos no aparelho ou emulador da plataforma correspondente. Inclua casos com texto grande, teclado e retomada do aplicativo.",
        [
          "Crie um cartão, revele a resposta e marque revisado.",
          "Feche e abra novamente para conferir a persistência.",
          "Repita o roteiro em Android e iOS quando tiver acesso."
        ],
        "Roteiro de teste",
        "Cartão inicial abre\nResposta pode ser revelada e ocultada\nCadastro aceita valores válidos\nDados reaparecem após reabrir",
        "Que caso você acrescentaria para testar um campo longo?",
        "Preencha uma pergunta de 120 caracteres e confira se a tela continua legível e rolável."
      ],
      [
        "Build, distribuição e lojas",
        "Uma execução de desenvolvimento ajuda a praticar. Para distribuir o app, prepare builds por plataforma, configure identificadores, verifique assinatura e siga o processo da loja escolhida. Os serviços do Expo podem gerar builds.",
        [
          "Identifique android.package e ios.bundleIdentifier em app.json.",
          "Leia a documentação de builds antes de escolher um canal de distribuição.",
          "Prepare um README, uma captura de tela e uma lista do que conseguiu testar."
        ],
        "Configuração · trecho",
        "{\n  \"android\": { \"package\": \"com.mobilelab.cartaosdeestudo\" },\n  \"ios\": { \"bundleIdentifier\": \"com.mobilelab.cartaosdeestudo\" }\n}",
        "O que o identificador representa?",
        "Ele identifica o aplicativo na plataforma e precisa ser definido para a distribuição."
      ]
    ]
  ],
  [
    "Projeto final de Android e iOS",
    "Projeto",
    "Monte, verifique e apresente o app de revisão.",
    [
      [
        "Modele os cartões em TypeScript",
        "Cada cartão tem ID, pergunta e resposta. A coleção guarda também os IDs revisados. Mantendo as regras em cartoes.ts, a interface fica mais simples.",
        [
          "Abra os três cartões iniciais no código.",
          "Identifique os tipos Cartao e Colecao.",
          "Adicione outro cartão inicial de um curso que você já fez."
        ],
        "TypeScript",
        "type Cartao = { id: number; pergunta: string; resposta: string };\ntype Colecao = { cartoes: Cartao[]; revisados: number[] };",
        "Por que revisados guarda IDs em vez de títulos?",
        "IDs identificam cartões sem depender do texto da pergunta."
      ],
      [
        "Rode o app completo",
        "O projeto combina componentes React Native, estado e armazenamento local. O mesmo conjunto de arquivos pode ser executado em Android e iOS por meio do Expo.",
        [
          "Baixe e extraia o projeto. Instale as dependências com npm install.",
          "Execute npm start e abra no ambiente compatível. Use npm run web se quiser praticar no navegador.",
          "Crie um cartão sobre JavaScript e verifique se ele reaparece após fechar e abrir."
        ],
        "Terminal",
        "npm install\nnpm start\n# Alternativa de prática:\nnpm run web",
        "Ao trocar de cartão, o que precisa ser atualizado na interface?",
        "A pergunta atual muda e a resposta volta a ficar oculta. O total revisado continua salvo."
      ],
      [
        "Documente e apresente a entrega",
        "Um portfólio mobile mostra a proposta, o fluxo principal e como testar. Inclua quais plataformas você verificou e quais melhorias quer fazer a seguir.",
        [
          "Execute os testes e faça uma revisão manual.",
          "Inclua no README os passos para iniciar e uma captura ou descrição das telas.",
          "Registre a versão usando Git e compartilhe o código com quem pode acessá-lo."
        ],
        "Checklist do projeto",
        "Criar cartão\nRevelar resposta\nMarcar como revisado\nGuardar os dados ao fechar\nExplicar o que foi verificado em cada plataforma",
        "Qual melhoria pode ser a próxima etapa do app?",
        "Por exemplo, filtrar só os cartões pendentes. Defina a regra, teste uma coleção vazia de pendências e então crie a tela."
      ]
    ]
  ]
];
