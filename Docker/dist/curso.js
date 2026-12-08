const course = [
  ["Primeiros contêineres", "Iniciante", "Prepare o ambiente e acompanhe o ciclo de execução.", "▷", [
    ["Docker Engine e Compose",
      "O cliente docker envia comandos para o Docker Engine. Docker Compose lê uma configuração e coordena vários serviços. No Docker Desktop, aguarde o motor iniciar para executar os exemplos.",
      ["Instale o Docker pelo guia oficial, escolhendo as instruções do seu sistema. No Docker Desktop, use contêineres Linux.", "Em um terminal, verifique as versões do Docker e do Compose.", "Execute hello-world e observe quando a imagem é baixada e quando o contêiner termina."],
      "primeiro-container.txt", "docker version\ndocker compose version\ndocker run --rm hello-world",
      "Identifique as seções Client e Server no primeiro comando.", "Se a seção Server retornar erro, confira se o Docker Engine ou o Docker Desktop está ativo.", "A imagem hello-world imprime uma mensagem de confirmação e o contêiner termina."],
    ["Imagens, tags e contêineres",
      "Uma imagem contém os arquivos usados para criar um contêiner. Uma tag identifica uma versão ou variante. Você pode executar vários contêineres a partir de uma imagem.",
      ["Baixe a imagem alpine:3.", "Execute duas vezes o mesmo comando. A opção --rm remove cada contêiner quando ele termina.", "Liste as imagens e confirme que alpine continua disponível."],
      "imagens.txt", "docker pull alpine:3\ndocker run --rm alpine:3 cat /etc/os-release\ndocker image ls alpine",
      "Repita a execução usando uname -m dentro do contêiner.", "Passe uname -m depois do nome da imagem para trocar o comando executado.", "O contêiner apresenta informações do Alpine e a imagem permanece no disco."],
    ["Ciclo de vida e logs",
      "docker run cria e inicia. docker stop para. docker start inicia um contêiner já criado. docker ps -a inclui contêineres que estão parados.",
      ["Execute os comandos em ordem. A porta de teste é 8081.", "Abra http://127.0.0.1:8081 antes de consultar os logs e confira a requisição.", "Depois de parar, compare docker ps e docker ps -a. Reinicie o mesmo contêiner e remova apenas o contêiner desta aula ao final."],
      "ciclo-de-vida.txt", "docker run -d --name docker-aula-web -p 127.0.0.1:8081:80 nginx:stable-alpine\ndocker ps\ndocker logs docker-aula-web\ndocker stop docker-aula-web\ndocker ps -a\ndocker start docker-aula-web\ndocker stop docker-aula-web\ndocker rm docker-aula-web",
      "Descubra o que acontece ao abrir o endereço com o contêiner parado.", "Compare o navegador e a coluna STATUS em docker ps -a.", "A página Nginx responde enquanto o contêiner roda. Parado, ele aparece em docker ps -a."]
  ]],
  ["Dockerfile e build", "Iniciante", "Construa uma imagem própria e entenda contexto, cache e tags.", "▤", [
    ["Crie uma imagem para um site",
      "FROM escolhe a imagem de base. COPY coloca arquivos do projeto na imagem. O ponto em docker build indica que a pasta atual é o contexto de construção.",
      ["Crie uma pasta de prática com um index.html simples, contendo <h1>Meu primeiro site Docker</h1>.", "Na mesma pasta, salve o exemplo como Dockerfile, sem extensão. Execute docker build -t aula-site:1 .", "Execute docker run --rm -p 127.0.0.1:8081:80 aula-site:1 e abra http://127.0.0.1:8081. Use Ctrl+C ao terminar."],
      "Dockerfile", `FROM nginx:stable-alpine
COPY index.html /usr/share/nginx/html/index.html`,
      "Altere o título e reconstrua a imagem.", "Reexecute docker build antes de criar um novo contêiner com a imagem atualizada.", "O navegador apresenta o título do arquivo index.html copiado."],
    ["Contexto e cache de build",
      "O arquivo .dockerignore exclui caminhos do contexto. O cache pode reutilizar etapas de um build quando suas entradas permanecem iguais.",
      ["Na pasta da aula anterior, crie .dockerignore com o exemplo abaixo. Crie uma pasta rascunhos para guardar arquivos fora do build.", "Execute docker build --progress=plain -t aula-site:1 . duas vezes sem modificar index.html.", "Mude o texto de index.html, rode novamente e observe a etapa COPY."],
      ".dockerignore", "rascunhos/\n*.log\n.git",
      "Adicione um arquivo em rascunhos e observe o próximo build.", "Um arquivo excluído do contexto não é entrada de COPY.", "Sem alterações, a saída pode mostrar CACHED. O conteúdo do site muda quando index.html muda e a imagem é reconstruída."],
    ["Compare versões com tags",
      "Tags dão nomes às imagens. Uma tag pode apontar para um novo build, enquanto uma tag antiga permite comparar resultados.",
      ["Faça um build do HTML atual com a tag aula-site:1.", "Mude o título de index.html. Construa outra imagem com a tag aula-site:2.", "Execute cada versão em contêineres separados. Pare o primeiro contêiner antes de reutilizar a porta 8081."],
      "tags.txt", "docker build -t aula-site:1 .\ndocker build -t aula-site:2 .\ndocker image ls aula-site\ndocker run --rm -p 127.0.0.1:8081:80 aula-site:2",
      "Verifique se a tag 1 ainda apresenta o título anterior.", "Troque aula-site:2 por aula-site:1 no comando docker run.", "As duas tags aparecem na lista e cada imagem serve o HTML de seu build."]
  ]],
  ["Portas, configuração e dados", "Intermediário", "Publique um serviço local e mantenha arquivos além da vida do contêiner.", "◇", [
    ["Mapeamento de portas",
      "A publicação 127.0.0.1:8081:80 permite que o computador acesse a porta interna 80 pela porta local 8081. A porta interna continua sendo 80.",
      ["Execute o contêiner com o comando de exemplo e abra http://127.0.0.1:8081.", "Em outro terminal, rode docker ps e leia a coluna PORTS.", "Use Ctrl+C no primeiro terminal. Repita trocando 8081 por 8083."],
      "portas.txt", "docker run --rm --name docker-aula-porta -p 127.0.0.1:8081:80 nginx:stable-alpine",
      "Explique qual endereço muda no navegador quando você troca 8081 por 8083.", "A porta à direita do último separador continua 80.", "A página responde na porta configurada do seu computador."],
    ["Variáveis de ambiente e docker exec",
      "A opção -e fornece configuração ao processo dentro do contêiner. docker exec executa outro comando em um contêiner que já está rodando.",
      ["Inicie o contêiner temporário do exemplo; ele fica ativo por até 300 segundos.", "Use docker exec para conferir a variável. Se o contêiner já tiver terminado, inicie-o outra vez.", "Use docker stop para terminar o teste. Com --rm, o contêiner é removido quando termina."],
      "ambiente.txt", "docker run -d --rm --name docker-aula-env -e MODO=pratica alpine:3 sleep 300\ndocker exec docker-aula-env printenv MODO\ndocker stop docker-aula-env",
      "Recrie o contêiner com MODO=teste.", "Troque a opção -e e consulte novamente com printenv.", "printenv MODO mostra pratica na primeira execução e teste na segunda."],
    ["Volume nomeado",
      "Um volume nomeado guarda dados separadamente do contêiner. Montar o mesmo volume em outra execução permite recuperar o arquivo gravado.",
      ["Crie o volume docker-aula-notas e grave uma nota nele com o primeiro contêiner.", "Execute um segundo contêiner com o mesmo volume.", "Compare a nota que você gravou com a saída de cat."],
      "volumes.txt", "docker volume create docker-aula-notas\ndocker run --rm -v docker-aula-notas:/dados alpine:3 sh -c 'echo persistiu > /dados/nota.txt'\ndocker run --rm -v docker-aula-notas:/dados alpine:3 cat /dados/nota.txt",
      "Altere o conteúdo no primeiro comando de gravação e leia de novo.", "O arquivo está em /dados dentro dos dois contêineres e o nome do volume é o mesmo.", "O segundo contêiner imprime persistiu mesmo depois da remoção do primeiro."]
  ]],
  ["Compose e redes", "Intermediário", "Organize arquivos montados, serviços e comunicação interna.", "▦", [
    ["Bind mount para editar arquivos",
      "Um bind mount compartilha um caminho do computador com um contêiner. A opção readonly impede gravações feitas pelo contêiner na pasta montada.",
      ["Volte à pasta que contém seu index.html de prática. Use PowerShell ou Bash no Linux/macOS.", "Execute o comando de exemplo. Abra http://127.0.0.1:8081.", "Edite index.html no computador e recarregue a página. Use Ctrl+C para encerrar."],
      "bind-mount.txt", 'docker run --rm -p 127.0.0.1:8081:80 --mount "type=bind,source=$PWD,target=/usr/share/nginx/html,readonly" nginx:stable-alpine',
      "Explique por que essa configuração serve o HTML editado sem rodar docker build.", "O caminho publicado no contêiner aponta para a pasta atual do computador.", "A página muda depois de editar o arquivo e recarregar o navegador."],
    ["Primeiro compose.yaml",
      "services descreve os componentes da aplicação. docker compose config mostra a configuração carregada. docker compose up cria e inicia os serviços.",
      ["Crie outra pasta de prática e salve nela o exemplo como compose.yaml.", "Nessa pasta, rode docker compose config, depois docker compose up -d e docker compose ps.", "Abra http://127.0.0.1:8081. Encerre o laboratório com docker compose down."],
      "compose.yaml", `services:
  web:
    image: nginx:stable-alpine
    ports:
      - "127.0.0.1:8081:80"`,
      "Mude a porta local para 8083 e volte a subir o serviço.", "Altere apenas a porta entre o IP local e a porta interna 80.", "O serviço web aparece em docker compose ps e o site responde na porta configurada."],
    ["Comunicação entre serviços",
      "Por padrão, os serviços do Compose compartilham uma rede. Nomes como api e web funcionam como endereços dentro dela. No projeto, só o Nginx publica uma porta no computador.",
      ["Baixe e extraia o projeto de prática. Abra a pasta do compose.yaml do Diário de estudos.", "Execute docker compose up --build -d. Abra http://127.0.0.1:8082/api/saude.", "Use o comando abaixo para verificar a resolução do nome web a partir do serviço api."],
      "rede.txt", 'docker compose exec api python -c "import socket; print(socket.gethostbyname(\'web\'))"',
      "Encontre no arquivo web/nginx.conf o endereço interno usado para chegar à API.", "Procure proxy_pass. A porta nesse endereço é a que a API escuta dentro da rede.", "O comando imprime um IP da rede do projeto e /api/saude devolve um JSON com ok verdadeiro."]
  ]],
  ["Inspeção e construção", "Avançado", "Confira prontidão, permissões e a separação de etapas de build.", "⚡", [
    ["Healthcheck e ordem de inicialização",
      "Um contêiner pode estar rodando enquanto o serviço ainda se prepara. Um healthcheck testa a prontidão pela rota de saúde. service_healthy faz o Compose aguardar esse teste antes de iniciar o serviço dependente.",
      ["Na pasta do Diário de estudos, confira a seção healthcheck de api e a seção depends_on de web.", "Suba o projeto se ele estiver parado. Consulte docker compose ps até a API aparecer como saudável.", "Acompanhe os logs da API e localize as consultas periódicas à rota /saude."],
      "saude.txt", "docker compose up -d\ndocker compose ps\ndocker compose logs api",
      "Identifique intervalo, limite de tempo e quantidade de tentativas na configuração.", "Leia interval, timeout e retries no compose.yaml.", "A API aparece como healthy e o Nginx inicia depois que o teste passa."],
    ["Usuário do contêiner e configuração",
      "USER no Dockerfile define a identidade que executa o processo da imagem. A API usa um usuário numérico e grava SQLite em um diretório preparado durante o build.",
      ["Abra api/Dockerfile do projeto de prática e encontre as instruções USER e ENV.", "Com o projeto rodando, execute os dois comandos.", "Localize no compose.yaml o volume que protege os dados de uma recriação do contêiner."],
      "usuario.txt", "docker compose exec api id\ndocker compose exec api printenv DB_PATH",
      "Confirme que o caminho do banco começa no ponto de montagem do volume.", "Compare o valor de DB_PATH com estudos:/dados.", "id mostra UID 10001 e DB_PATH aponta para /dados/estudos.sqlite3."],
    ["Imagem em múltiplos estágios",
      "Cada FROM inicia um estágio. COPY --from copia apenas as saídas escolhidas de um estágio anterior. Neste exemplo, o Alpine gera um HTML e o Nginx o serve.",
      ["Crie uma pasta separada e salve o exemplo como Dockerfile.", "Execute docker build -t aula-etapas:1 .", "Rode docker run --rm -p 127.0.0.1:8081:80 aula-etapas:1, abra a página e use Ctrl+C ao terminar."],
      "Dockerfile", `FROM alpine:3 AS preparo
RUN mkdir -p /saida && echo '<h1>Imagem em etapas</h1>' > /saida/index.html

FROM nginx:stable-alpine
COPY --from=preparo /saida/index.html /usr/share/nginx/html/index.html`,
      "Troque o título gerado no primeiro estágio e refaça o build.", "O caminho de origem de COPY --from precisa corresponder ao arquivo criado em /saida.", "O navegador mostra Imagem em etapas."]
  ]],
  ["Projeto final", "Avançado", "Suba o diário de estudos, investigue os serviços e valide a persistência.", "✓", [
    ["Rode o Diário de estudos",
      "O arquivo Compose reúne a interface Nginx, a API Python e um volume SQLite. O navegador envia pedidos ao Nginx, que repassa os caminhos /api/ para a API na rede do projeto.",
      ["Extraia projeto-docker.zip e entre na pasta onde está compose.yaml. Se já usou esse projeto nas aulas anteriores, aproveite o mesmo ambiente.", "Execute os comandos do exemplo e abra http://127.0.0.1:8082.", "Em um diário vazio, registre Docker com 25 minutos e Compose com 35."],
      "subir-projeto.txt", "docker compose config\ndocker compose up --build -d\ndocker compose ps",
      "Veja as sessões no navegador e compare com http://127.0.0.1:8082/api/sessoes.", "A página consulta o mesmo caminho JSON para mostrar as sessões e o total.", "O projeto mostra duas sessões e 60 minutos se o volume estava vazio."],
    ["Investigue as respostas e os logs",
      "Os logs ajudam a localizar a etapa da comunicação em que ocorreu um erro. O Nginx registra a requisição recebida e a API registra a rota processada.",
      ["Abra /api/saude pela porta 8082 e consulte os logs dos dois serviços.", "Abra /api/inexistente e veja a resposta 404. Compare os registros da tentativa com os registros da rota válida.", "Tente registrar zero minutos pelo formulário e observe a validação do campo."],
      "diagnostico.txt", "docker compose ps\ndocker compose logs --tail 20 web api",
      "Localize a requisição 404 nas duas saídas.", "O Nginx recebe /api/inexistente e a API recebe /inexistente depois do encaminhamento.", "A rota de saúde responde 200, o caminho inexistente responde 404 e zero não passa pela validação do formulário."],
    ["Recrie o ambiente e confira os dados",
      "O SQLite fica no volume nomeado. docker compose down remove os contêineres e a rede. Na próxima inicialização, o volume é montado na nova API.",
      ["Anote o total atual no Diário de estudos.", "Execute os comandos em ordem e aguarde os serviços ficarem prontos.", "Reabra o diário e compare o total e a lista com o estado anterior."],
      "persistencia.txt", "docker compose down\ndocker compose up -d\ndocker compose ps\ndocker volume ls --filter name=diario-estudos",
      "Registre mais 15 minutos após a recriação e repita a conferência.", "O mesmo projeto usa o mesmo volume e os 15 minutos devem aparecer junto com as sessões anteriores.", "O total permanece em 60 após recriar. Depois de adicionar 15 minutos, passa para 75."]
  ]]
];
