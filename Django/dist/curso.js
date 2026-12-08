const course = [
  [
    "Fundamentos do Django",
    "Iniciante",
    "Do ambiente virtual à primeira página.",
    "⌘",
    [
      [
        "Python, terminal e ambiente virtual",
        "O terminal executa comandos na pasta atual. O ambiente virtual isola as dependências do seu projeto. Em Python, uma função agrupa instruções, return devolve um valor e a indentação delimita o bloco.",
        [
          "Instale Python 3.12 ou 3.13 e crie uma pasta para o blog.",
          "Execute a primeira linha dentro da pasta. Ative o ambiente com o comando do seu sistema nas linhas comentadas.",
          "Execute as duas últimas linhas. A última deve imprimir uma versão da série 5.2."
        ],
        "Terminal",
        "python -m venv .venv\n# PowerShell: .\\.venv\\Scripts\\Activate.ps1\n# macOS e Linux: source .venv/bin/activate\npython -m pip install \"Django>=5.2,<5.3\"\npython -m django --version",
        "Crie um arquivo ola.py com uma função saudacao(nome) que devolve uma mensagem. Imprima a saudação e execute python ola.py.",
        "Dentro da função, use return f'Olá, {nome}!'. Fora dela, chame print(saudacao('Django')). Se o PowerShell bloquear a ativação, você pode usar .\\.venv\\Scripts\\python.exe diretamente."
      ],
      [
        "Projeto e aplicativos",
        "O projeto contém as configurações gerais. Um aplicativo concentra uma funcionalidade. Nosso projeto se chama config e o aplicativo que guarda o blog se chama blog.",
        [
          "Na pasta do curso, gere o projeto e o aplicativo com os dois primeiros comandos.",
          "Adicione 'blog' à lista INSTALLED_APPS de config/settings.py.",
          "Aplique as migrações iniciais e abra o endereço exibido no terminal. Pare o servidor com Ctrl+C quando precisar usar a mesma janela."
        ],
        "Terminal",
        "python -m django startproject config .\npython manage.py startapp blog\npython manage.py migrate\npython manage.py runserver",
        "Encontre os arquivos que guardam configurações, rotas e modelos.",
        "Procure config/settings.py, config/urls.py e blog/models.py. O manage.py usa as configurações do projeto ao executar tarefas."
      ],
      [
        "URLs e views",
        "O navegador faz uma requisição HTTP. O Django compara o caminho com urlpatterns e chama a view correspondente. A view recebe request e devolve uma resposta HTTP.",
        [
          "Em blog/views.py, crie a função home.",
          "Em config/urls.py, importe home e acrescente path('', home, name='home') à lista urlpatterns. Preserve a rota admin/ gerada pelo Django.",
          "Com runserver ativo, visite http://127.0.0.1:8000/."
        ],
        "blog/views.py",
        "from django.http import HttpResponse\n\ndef home(request):\n    return HttpResponse(\"Bem-vindo ao blog!\")",
        "Crie uma rota /sobre/ que devolva uma frase sobre o blog.",
        "Adicione uma segunda função e associe path('sobre/', sobre, name='sobre') em config/urls.py, importando sobre."
      ]
    ]
  ],
  [
    "Templates e banco de dados",
    "Iniciante",
    "Transforme uma página em um blog com dados reais.",
    "▤",
    [
      [
        "Templates e contexto",
        "Templates misturam HTML com campos preenchidos pelo Django. A função render combina a requisição, o caminho do arquivo e um dicionário de contexto.",
        [
          "Crie blog/templates/blog/home.html e escreva <h1>{{ titulo }}</h1> nesse arquivo.",
          "Substitua a função home pelo exemplo.",
          "Recarregue a página e confira se o título aparece."
        ],
        "blog/views.py",
        "from django.shortcuts import render\n\ndef home(request):\n    return render(request, \"blog/home.html\", {\"titulo\": \"Meu blog\"})",
        "Passe uma lista de assuntos para o template e mostre cada assunto em um item de lista.",
        "Passe 'assuntos': ['Python', 'Django'] e use {% for assunto in assuntos %}<li>{{ assunto }}</li>{% endfor %}."
      ],
      [
        "Modelos e migrações",
        "Um modelo descreve os dados persistidos. makemigrations cria arquivos que registram mudanças na estrutura. migrate aplica as mudanças ao banco. Neste curso, comece com o SQLite padrão.",
        [
          "Crie Post no arquivo indicado.",
          "Execute python manage.py makemigrations blog e depois python manage.py migrate.",
          "Leia o arquivo gerado em blog/migrations/ e identifique os campos de Post."
        ],
        "blog/models.py",
        "from django.conf import settings\nfrom django.db import models\n\nclass Post(models.Model):\n    titulo = models.CharField(max_length=150)\n    texto = models.TextField()\n    publicado = models.BooleanField(default=False)\n    criado_em = models.DateTimeField(auto_now_add=True)\n    autor = models.ForeignKey(\n        settings.AUTH_USER_MODEL, on_delete=models.CASCADE\n    )\n\n    def __str__(self):\n        return self.titulo",
        "Explique o que acontece com as publicações se a conta do autor for removida.",
        "CASCADE faz o Django remover os posts do autor ao excluir a conta. Se quiser preservar posts, considere SET_NULL com null=True e registre a alteração em uma migração."
      ],
      [
        "ORM e painel administrativo",
        "O ORM traduz operações feitas com objetos Python em consultas ao banco. O admin é uma interface de gestão para usuários autorizados.",
        [
          "Registre Post usando o trecho abaixo.",
          "Execute python manage.py createsuperuser e entre em /admin/. Crie um artigo publicado e um rascunho, ambos vinculados a um autor.",
          "No shell (python manage.py shell), importe Post e execute Post.objects.filter(publicado=True).order_by('-criado_em')."
        ],
        "blog/admin.py",
        "from django.contrib import admin\nfrom .models import Post\n\n@admin.register(Post)\nclass PostAdmin(admin.ModelAdmin):\n    list_display = (\"titulo\", \"autor\", \"publicado\")\n    list_filter = (\"publicado\",)\n    search_fields = (\"titulo\",)",
        "Filtre no shell somente os rascunhos e confirme se o resultado contém o artigo esperado.",
        "Troque o filtro por Post.objects.filter(publicado=False). Use .count() para obter a quantidade."
      ]
    ]
  ],
  [
    "Views, formulários e CRUD",
    "Intermediário",
    "Liste, crie, edite e exclua artigos.",
    "◇",
    [
      [
        "Listagem e página de detalhe",
        "A listagem consulta artigos visíveis e envia o resultado ao template. O detalhe busca um artigo pelo identificador e retorna HTTP 404 quando ele não existe ou está fora da consulta.",
        [
          "Substitua home e acrescente detalhe em blog/views.py.",
          "Importe detalhe e adicione path('posts/<int:pk>/', detalhe, name='detalhe') em config/urls.py.",
          "Em home.html faça um loop por posts e crie links com {% url 'detalhe' post.pk %}. Crie detalhe.html na mesma pasta com {{ post.titulo }} e {{ post.texto|linebreaksbr }}."
        ],
        "blog/views.py",
        "from django.shortcuts import get_object_or_404, render\nfrom .models import Post\n\ndef home(request):\n    posts = Post.objects.filter(publicado=True).order_by(\"-criado_em\")\n    return render(request, \"blog/home.html\", {\"posts\": posts})\n\ndef detalhe(request, pk):\n    post = get_object_or_404(Post, pk=pk, publicado=True)\n    return render(request, \"blog/detalhe.html\", {\"post\": post})",
        "Adicione uma mensagem quando o blog não tiver artigos publicados.",
        "Dentro do loop do template use {% empty %}<p>Ainda não há artigos publicados.</p>, antes de {% endfor %}."
      ],
      [
        "Criação com ModelForm",
        "ModelForm valida campos e prepara o objeto que será salvo. A view renderiza o formulário em GET e valida os dados em POST. Depois de salvar, redireciona para evitar repetição do envio ao atualizar a página.",
        [
          "Crie blog/forms.py com PostForm, mostrado no primeiro bloco do exemplo.",
          "Acrescente criar a blog/views.py usando os imports do segundo bloco e registre path('posts/novo/', criar, name='criar').",
          "Crie blog/templates/blog/form.html com <form method=\"post\">{% csrf_token %}{{ form.as_p }}<button>Salvar</button></form>. A próxima etapa configura o login."
        ],
        "blog/forms.py e blog/views.py",
        "# blog/forms.py\nfrom django.forms import ModelForm\nfrom .models import Post\n\nclass PostForm(ModelForm):\n    class Meta:\n        model = Post\n        fields = (\"titulo\", \"texto\")\n\n# Adicione a blog/views.py\nfrom django.contrib.auth.decorators import login_required\nfrom django.shortcuts import redirect\nfrom .forms import PostForm\n\n@login_required\ndef criar(request):\n    form = PostForm(request.POST if request.method == \"POST\" else None)\n    if request.method == \"POST\" and form.is_valid():\n        post = form.save(commit=False)\n        post.autor = request.user\n        post.save()\n        return redirect(\"home\")\n    return render(request, \"blog/form.html\", {\"form\": form})",
        "Por que o campo autor fica fora do formulário? Confira no admin se um novo post é salvo como rascunho depois de configurar o login.",
        "A view define o autor pela sessão e o modelo define publicado=False. O formulário só expõe titulo e texto."
      ],
      [
        "Edição e exclusão",
        "Passe instance para atualizar um objeto existente com ModelForm. Restrinja a busca ao usuário autenticado. Use GET para mostrar a confirmação de exclusão e POST para efetivar a ação.",
        [
          "Acrescente editar e excluir ao arquivo de views. Registre /posts/<int:pk>/editar/ e /posts/<int:pk>/excluir/ com nomes editar e excluir.",
          "Reutilize form.html e crie confirmar.html com um formulário POST, {% csrf_token %} e um botão de confirmação.",
          "Após configurar o login, teste com dois autores. Cada um deve encontrar apenas seus próprios artigos nessas rotas."
        ],
        "blog/views.py",
        "@login_required\ndef editar(request, pk):\n    post = get_object_or_404(Post, pk=pk, autor=request.user)\n    dados = request.POST if request.method == \"POST\" else None\n    form = PostForm(dados, instance=post)\n    if request.method == \"POST\" and form.is_valid():\n        form.save()\n        return redirect(\"home\")\n    return render(request, \"blog/form.html\", {\"form\": form})\n\n@login_required\ndef excluir(request, pk):\n    post = get_object_or_404(Post, pk=pk, autor=request.user)\n    if request.method == \"POST\":\n        post.delete()\n        return redirect(\"home\")\n    return render(request, \"blog/confirmar.html\", {\"post\": post})",
        "Adicione um link para editar um artigo na página de detalhe pública, visível para o autor.",
        "Envolva o link {% url 'editar' post.pk %} em {% if request.user == post.autor %} ... {% endif %}. O filtro da view continua protegendo a edição."
      ]
    ]
  ],
  [
    "Autenticação, permissões e testes",
    "Intermediário",
    "Controle o acesso e verifique o comportamento do blog.",
    "◎",
    [
      [
        "Login, logout e sessões",
        "Após o login, o Django usa uma sessão para reconhecer o visitante em requisições seguintes. login_required redireciona visitantes sem sessão para a página de login.",
        [
          "Adicione o trecho de rotas ao config/urls.py e configure LOGIN_REDIRECT_URL = 'home' e LOGOUT_REDIRECT_URL = 'home' em settings.py.",
          "Crie blog/templates/registration/login.html com o HTML abaixo, depois das linhas de Python.",
          "Acesse /accounts/login/ e use um usuário criado no admin. Para sair, use um formulário POST apontando para {% url 'logout' %}, com {% csrf_token %}."
        ],
        "config/urls.py e registration/login.html",
        "# Importe include junto de path\nfrom django.urls import include, path\n\n# Acrescente à lista urlpatterns\npath(\"accounts/\", include(\"django.contrib.auth.urls\")),\n\n<!-- blog/templates/registration/login.html -->\n<h1>Entrar</h1>\n<form method=\"post\">\n  {% csrf_token %}\n  {{ form.as_p }}\n  <input type=\"hidden\" name=\"next\" value=\"{{ next }}\">\n  <button>Entrar</button>\n</form>",
        "Saia da conta e abra /posts/novo/. Entre pelo formulário e confira para onde o Django envia você.",
        "A página de login recebe ?next=/posts/novo/. O campo oculto preserva esse destino durante o envio do formulário."
      ],
      [
        "Publicação e permissão por autor",
        "Controle duas condições separadamente. A sessão diz quem é o visitante. A consulta com autor=request.user garante que o objeto pertence a ele. A página Meus artigos dá acesso aos próprios rascunhos.",
        [
          "Adicione meus_posts e registre path('meus-posts/', meus_posts, name='meus_posts').",
          "Crie blog/templates/blog/meus_posts.html com um loop por posts e links para editar e excluir cada item.",
          "Para permitir que o autor publique, acrescente 'publicado' aos campos de PostForm e confirme que o filtro por autor continua na view de edição."
        ],
        "blog/views.py",
        "@login_required\ndef meus_posts(request):\n    posts = Post.objects.filter(autor=request.user).order_by(\"-criado_em\")\n    return render(request, \"blog/meus_posts.html\", {\"posts\": posts})",
        "Crie um rascunho com um usuário comum. Veja se ele aparece em Meus artigos e se aparece na página inicial após ser publicado.",
        "Use primeiro o filtro por autor em Meus artigos. Na home, o filtro publicado=True só inclui o artigo depois da edição."
      ],
      [
        "Testes automatizados",
        "TestCase prepara um banco separado para os testes. O cliente de teste simula requisições e permite verificar status, conteúdo e redirecionamentos.",
        [
          "Insira o exemplo em blog/tests.py.",
          "Execute python manage.py test blog.",
          "Acrescente um teste de visibilidade para a home e confirme que os testes continuam passando."
        ],
        "blog/tests.py",
        "from django.contrib.auth import get_user_model\nfrom django.test import TestCase\nfrom django.urls import reverse\nfrom .models import Post\n\nclass PostTests(TestCase):\n    def setUp(self):\n        User = get_user_model()\n        self.autor = User.objects.create_user(username=\"ana\")\n        self.outro = User.objects.create_user(username=\"bia\")\n        self.post = Post.objects.create(\n            titulo=\"Rascunho de teste\", texto=\"Texto\", autor=self.autor\n        )\n\n    def test_rascunho_nao_tem_detalhe_publico(self):\n        resposta = self.client.get(reverse(\"detalhe\", args=[self.post.pk]))\n        self.assertEqual(resposta.status_code, 404)\n\n    def test_outro_usuario_nao_edita_artigo(self):\n        self.client.force_login(self.outro)\n        resposta = self.client.post(\n            reverse(\"editar\", args=[self.post.pk]),\n            {\"titulo\": \"Novo título\", \"texto\": \"Outro texto\"},\n        )\n        self.assertEqual(resposta.status_code, 404)\n        self.post.refresh_from_db()\n        self.assertEqual(self.post.titulo, \"Rascunho de teste\")",
        "Teste que a home exibe um artigo publicado e esconde um rascunho.",
        "Crie outro Post com publicado=True. Faça self.client.get(reverse('home')) e use assertContains para o publicado e assertNotContains para o rascunho."
      ]
    ]
  ],
  [
    "APIs e desempenho",
    "Avançado",
    "Sirva dados em JSON e melhore consultas.",
    "⇄",
    [
      [
        "API de leitura em JSON",
        "Uma API fornece dados estruturados para outros programas. Um contrato claro define quais campos entram na resposta e quais registros são públicos.",
        [
          "Adicione api_posts ao arquivo de views e registre /api/posts/ com o nome api_posts.",
          "Abra a rota e confira a estrutura {\"resultados\": [...]} no navegador.",
          "Garanta que o campo autor permaneça fora do JSON e que a consulta continue limitada a artigos publicados."
        ],
        "blog/views.py",
        "from django.http import JsonResponse\nfrom django.views.decorators.http import require_GET\n\n@require_GET\ndef api_posts(request):\n    posts = (Post.objects.filter(publicado=True)\n             .order_by(\"-criado_em\", \"-pk\")\n             .values(\"id\", \"titulo\", \"criado_em\")[:20])\n    return JsonResponse({\"resultados\": list(posts)})",
        "Escreva um teste que compara os IDs públicos no JSON.",
        "Use resposta.json()['resultados'] e monte uma lista com cada item['id']. O ID do rascunho deve ficar fora dessa lista."
      ],
      [
        "Consultas eficientes e paginação",
        "Ao acessar a relação autor para cada post, pode surgir uma consulta extra por linha. select_related inclui o autor na mesma consulta. A paginação limita o volume entregue a cada resposta.",
        [
          "Adicione select_related e Paginator à view home.",
          "No template, mantenha o loop por posts e mostre links ?pagina=n usando posts.previous_page_number e posts.next_page_number apenas quando posts.has_previous ou posts.has_next forem verdadeiros.",
          "Mostre {{ post.autor.username }} e crie pelo menos 11 artigos publicados para testar a segunda página."
        ],
        "blog/views.py",
        "from django.core.paginator import Paginator\n\ndef home(request):\n    consulta = (Post.objects.filter(publicado=True)\n                .select_related(\"autor\")\n                .order_by(\"-criado_em\", \"-pk\"))\n    posts = Paginator(consulta, 10).get_page(request.GET.get(\"pagina\"))\n    return render(request, \"blog/home.html\", {\"posts\": posts})",
        "Confira que a segunda página mostra os artigos restantes e que a primeira continua mostrando dez.",
        "Acesse /?pagina=2. Paginator conta os resultados e aplica limite e deslocamento ao buscar a página."
      ],
      [
        "Transações e consistência",
        "Uma transação permite tratar várias gravações como uma unidade. Use atomic quando uma alteração exige que outra também seja persistida. Dispare efeitos externos apenas depois da confirmação da transação.",
        [
          "Crie o modelo EventoPublicacao em blog/models.py com post como ForeignKey para Post e criado_em como DateTimeField(auto_now_add=True). Gere e aplique a migração.",
          "Crie blog/services.py com a função abaixo. Se usar esse fluxo, chame a função a partir de uma ação de publicação e retire publicado do formulário comum para centralizar a regra.",
          "Teste que a primeira chamada cria um evento e uma nova chamada para o mesmo post publicado devolve False."
        ],
        "blog/services.py",
        "from django.db import transaction\nfrom .models import EventoPublicacao, Post\n\n@transaction.atomic\ndef publicar(post_id, autor):\n    alterados = Post.objects.filter(\n        pk=post_id, autor=autor, publicado=False\n    ).update(publicado=True)\n    if alterados == 0:\n        return False\n\n    EventoPublicacao.objects.create(post_id=post_id)\n    return True",
        "Teste o cenário em que a criação do evento falha. O artigo deve continuar como rascunho.",
        "Em um teste, use unittest.mock.patch para a criação do evento lançar RuntimeError. Capture a exceção fora de publicar e chame post.refresh_from_db() antes de verificar publicado."
      ]
    ]
  ],
  [
    "Produção e projeto final",
    "Avançado",
    "Configure o ambiente, verifique a aplicação e publique.",
    "▱",
    [
      [
        "Configuração por ambiente",
        "Em produção, o servidor usa configurações próprias. Separe a chave secreta e os domínios da aplicação do código e configure HTTPS no provedor.",
        [
          "Crie config/settings_producao.py com o exemplo e configure DJANGO_SETTINGS_MODULE=config.settings_producao no ambiente de produção.",
          "Cadastre DJANGO_SECRET_KEY, DJANGO_ALLOWED_HOSTS e DJANGO_TRUSTED_ORIGINS no provedor. Hosts levam o domínio, origens incluem https://.",
          "Configure o bloco DATABASES de produção de acordo com o banco persistente do provedor. Rode python manage.py check --deploy com as variáveis de produção."
        ],
        "config/settings_producao.py",
        "import os\nfrom .settings import *\n\nDEBUG = False\nSECRET_KEY = os.environ[\"DJANGO_SECRET_KEY\"]\nALLOWED_HOSTS = os.environ[\"DJANGO_ALLOWED_HOSTS\"].split(\",\")\nCSRF_TRUSTED_ORIGINS = os.environ[\"DJANGO_TRUSTED_ORIGINS\"].split(\",\")\nSESSION_COOKIE_SECURE = True\nCSRF_COOKIE_SECURE = True\nSTATIC_ROOT = BASE_DIR / \"staticfiles\"",
        "Compare os valores para um domínio de exemplo blog.exemplo.com.",
        "Use blog.exemplo.com em DJANGO_ALLOWED_HOSTS e https://blog.exemplo.com em DJANGO_TRUSTED_ORIGINS. Configure o redirecionamento HTTPS no provedor."
      ],
      [
        "Estáticos, migrações e operação",
        "O Django coleta CSS, JavaScript e imagens em STATIC_ROOT. O ambiente de publicação deve servir essa pasta em STATIC_URL. Um servidor WSGI é o ponto de entrada para este blog síncrono.",
        [
          "Em um servidor Linux compatível, adicione Gunicorn às dependências com python -m pip install gunicorn. Para PostgreSQL, inclua um driver Psycopg e configure DATABASES com as credenciais do provedor.",
          "Registre as dependências com python -m pip freeze > requirements.txt em um ambiente virtual dedicado ao projeto. Inclua os arquivos de migração no seu repositório.",
          "Configure os arquivos estáticos no provedor, execute os comandos de preparação uma vez por publicação e configure o comando WSGI para iniciar o serviço."
        ],
        "Terminal do ambiente de produção",
        "python manage.py migrate\npython manage.py collectstatic --noinput\npython manage.py check --deploy\ngunicorn config.wsgi:application --bind 0.0.0.0:$PORT",
        "Abra /admin/ no domínio de produção e confira se o CSS carrega e o login funciona.",
        "Se o CSS faltar, verifique se /static/ aponta para STATIC_ROOT. Se o teste de login falhar, confira HTTPS, domínio e origens confiáveis."
      ],
      [
        "Entrega do blog",
        "Use os critérios de entrega para conferir a aplicação do ponto de vista de quem visita, de quem escreve e de quem administra o site.",
        [
          "Rode os testes localmente. Faça uma cópia de segurança do banco antes de aplicar migrações em produção.",
          "No ambiente publicado, crie dois autores comuns e verifique criação, edição, exclusão, publicação e visualização com cada conta.",
          "Confira a home e a API sem sessão, valide a paginação e verifique que o admin está estilizado."
        ],
        "Terminal",
        "python manage.py test blog\npython manage.py showmigrations blog\n\n# Execute também no ambiente com configurações de produção:\npython manage.py check --deploy",
        "Documente como iniciar o blog, quais variáveis são necessárias e como confirmar que a publicação está funcionando.",
        "Registre a instalação de dependências, as migrações, o comando local, os nomes das variáveis e os passos de verificação. Mantenha os valores secretos fora do documento."
      ]
    ]
  ]
];
