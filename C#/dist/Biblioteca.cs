#:property PublishAot=false
#:property UseAppHost=false

using System.Text.Json;

return App.Executar(args);

record Livro(int Id, string Titulo, bool Emprestado);

sealed class Catalogo
{
    private readonly string _caminho;
    private readonly List<Livro> _livros;

    public Catalogo(string caminho)
    {
        _caminho = Path.GetFullPath(caminho);
        _livros = Carregar(_caminho);
    }

    public IReadOnlyList<Livro> Listar(bool somenteDisponiveis = false) =>
        _livros.Where(livro => !somenteDisponiveis || !livro.Emprestado).ToArray();

    public Livro Adicionar(string titulo)
    {
        titulo = titulo.Trim();
        if (titulo.Length == 0)
            throw new ArgumentException("Informe o título do livro.");

        int ultimo = _livros.Select(livro => livro.Id).DefaultIfEmpty(0).Max();
        if (ultimo == int.MaxValue)
            throw new InvalidOperationException("Limite de identificadores atingido.");

        var livro = new Livro(ultimo + 1, titulo, false);
        var novos = new List<Livro>(_livros) { livro };
        Atualizar(novos);
        return livro;
    }

    public Livro AlterarEmprestimo(int id, bool emprestado)
    {
        int indice = _livros.FindIndex(livro => livro.Id == id);
        if (indice < 0)
            throw new ArgumentException("Livro não encontrado.");

        Livro atual = _livros[indice];
        if (atual.Emprestado == emprestado)
            throw new InvalidOperationException(emprestado
                ? "O livro já está emprestado." : "O livro já está disponível.");

        var novos = new List<Livro>(_livros);
        Livro alterado = atual with { Emprestado = emprestado };
        novos[indice] = alterado;
        Atualizar(novos);
        return alterado;
    }

    private static List<Livro> Carregar(string caminho)
    {
        List<Livro>? livros;
        try
        {
            livros = JsonSerializer.Deserialize<List<Livro>>(File.ReadAllText(caminho));
        }
        catch (FileNotFoundException)
        {
            return [];
        }

        if (livros is null ||
            livros.Any(l => l is null || l.Id < 1 || string.IsNullOrWhiteSpace(l.Titulo)) ||
            livros.Select(l => l.Id).Distinct().Count() != livros.Count)
        {
            throw new JsonException("O arquivo contém registros inválidos.");
        }
        return livros;
    }

    private void Atualizar(List<Livro> novos)
    {
        var opcoes = new JsonSerializerOptions { WriteIndented = true };
        string temporario = Path.Combine(Path.GetDirectoryName(_caminho)!, Path.GetRandomFileName());
        bool criado = false;
        try
        {
            using (var arquivo = new FileStream(temporario, FileMode.CreateNew))
            {
                criado = true;
                JsonSerializer.Serialize(arquivo, novos, opcoes);
            }

            File.Move(temporario, _caminho, overwrite: true);
        }
        finally
        {
            if (criado) File.Delete(temporario);
        }

        _livros.Clear();
        _livros.AddRange(novos);
    }
}

static class App
{
    public static int Executar(string[] args)
    {
        if (args.Length == 0 || args is ["--help"])
        {
            Console.WriteLine("Comandos: adicionar \"Título\", listar [--disponiveis], emprestar ID, devolver ID, testar.");
            Console.WriteLine("Opção: coloque --arquivo caminho.json antes do comando.");
            return 0;
        }

        try
        {
            string caminho = "biblioteca.json";
            if (args is ["--arquivo", string arquivo, .. var restantes])
            {
                caminho = arquivo;
                args = restantes;
            }

            if (args is ["testar"])
            {
                Testar();
                return 0;
            }

            var catalogo = new Catalogo(caminho);
            switch (args)
            {
                case ["adicionar", string titulo]:
                    Livro novo = catalogo.Adicionar(titulo);
                    Console.WriteLine($"Adicionado: {novo.Id} · {novo.Titulo}");
                    break;
                case ["listar"]:
                case ["listar", "--disponiveis"]:
                    var livros = catalogo.Listar(args.Length == 2);
                    if (livros.Count == 0) Console.WriteLine("Nenhum livro encontrado.");
                    foreach (Livro livro in livros)
                    {
                        string estado = livro.Emprestado ? "emprestado" : "disponível";
                        Console.WriteLine($"{livro.Id} · {livro.Titulo} · {estado}");
                    }
                    break;
                case ["emprestar", string texto] when int.TryParse(texto, out int emprestimo):
                    catalogo.AlterarEmprestimo(emprestimo, true);
                    Console.WriteLine($"Livro {emprestimo} emprestado.");
                    break;
                case ["devolver", string texto] when int.TryParse(texto, out int devolucao):
                    catalogo.AlterarEmprestimo(devolucao, false);
                    Console.WriteLine($"Livro {devolucao} devolvido.");
                    break;
                default:
                    Console.Error.WriteLine("Comando ou argumentos inválidos. Use --help.");
                    return 1;
            }
            return 0;
        }
        catch (Exception erro) when (erro is ArgumentException or InvalidOperationException
                                      or IOException or UnauthorizedAccessException or JsonException)
        {
            Console.Error.WriteLine($"Erro: {erro.Message}");
            return 1;
        }
    }

    private static void Testar()
    {
        string pasta = Directory.CreateTempSubdirectory("biblioteca-").FullName;
        string caminho = Path.Combine(pasta, "teste.json");
        try
        {
            var catalogo = new Catalogo(caminho);
            Verificar(catalogo.Listar().Count == 0, "Catálogo começa vazio");
            Livro livro = catalogo.Adicionar("Introdução ao C#");
            Verificar(catalogo.Listar(true).Count == 1, "Novo livro disponível");
            catalogo.AlterarEmprestimo(livro.Id, true);
            Verificar(catalogo.Listar(true).Count == 0, "Empréstimo muda disponibilidade");

            var reaberto = new Catalogo(caminho);
            Verificar(reaberto.Listar().Single().Emprestado, "Empréstimo preservado no arquivo");
            reaberto.AlterarEmprestimo(livro.Id, false);
            Verificar(reaberto.Listar(true).Count == 1, "Devolução restaura disponibilidade");

            bool rejeitou = false;
            try { reaberto.Adicionar(" "); }
            catch (ArgumentException) { rejeitou = true; }
            Verificar(rejeitou && reaberto.Listar().Count == 1, "Título vazio rejeitado");
        }
        finally
        {
            File.Delete(caminho);
            Directory.Delete(pasta);
        }
    }

    private static void Verificar(bool condicao, string teste)
    {
        if (!condicao) throw new InvalidOperationException($"Falhou: {teste}");
        Console.WriteLine($"OK · {teste}");
    }
}
