function resumir(tarefas) {
  return {
    total: tarefas.length,
    pendentes: tarefas.filter(tarefa => tarefa.estado === "pendente").length,
  };
}

const tarefas = [
  { titulo: "Estudar funções", estado: "concluida" },
  { titulo: "Praticar testes", estado: "pendente" },
];
console.log(JSON.stringify(resumir(tarefas)));
