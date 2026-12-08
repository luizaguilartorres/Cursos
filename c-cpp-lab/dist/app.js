const select = (selector) => document.querySelector(selector);
const modules = select("#modules");
const dialog = select("#lesson");
const content = select("#lesson-content");
const lessons = [];
const storageKey = "c-cpp-lab-progress";
const courseSize = course.reduce((total, module) => total + module[4].length, 0);
let completed = new Set();

try {
  const stored = JSON.parse(localStorage.getItem(storageKey) || "[]");
  if (Array.isArray(stored)) {
    completed = new Set(stored.filter((id) => Number.isInteger(id) && id >= 1 && id <= courseSize));
  }
} catch {}

function element(tag, value, className) {
  const item = document.createElement(tag);
  if (value) item.textContent = value;
  if (className) item.className = className;
  return item;
}

for (const [title, level, description, symbol, items, language] of course) {
  const card = element("section", "", "module");
  card.dataset.language = language;
  const top = element("div", "", "module-top");
  const palette = { Iniciante: "lime", Intermediário: "purple", Avançado: "peach" };
  const icon = element("span", symbol, "metric-icon " + palette[level]);
  icon.setAttribute("aria-hidden", "true");
  top.append(icon, element("span", language + " · " + level, "level " + "level-" + palette[level]));
  const list = element("ol");
  for (const item of items) {
    const id = lessons.length + 1;
    const li = element("li");
    const link = element("a");
    link.href = "#aula-" + id;
    const status = element("span", "", "lesson-icon");
    status.setAttribute("aria-hidden", "true");
    link.append(status, element("span", item[0]));
    li.append(link);
    list.append(li);
    lessons.push({ id, moduleTitle: title, data: item, link, status });
  }
  card.append(top, element("h3", title), element("p", description), list);
  modules.append(card);
}

function refreshProgress() {
  for (const lesson of lessons) {
    const done = completed.has(lesson.id);
    lesson.status.textContent = done ? "✓" : "▷";
    lesson.status.classList.toggle("done", done);
    lesson.link.setAttribute("aria-label", lesson.data[0] + (done ? ", concluída" : ""));
  }
  const total = lessons.length;
  select("#count").textContent = completed.size + " de " + total + " concluídas";
  select("#bar").style.width = (completed.size / total * 100) + "%";
  select(".meter").setAttribute("aria-valuenow", completed.size);
  const firstPending = lessons.find((lesson) => !completed.has(lesson.id));
  const start = select("#start");
  start.href = "#aula-" + (firstPending?.id || 1);
  start.lastChild.textContent = completed.size === 0 ? " Começar a trilha" :
    firstPending ? " Continuar a trilha" : " Revisar a trilha";
}

let returnHash = "";
let returnFocus = null;

function readHash() {
  const match = location.hash.match(/^#aula-(\d+)$/);
  const lesson = match && lessons[Number(match[1]) - 1];
  if (!lesson) {
    if (dialog.open) dialog.close();
    return;
  }
  if (!dialog.open) returnFocus = document.activeElement;
  const { id, moduleTitle, data } = lesson;
  const [title, intro, steps, file, example, exercise, hint, expected] = data;
  select("#lesson-label").textContent = "Aula " + id + " de " + lessons.length + " · " + moduleTitle;
  const heading = element("h2", title);
  heading.id = "lesson-title";
  const list = element("ol");
  for (const step of steps) list.append(element("li", step));
  const code = element("div", "", "code");
  const codeHead = element("div", "", "code-head");
  const copy = element("button", "Copiar código", "button");
  const pre = element("pre");
  pre.append(element("code", example));
  copy.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(example);
      copy.textContent = "Copiado";
    } catch {
      const range = document.createRange();
      range.selectNodeContents(pre);
      const selection = getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      copy.textContent = "Selecionado para copiar";
    }
  });
  const download = element("a", "Baixar " + file, "button");
  download.href = "data:text/plain;charset=utf-8," + encodeURIComponent(example + "\n");
  download.download = file;
  codeHead.append(element("span", file), copy, download);
  code.append(codeHead, pre);

  const isCpp = file.endsWith(".cpp");
  const isProject = file.startsWith("placar");
  const executable = (isProject ? "placar" : "exemplo") + (isCpp ? "-cpp" : "-c");
  const compiler = isCpp ? "g++ -std=c++20" : "gcc -std=c17";
  const run = element("div", "", "code local-command");
  run.append(
    element("div", "Comandos no terminal", "code-head"),
    element("pre", compiler + " -Wall -Wextra -Wpedantic " + file + " -o " +
      executable + "\n./" + executable + (isProject ? " placar.txt" : ""))
  );
  if (isProject) {
    const fixture = element("a", "Baixar placar.txt", "button");
    fixture.href = "placar.txt";
    fixture.download = "placar.txt";
    codeHead.append(fixture);
  }
  code.append(run);
  const preview = element("details", "", "example-output");
  preview.append(
    element("summary", "Ver saída esperada"),
    element("pre", expected)
  );
  code.append(preview);
  const practice = element("section", "", "exercise");
  const solution = element("details");
  solution.append(element("summary", "Ver dica"), element("p", hint));
  practice.append(element("h3", "Exercício"), element("p", exercise), solution);
  const actions = element("div", "", "lesson-actions");
  const done = element("button", "", "button primary");
  function refreshCompletion() {
    const checked = completed.has(id);
    done.textContent = checked ? "✓ Aula concluída" : "Marcar como concluída";
    done.setAttribute("aria-pressed", checked);
  }
  done.addEventListener("click", () => {
    if (completed.has(id)) completed.delete(id);
    else completed.add(id);
    try {
      localStorage.setItem(storageKey, JSON.stringify([...completed]));
    } catch {}
    refreshCompletion();
    refreshProgress();
  });
  refreshCompletion();
  actions.append(done);
  if (id > 1) {
    const previous = element("a", "Aula anterior", "button");
    previous.href = "#aula-" + (id - 1);
    actions.append(previous);
  }
  if (id < lessons.length) {
    const next = element("a", "Próxima aula", "button");
    next.href = "#aula-" + (id + 1);
    actions.append(next);
  } else {
    const project = element("a", "Projeto final", "button");
    project.href = "#projeto";
    actions.append(project);
  }
  content.replaceChildren(heading, element("p", intro), element("h3", "Passo a passo"), list, code, practice, actions);
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
  content.focus({ preventScroll: true });
}

document.addEventListener("click", (event) => {
  const link = event.target.closest('a[href^="#aula-"]');
  if (link && !dialog.open && !event.ctrlKey && !event.metaKey && !event.shiftKey) {
    returnHash = location.hash;
  }
});

for (const filter of document.querySelectorAll(".filters button")) {
  filter.addEventListener("click", () => {
    const language = filter.dataset.language;
    for (const button of document.querySelectorAll(".filters button")) {
      button.setAttribute("aria-pressed", button === filter);
    }
    for (const card of modules.children) {
      card.hidden = language !== "Todas" && card.dataset.language !== language;
    }
  });
}
select("#close").addEventListener("click", () => dialog.close());
dialog.addEventListener("close", () => {
  if (/^#aula-\d+$/.test(location.hash)) {
    history.replaceState(null, "", returnHash || location.pathname + location.search);
  }
  returnFocus?.focus({ preventScroll: true });
});
window.addEventListener("hashchange", readHash);
refreshProgress();
readHash();
