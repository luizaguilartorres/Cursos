const pythonLessons = [
  [
    "Uma instância agrupa estado e ações.",
    "class Material:\n    concluido = False\n\n    def concluir(self):\n        self.concluido = True\n\nitem = Material()\nitem.concluir()\nprint(item.concluido)",
    "Crie reabrir.",
    "Atribua False a self.concluido."
  ],
  [
    "__init__ inicializa cada instância e self aponta para o objeto.",
    "class Livro:\n    def __init__(self, titulo, paginas):\n        self.titulo = titulo\n        self.paginas = paginas\n\nlivros = [Livro('Classes', 90), Livro('Mapas', 40)]\nfor livro in livros:\n    print(livro.titulo, livro.paginas)",
    "Inclua o autor.",
    "Adicione um parâmetro a __init__ e guarde self.autor."
  ],
  [
    "Uma propriedade oferece acesso de leitura ao estado interno.",
    "class Progresso:\n    def __init__(self):\n        self._valor = 0\n\n    @property\n    def valor(self):\n        return self._valor\n\n    def avancar(self, pontos):\n        if pontos < 0:\n            raise ValueError('Pontos negativos')\n        self._valor = min(100, self._valor + pontos)\n\np = Progresso()\np.avancar(25)\nprint(p.valor)",
    "Acrescente reiniciar.",
    "Defina self._valor = 0 no novo método."
  ],
  [
    "Listas mantêm ordem e append acrescenta ao fim.",
    "materiais = ['Classes', 'Mapas']\nmateriais.append('Árvores')\nprint(materiais[0], len(materiais))",
    "Mostre o último item.",
    "Use materiais[-1]."
  ],
  [
    "Compreensões filtram e transformam. sorted devolve outra lista.",
    "itens = [('Classes', 20), ('Mapas', 12), ('Árvores', 30)]\ncurtos = sorted((item for item in itens if item[1] <= 20), key=lambda item: item[1])\nprint([titulo for titulo, minutos in curtos])",
    "Selecione até 30 minutos.",
    "Mude o limite para 30."
  ],
  [
    "dict associa chaves a valores. get permite consultar chaves ausentes.",
    "por_id = {'l1': 'Classes', 'v1': 'Composição'}\nprint(por_id.get('v1'))\nprint('x9' in por_id, por_id.get('x9'))",
    "Cadastre uma chave existente novamente.",
    "Atribuir à mesma chave substitui o valor."
  ],
  [
    "Na composição, um objeto guarda outros e delega operações a eles.",
    "class Material:\n    def __init__(self, titulo):\n        self.titulo = titulo\n\n    def resumo(self):\n        return self.titulo\n\nclass Plano:\n    def __init__(self):\n        self.itens = []\n\n    def listar(self):\n        return [item.resumo() for item in self.itens]\n\nplano = Plano()\nplano.itens.append(Material('Coleções'))\nprint(plano.listar())",
    "Crie quantidade.",
    "Devolva len(self.itens)."
  ],
  [
    "Uma classe derivada pode reaproveitar operações da classe base com super().",
    "class Material:\n    def __init__(self, titulo):\n        self.titulo = titulo\n\n    def resumo(self):\n        return self.titulo\n\nclass Livro(Material):\n    def resumo(self):\n        return super().resumo() + ' · livro'\n\nprint(Livro('Guia').resumo())",
    "Crie Video.",
    "Herede de Material e adapte resumo."
  ],
  [
    "Tipos distintos podem oferecer o mesmo método.",
    "class Livro:\n    def resumo(self):\n        return 'Livro de classes'\n\nclass Video:\n    def resumo(self):\n        return 'Vídeo de composição'\n\nfor item in [Livro(), Video()]:\n    print(item.resumo())",
    "Adicione um exercício.",
    "Crie outro tipo com resumo."
  ],
  [
    "Cada nó guarda seus filhos. Uma folha tem lista vazia.",
    "class Categoria:\n    def __init__(self, nome):\n        self.nome = nome\n        self.filhos = []\n\nraiz = Categoria('Materiais')\nraiz.filhos.append(Categoria('Programação'))\nraiz.filhos[0].filhos.append(Categoria('Mapas'))\nprint(raiz.filhos[0].filhos[0].nome)",
    "Acrescente Classes ao mesmo nível de Mapas.",
    "Acrescente ao array de filhos de Programação."
  ],
  [
    "A busca em profundidade termina um ramo antes de ir para outro.",
    "def visitar(no):\n    print(no[0])\n    for filho in no[1]:\n        visitar(filho)\n\nvisitar(('Materiais', [('Programação', [('Mapas', [])]), ('Design', [])]))",
    "Mostre um nível de indentação por geração.",
    "Passe nivel + 1 a cada chamada recursiva."
  ],
  [
    "deque implementa uma fila eficiente para percorrer níveis.",
    "from collections import deque\n\nfila = deque([('Materiais', [('Programação', [('Mapas', [])]), ('Design', [])])])\nwhile fila:\n    nome, filhos = fila.popleft()\n    print(nome)\n    fila.extend(filhos)",
    "Explique por que Design aparece antes de Mapas.",
    "A fila visita todos os elementos do mesmo nível primeiro."
  ],
  [
    "Separe as regras da apresentação.",
    "class Catalogo:\n    def __init__(self):\n        self._itens = {}\n\n    def buscar(self, chave):\n        return self._itens.get(chave)\n\ndef formatar(item):\n    return 'Encontrado: ' + item if item else 'Material ausente'\n\nprint(formatar(Catalogo().buscar('x9')))",
    "Mude apenas a apresentação.",
    "Edite formatar sem alterar Catalogo."
  ],
  [
    "Copiar a lista e seus dicionários evita expor registros mutáveis simples.",
    "itens = [{'titulo': 'Classes'}]\ncopia = [item.copy() for item in itens]\ncopia[0]['titulo'] = 'Outro'\nprint(itens)",
    "Acrescente um item apenas na cópia.",
    "Use copia.append com outro dicionário."
  ],
  [
    "Teste a ausência, o cadastro e a rejeição de duplicados.",
    "def incluir(indice, chave, titulo):\n    if chave in indice:\n        return False\n    indice[chave] = titulo\n    return True\n\nindice = {}\nassert indice.get('l1') is None\nassert incluir(indice, 'l1', 'Classes')\nassert not incluir(indice, 'l1', 'Outro')\nassert indice['l1'] == 'Classes'\nprint('Testes passaram')",
    "Teste outro identificador.",
    "Cadastre uma segunda chave e verifique o título."
  ],
  [
    "Escolha listas para ordem, mapas para busca e árvores para hierarquia.",
    "categorias = {'raiz': ['programacao'], 'programacao': ['poo'], 'poo': []}\nrecursos = {'l1': {'titulo': 'Classes', 'categoria': 'poo'}}\nprint(categorias['programacao'], recursos['l1']['titulo'])",
    "Inclua Mapas na árvore.",
    "Acrescente uma filha a programacao e registre sua lista de filhas."
  ],
  [
    "Combine classes, listas, dicionários e uma árvore.",
    "from dataclasses import dataclass, field\n\n@dataclass(frozen=True)\nclass Livro:\n    id: str\n    titulo: str\n    paginas: int\n\n    def resumo(self):\n        return f\"{self.titulo} · {self.paginas} páginas\"\n\n@dataclass(frozen=True)\nclass Video:\n    id: str\n    titulo: str\n    minutos: int\n\n    def resumo(self):\n        return f\"{self.titulo} · {self.minutos} minutos\"\n\n@dataclass\nclass Categoria:\n    nome: str\n    filhas: list = field(default_factory=list)\n    itens: list = field(default_factory=list)\n\n    def arvore(self):\n        return {\"nome\": self.nome, \"recursos\": [item.resumo() for item in self.itens],\n                \"filhas\": [filha.arvore() for filha in self.filhas]}\n\nclass Catalogo:\n    def __init__(self):\n        self._categorias = {\"raiz\": Categoria(\"Materiais\")}\n        self._recursos = {}\n\n    def criar_categoria(self, chave, nome, pai=\"raiz\"):\n        if chave in self._categorias:\n            raise ValueError(\"Categoria duplicada\")\n        categoria = Categoria(nome)\n        self._categorias[pai].filhas.append(categoria)\n        self._categorias[chave] = categoria\n\n    def cadastrar(self, recurso, categoria):\n        if recurso.id in self._recursos:\n            raise ValueError(\"Recurso duplicado\")\n        self._categorias[categoria].itens.append(recurso)\n        self._recursos[recurso.id] = recurso\n\n    def buscar(self, chave):\n        item = self._recursos.get(chave)\n        return item.resumo() if item else None\n\n    def arvore(self):\n        return self._categorias[\"raiz\"].arvore()\n\ncatalogo = Catalogo()\ncatalogo.criar_categoria(\"prog\", \"Programação\")\ncatalogo.criar_categoria(\"poo\", \"Orientação a objetos\", \"prog\")\ncatalogo.cadastrar(Livro(\"l1\", \"Classes\", 90), \"prog\")\ncatalogo.cadastrar(Video(\"v1\", \"Composição\", 12), \"poo\")\nprint(catalogo.buscar('v1'))\nprint(catalogo.arvore())",
    "Cadastre um livro na subcategoria poo.",
    "Use catalogo.cadastrar(Livro('l2', 'Árvores', 60), 'poo')."
  ],
  [
    "Teste as operações públicas do catálogo.",
    "from dataclasses import dataclass, field\n\n@dataclass(frozen=True)\nclass Livro:\n    id: str\n    titulo: str\n    paginas: int\n\n    def resumo(self):\n        return f\"{self.titulo} · {self.paginas} páginas\"\n\n@dataclass(frozen=True)\nclass Video:\n    id: str\n    titulo: str\n    minutos: int\n\n    def resumo(self):\n        return f\"{self.titulo} · {self.minutos} minutos\"\n\n@dataclass\nclass Categoria:\n    nome: str\n    filhas: list = field(default_factory=list)\n    itens: list = field(default_factory=list)\n\n    def arvore(self):\n        return {\"nome\": self.nome, \"recursos\": [item.resumo() for item in self.itens],\n                \"filhas\": [filha.arvore() for filha in self.filhas]}\n\nclass Catalogo:\n    def __init__(self):\n        self._categorias = {\"raiz\": Categoria(\"Materiais\")}\n        self._recursos = {}\n\n    def criar_categoria(self, chave, nome, pai=\"raiz\"):\n        if chave in self._categorias:\n            raise ValueError(\"Categoria duplicada\")\n        categoria = Categoria(nome)\n        self._categorias[pai].filhas.append(categoria)\n        self._categorias[chave] = categoria\n\n    def cadastrar(self, recurso, categoria):\n        if recurso.id in self._recursos:\n            raise ValueError(\"Recurso duplicado\")\n        self._categorias[categoria].itens.append(recurso)\n        self._recursos[recurso.id] = recurso\n\n    def buscar(self, chave):\n        item = self._recursos.get(chave)\n        return item.resumo() if item else None\n\n    def arvore(self):\n        return self._categorias[\"raiz\"].arvore()\n\ncatalogo = Catalogo()\ncatalogo.criar_categoria(\"prog\", \"Programação\")\ncatalogo.criar_categoria(\"poo\", \"Orientação a objetos\", \"prog\")\ncatalogo.cadastrar(Livro(\"l1\", \"Classes\", 90), \"prog\")\ncatalogo.cadastrar(Video(\"v1\", \"Composição\", 12), \"poo\")\nassert catalogo.buscar(\"ausente\") is None\nassert catalogo.buscar(\"v1\") == \"Composição · 12 minutos\"\nassert catalogo.arvore()[\"filhas\"][0][\"filhas\"][0][\"nome\"] == \"Orientação a objetos\"\ntry:\n    catalogo.cadastrar(Livro(\"v1\", \"Outro\", 20), \"poo\")\nexcept ValueError:\n    print(\"Duplicidade rejeitada\")\nelse:\n    raise AssertionError(\"ID duplicado aceito\")\n",
    "Adicione um teste de categoria duplicada.",
    "Tente criar prog novamente e espere ValueError."
  ]
];
