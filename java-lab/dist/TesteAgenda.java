import java.nio.file.Files;
import java.nio.file.Path;

public class TesteAgenda {
    public static void main(String[] args) throws Exception {
        Path pasta = Files.createTempDirectory("teste-agenda-");
        Path arquivo = pasta.resolve("tarefas.tsv");
        try {
            var repositorio = new AgendaEstudos.Repositorio(arquivo);
            var agenda = new AgendaEstudos.Agenda(repositorio);
            verificar(agenda.listar(false).isEmpty(), "Agenda nova inicia vazia");

            long id = agenda.adicionar("Revisar coleções").id();
            verificar(agenda.listar(true).size() == 1, "Tarefa aparece entre pendentes");
            agenda.concluir(id);
            verificar(agenda.listar(true).isEmpty(), "Concluir retira a tarefa dos pendentes");

            var reaberta = new AgendaEstudos.Agenda(repositorio);
            verificar(reaberta.listar(false).getFirst().concluida(), "Estado preservado no arquivo");

            boolean invalido = false;
            try {
                reaberta.adicionar(" ");
            } catch (IllegalArgumentException e) {
                invalido = true;
            }
            verificar(invalido && reaberta.listar(false).size() == 1, "Título inválido rejeitado");
        } finally {
            Files.deleteIfExists(arquivo);
            Files.deleteIfExists(pasta);
        }
    }

    static void verificar(boolean condicao, String nome) {
        if (!condicao) throw new AssertionError(nome);
        System.out.println("OK · " + nome);
    }
}
