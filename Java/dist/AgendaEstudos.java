import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.AtomicMoveNotSupportedException;
import java.nio.file.Files;
import java.nio.file.NoSuchFileException;
import java.nio.file.Path;
import java.nio.file.StandardCopyOption;
import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Scanner;
import java.util.Set;

public class AgendaEstudos {
    record Tarefa(long id, String titulo, boolean concluida) {
        Tarefa {
            titulo = titulo.strip();
            if (id < 1 || titulo.isEmpty() || titulo.indexOf('\n') >= 0
                    || titulo.indexOf('\r') >= 0) {
                throw new IllegalArgumentException("Informe um título em uma linha e um ID válido.");
            }
        }

        Tarefa concluir() {
            return new Tarefa(id, titulo, true);
        }
    }

    static final class Repositorio {
        private final Path caminho;

        Repositorio(Path caminho) {
            this.caminho = caminho.toAbsolutePath().normalize();
        }

        List<Tarefa> carregar() throws IOException {
            List<String> linhas;
            try {
                linhas = Files.readAllLines(caminho, StandardCharsets.UTF_8);
            } catch (NoSuchFileException e) {
                return List.of();
            }
            List<Tarefa> tarefas = new ArrayList<>();
            Set<Long> ids = new HashSet<>();
            for (int i = 0; i < linhas.size(); i++) {
                String[] campos = linhas.get(i).split("\t", 3);
                try {
                    if (campos.length != 3 || !(campos[1].equals("1") || campos[1].equals("0"))) {
                        throw new IllegalArgumentException("Formato inválido.");
                    }
                    long id = Long.parseLong(campos[0]);
                    if (!ids.add(id)) throw new IllegalArgumentException("ID duplicado.");
                    tarefas.add(new Tarefa(id, campos[2], campos[1].equals("1")));
                } catch (IllegalArgumentException e) {
                    throw new IOException("Linha " + (i + 1) + " inválida em " + caminho, e);
                }
            }
            return List.copyOf(tarefas);
        }

        void salvar(List<Tarefa> tarefas) throws IOException {
            List<String> linhas = tarefas.stream()
                    .map(t -> t.id() + "\t" + (t.concluida() ? "1" : "0") + "\t" + t.titulo())
                    .toList();
            Path temporario = Files.createTempFile(caminho.getParent(), "agenda-", ".tmp");
            try {
                Files.write(temporario, linhas, StandardCharsets.UTF_8);
                try {
                    Files.move(temporario, caminho, StandardCopyOption.ATOMIC_MOVE,
                            StandardCopyOption.REPLACE_EXISTING);
                } catch (AtomicMoveNotSupportedException e) {
                    Files.move(temporario, caminho, StandardCopyOption.REPLACE_EXISTING);
                }
            } finally {
                Files.deleteIfExists(temporario);
            }
        }
    }

    static final class Agenda {
        private final Repositorio repositorio;
        private List<Tarefa> tarefas;

        Agenda(Repositorio repositorio) throws IOException {
            this.repositorio = repositorio;
            this.tarefas = repositorio.carregar();
        }

        List<Tarefa> listar(boolean somentePendentes) {
            if (!somentePendentes) return List.copyOf(tarefas);
            return tarefas.stream().filter(t -> !t.concluida()).toList();
        }

        Tarefa adicionar(String titulo) throws IOException {
            long maiorId = tarefas.stream().mapToLong(Tarefa::id).max().orElse(0);
            if (maiorId == Long.MAX_VALUE) throw new IllegalArgumentException("Limite de IDs atingido.");
            Tarefa tarefa = new Tarefa(maiorId + 1, titulo, false);
            List<Tarefa> novas = new ArrayList<>(tarefas);
            novas.add(tarefa);
            repositorio.salvar(novas);
            tarefas = novas;
            return tarefa;
        }

        void concluir(long id) throws IOException {
            List<Tarefa> novas = new ArrayList<>(tarefas);
            for (int i = 0; i < novas.size(); i++) {
                Tarefa tarefa = novas.get(i);
                if (tarefa.id() == id) {
                    if (tarefa.concluida()) return;
                    novas.set(i, tarefa.concluir());
                    repositorio.salvar(novas);
                    tarefas = novas;
                    return;
                }
            }
            throw new IllegalArgumentException("Tarefa não encontrada.");
        }
    }

    public static void main(String[] args) {
        Path caminho = Path.of(args.length > 0 ? args[0] : "tarefas.tsv");
        try (Scanner entrada = new Scanner(System.in, StandardCharsets.UTF_8)) {
            Agenda agenda = new Agenda(new Repositorio(caminho));
            while (true) {
                System.out.println("1 Listar | 2 Pendentes | 3 Adicionar | 4 Concluir | 0 Sair");
                if (!entrada.hasNextLine()) return;
                String opcao = entrada.nextLine().strip();
                try {
                    switch (opcao) {
                        case "1", "2" -> exibir(agenda.listar(opcao.equals("2")));
                        case "3" -> {
                            System.out.println("Título:");
                            if (!entrada.hasNextLine()) return;
                            System.out.println("Criada: " + agenda.adicionar(entrada.nextLine()).id());
                        }
                        case "4" -> {
                            System.out.println("ID:");
                            if (!entrada.hasNextLine()) return;
                            long id = Long.parseLong(entrada.nextLine().strip());
                            agenda.concluir(id);
                            System.out.println("Tarefa concluída.");
                        }
                        case "0" -> { return; }
                        default -> System.out.println("Escolha uma opção do menu.");
                    }
                } catch (NumberFormatException e) {
                    System.out.println("Digite um ID inteiro.");
                } catch (IllegalArgumentException | IOException e) {
                    System.out.println(e.getMessage());
                }
            }
        } catch (IOException e) {
            System.err.println("Não foi possível abrir a agenda: " + e.getMessage());
        }
    }

    private static void exibir(List<Tarefa> tarefas) {
        if (tarefas.isEmpty()) {
            System.out.println("Nenhuma tarefa.");
        }
        for (Tarefa tarefa : tarefas) {
            String estado = tarefa.concluida() ? "concluída" : "pendente";
            System.out.printf("%d · %s · %s%n", tarefa.id(), tarefa.titulo(), estado);
        }
    }
}
