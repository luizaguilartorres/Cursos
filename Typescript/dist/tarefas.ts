type Estado = "pendente" | "concluida";
type Tarefa = { titulo: string; estado: Estado };
type Resumo = { total: number; pendentes: number };

function resumir(tarefas: readonly Tarefa[]): Resumo {
  return {
    total: tarefas.length,
    pendentes: tarefas.filter(tarefa => tarefa.estado === "pendente").length,
  };
}

const tarefas: Tarefa[] = [
  { titulo: "Estudar funções", estado: "concluida" },
  { titulo: "Praticar testes", estado: "pendente" },
];
console.log(JSON.stringify(resumir(tarefas)));
