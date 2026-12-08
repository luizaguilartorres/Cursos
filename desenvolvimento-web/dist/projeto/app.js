const $ = (id) => document.getElementById(id);
const form = $("cadastro");
const lista = $("tarefas");
const titulo = $("titulo");
const filtro = $("filtro");
const status = $("status");
const demo = location.protocol === "file:" || new URLSearchParams(location.search).get("demo") === "1";
const chave = "web-stack-demo-tarefas";
let tarefas = [];
let ocupado = false;

function dadosDemo() {
  try {
    const salvos = JSON.parse(localStorage.getItem(chave));
    if (Array.isArray(salvos)) return salvos;
  } catch {}
  return [
    { id: 1, titulo: "Ler o contrato da API", concluida: true },
    { id: 2, titulo: "Praticar CSS Grid", concluida: false },
  ];
}
if (demo) tarefas = dadosDemo();
$("modo").textContent = demo ? "Demonstração · dados no navegador" : "API local · dados no SQLite";

async function chamar(metodo, id, corpo) {
  if (demo) {
    if (metodo === "GET") return { tarefas };
    if (metodo === "POST") {
      const id = Math.max(0, ...tarefas.map(t => t.id)) + 1;
      tarefas = [...tarefas, { id, titulo: corpo.titulo, concluida: false }];
    } else if (metodo === "PATCH") {
      tarefas = tarefas.map(t => t.id === id ? { ...t, ...corpo } : t);
    } else if (metodo === "DELETE") {
      tarefas = tarefas.filter(t => t.id !== id);
    }
    try { localStorage.setItem(chave, JSON.stringify(tarefas)); } catch {}
    return null;
  }
  const options = { method: metodo };
  if (corpo) {
    options.headers = { "Content-Type": "application/json" };
    options.body = JSON.stringify(corpo);
  }
  const resposta = await fetch("/api/tarefas" + (id === undefined ? "" : "/" + id), options);
  const dados = resposta.status === 204 ? null : await resposta.json();
  if (!resposta.ok) throw new Error(dados?.erro || "Falha na requisição.");
  return dados;
}

function botao(texto, rotulo, evento, classe) {
  const b = document.createElement("button");
  b.type = "button";
  b.textContent = texto;
  b.setAttribute("aria-label", rotulo);
  if (classe) b.className = classe;
  b.addEventListener("click", evento);
  return b;
}

function renderizar() {
  lista.replaceChildren();
  const visiveis = tarefas.filter(t => filtro.value === "todas" || t.concluida === (filtro.value === "concluidas"));
  for (const tarefa of visiveis) {
    const item = document.createElement("li");
    if (tarefa.concluida) item.className = "concluida";
    const nome = document.createElement("span");
    nome.textContent = tarefa.titulo;
    const acao = tarefa.concluida ? "Reabrir" : "Concluir";
    const alternar = botao(acao, acao + " " + tarefa.titulo, () =>
      executar(() => chamar("PATCH", tarefa.id, { concluida: !tarefa.concluida }), "Tarefa atualizada.", () => {
        (document.getElementById("tarefa-" + tarefa.id) || filtro).focus();
      }));
    alternar.id = "tarefa-" + tarefa.id;
    const remover = botao("Remover", "Remover " + tarefa.titulo, () =>
      executar(() => chamar("DELETE", tarefa.id), "Tarefa removida.", () => titulo.focus()), "remove");
    item.append(nome, alternar, remover);
    lista.append(item);
  }
  if (!visiveis.length) {
    const item = document.createElement("li");
    item.textContent = "Nenhuma tarefa neste filtro.";
    lista.append(item);
  }
}

async function executar(acao, mensagem, depois) {
  if (ocupado) return;
  ocupado = true;
  const controles = [...document.querySelectorAll("button")];
  controles.forEach(b => b.disabled = true);
  status.textContent = "Carregando…";
  let sucesso = false;
  try {
    if (acao) await acao();
    tarefas = (await chamar("GET")).tarefas;
    renderizar();
    status.textContent = mensagem;
    sucesso = true;
  } catch (erro) {
    status.textContent = erro.message || "Não foi possível concluir. Tente recarregar.";
  } finally {
    controles.forEach(b => b.disabled = false);
    ocupado = false;
    if (sucesso) depois?.();
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const valor = titulo.value.trim();
  if (!valor) {
    status.textContent = "Digite um título.";
    titulo.focus();
    return;
  }
  executar(() => chamar("POST", undefined, { titulo: valor }), "Tarefa adicionada.", () => {
    form.reset();
    titulo.focus();
  });
});
filtro.addEventListener("change", renderizar);
$("recarregar").addEventListener("click", () => executar(null, "Lista atualizada."));
executar(null, "");
