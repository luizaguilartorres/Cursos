class Livro {
  constructor(id, titulo, paginas) {
    this.id = id;
    this.titulo = titulo;
    this.paginas = paginas;
  }

  resumo() {
    return this.titulo + " · " + this.paginas + " páginas";
  }
}

class Video {
  constructor(id, titulo, minutos) {
    this.id = id;
    this.titulo = titulo;
    this.minutos = minutos;
  }

  resumo() {
    return this.titulo + " · " + this.minutos + " minutos";
  }
}

class Categoria {
  #filhas = [];
  #recursos = [];

  constructor(nome) {
    this.nome = nome;
  }

  incluirCategoria(categoria) {
    this.#filhas.push(categoria);
  }

  incluirRecurso(recurso) {
    this.#recursos.push(recurso);
  }

  arvore() {
    return {
      nome: this.nome,
      recursos: this.#recursos.map((recurso) => recurso.resumo()),
      filhas: this.#filhas.map((filha) => filha.arvore()),
    };
  }
}

class Catalogo {
  #raiz = new Categoria("Materiais");
  #categorias = new Map([["raiz", this.#raiz]]);
  #recursos = new Map();

  criarCategoria(id, nome, paiId = "raiz") {
    if (this.#categorias.has(id)) throw new Error("Categoria duplicada.");
    const pai = this.#categorias.get(paiId);
    if (!pai) throw new Error("Categoria pai inexistente.");
    const categoria = new Categoria(nome);
    pai.incluirCategoria(categoria);
    this.#categorias.set(id, categoria);
  }

  cadastrar(recurso, categoriaId) {
    if (this.#recursos.has(recurso.id)) throw new Error("Recurso duplicado.");
    const categoria = this.#categorias.get(categoriaId);
    if (!categoria) throw new Error("Categoria inexistente.");
    categoria.incluirRecurso(recurso);
    this.#recursos.set(recurso.id, recurso);
  }

  buscar(id) {
    return this.#recursos.get(id)?.resumo() ?? null;
  }

  exibirArvore() {
    return this.#raiz.arvore();
  }
}

const catalogo = new Catalogo();
catalogo.criarCategoria("programacao", "Programação");
catalogo.criarCategoria("poo", "Orientação a objetos", "programacao");
catalogo.cadastrar(new Livro("l1", "Classes na prática", 90), "programacao");
catalogo.cadastrar(new Video("v1", "Composição", 12), "poo");

console.log(catalogo.buscar("v1"));
console.log(JSON.stringify(catalogo.exibirArvore(), null, 2));
