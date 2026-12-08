const select = (selector) => document.querySelector(selector);
const modules = select("#modules");
const dialog = select("#lesson");
const content = select("#lesson-content");
const lessons = [];
const storageKey = "objetos-lab-progress";
const picker = select("#language");
const project = select("#projeto");
const projectSummary = project.querySelector("p:not(.eyebrow)");
const projectChecklist = project.querySelector("ul");
const projectLink = project.querySelector("a.primary");
const projectHeading = project.querySelector("h2");
const originalProject = {
  summary: projectSummary.textContent,
  heading: projectHeading.textContent,
  route: projectLink.getAttribute("href"),
};
const baseTheme = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim();
const variants = {
  javascript: { name: "JavaScript", file: "exemplo.js", theme: baseTheme },
  python: { name: "Python", file: "exemplo.py", theme: "#ffe3a3", commands: "python exemplo.py" },
  ...specializations,
};
let language = "javascript";
let completed = new Set();

function progressKey() {
  return language === "javascript" ? storageKey : storageKey + "-" + language;
}

function loadProgress() {
  completed = new Set();
  try {
    const saved = JSON.parse(localStorage.getItem(progressKey()) || "[]");
    if (Array.isArray(saved)) {
      completed = new Set(saved.filter(id => Number.isInteger(id) && id >= 1 && id <= lessons.length));
    }
  } catch {}
}
try { language = localStorage.getItem(storageKey + "-language") || language; } catch {}
const requested = new URLSearchParams(location.search).get("lang");
if (Object.hasOwn(variants, requested)) language = requested;
if (!Object.hasOwn(variants, language)) language = "javascript";
function element(tag, value, className) {
  const item = document.createElement(tag);
  if (value) item.textContent = value;
  if (className) item.className = className;
  return item;
}

function renderModules(active) {
  lessons.length = 0;
  modules.replaceChildren();
  for (const [title, level, description, symbol, items] of active) {
  const card = element("section", "", "module");
  card.dataset.level = level;
  const top = element("div", "", "module-top");
  const palette = { Iniciante: "lime", Intermediário: "purple", Avançado: "peach" };
  const icon = element("span", symbol, "metric-icon " + palette[level]);
  icon.setAttribute("aria-hidden", "true");
  top.append(icon, element("span", level, "level " + "level-" + palette[level]));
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
  select(".meter").setAttribute("aria-valuemax", total);
  const firstPending = lessons.find((lesson) => !completed.has(lesson.id));
  const start = select("#start");
  start.href = "#aula-" + (firstPending?.id || 1);
  start.lastChild.textContent = completed.size === 0 ? " Começar a trilha" :
    firstPending ? " Continuar a trilha" : " Revisar a trilha";
}

let returnHash = "";
let returnFocus = null;

function createEditor(language, example) {
  const code = element("section", "", "code");
  const header = element("div", "", "code-head");
  const tools = element("div", "", "editor-tools");
  const reset = element("button", "Restaurar exemplo", "button");
  const run = element("button", "Executar", "button primary");
  const input = element("textarea", "", "editor-input");
  input.setAttribute("aria-label", "Código JavaScript");
  input.spellcheck = false;
  input.rows = Math.max(5, Math.min(14, example.split("\n").length + 1));
  input.value = example;
  const output = element("pre", "", "editor-output");
  output.setAttribute("aria-label", "Saída do programa");
  output.setAttribute("role", "status");
  output.textContent = "A saída aparece aqui.";
  reset.addEventListener("click", () => {
    input.value = example;
    output.textContent = "Exemplo restaurado.";
  });
  run.addEventListener("click", () => {
    const program = [
      "{",
      '  const send = self.postMessage.bind(self);',
      '  let lines = 0;',
      '  const write = (...values) => {',
      '    if (lines++ >= 80) return;',
      '    const line = values.map((value) => {',
      '      if (typeof value !== "object" || value === null) return String(value);',
      '      try { return JSON.stringify(value); } catch { return String(value); }',
      '    }).join(" ");',
      '    send({ line: line.slice(0, 1800) });',
      '  };',
      '  ((console) => {',
      input.value,
      '  })({ log: write, info: write, warn: write, error: write });',
      '  send({ done: true });',
      "}",
    ].join("\n");
    output.textContent = "";
    const url = URL.createObjectURL(new Blob([program], { type: "text/javascript" }));
    let worker;
    try {
      worker = new Worker(url);
    } catch {
      output.textContent = "O navegador não conseguiu iniciar a execução.";
      URL.revokeObjectURL(url);
      return;
    }
    run.disabled = true;
    reset.disabled = true;
    const lines = [];
    const finish = (message) => {
      clearTimeout(timeout);
      worker.terminate();
      URL.revokeObjectURL(url);
      if (message) lines.push(message);
      output.textContent = lines.join("\n") || "Execução concluída sem saída.";
      run.disabled = false;
      reset.disabled = false;
    };
    const timeout = setTimeout(() => finish("Tempo limite atingido. Confira a condição de parada."), 2000);
    worker.onmessage = ({ data }) => {
      if (typeof data?.line === "string" && lines.length < 80) {
        lines.push(data.line.slice(0, 1800));
      } else if (data?.done === true) {
        finish();
      }
    };
    worker.onerror = (event) => {
      event.preventDefault();
      finish(event.message || "Erro ao executar. Confira a sintaxe do código.");
    };
  });
  tools.append(reset, run);
  header.append(element("span", language), tools);
  code.append(header, input, output);
  return code;
}

function readHash() {
  const match = location.hash.match(/^#aula-(\d+)$/);
  const lesson = match && lessons[Number(match[1]) - 1];
  if (!lesson) {
    if (dialog.open) dialog.close();
    return;
  }
  if (!dialog.open) returnFocus = document.activeElement;
  const { id, moduleTitle, data } = lesson;
    const [title, intro, steps, file, example, exercise, hint] = language === "python"
    ? [data[0], pythonLessons[id - 1][0], ["Baixe o exemplo. Com Python 3 instalado, execute python exemplo.py na pasta do arquivo.", "Confira a saída e altere o código para fazer o exercício."],
      "Python", ...pythonLessons[id - 1].slice(1)]
    : data;
  select("#lesson-label").textContent = "Aula " + id + " de " + lessons.length + " · " + moduleTitle + " · " + variants[language].name;
  const heading = element("h2", title);
  heading.id = "lesson-title";
  const list = element("ol");
  for (const step of steps) list.append(element("li", step));
  const code = language === "javascript" ? createEditor(file, example) : downloadableCode(example);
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
      localStorage.setItem(progressKey(), JSON.stringify([...completed]));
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
    const level = filter.dataset.level;
    for (const button of document.querySelectorAll(".filters button")) {
      button.setAttribute("aria-pressed", button === filter);
    }
    for (const card of modules.children) {
      card.hidden = level !== "Todos" && card.dataset.level !== level;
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
function downloadHref(code) {
  return "data:text/plain;charset=utf-8," + encodeURIComponent(code + "\n");
}

function downloadableCode(example) {
  const variant = variants[language];
  const box = element("section", "", "code");
  const header = element("div", "", "code-head");
  const download = element("a", "Baixar " + variant.file, "button");
  download.href = downloadHref(example);
  download.download = variant.file;
  header.append(element("span", variant.name), download);
  const pre = element("pre");
  pre.append(element("code", example));
  box.append(header, pre, element("pre", variant.commands, "language-command"));
  return box;
}

function updateLanguage() {
  const variant = variants[language];
  const active = variant.modules || course;
  picker.value = language;
  document.documentElement.style.setProperty("--accent", variant.theme);
  document.documentElement.dataset.language = language;
  renderModules(active);
  loadProgress();
  select("#module-count").textContent = active.length + " módulos";
  select("#lesson-count").textContent = lessons.length + " aulas";
  for (const filter of document.querySelectorAll(".filters button")) {
    filter.setAttribute("aria-pressed", String(filter.dataset.level === "Todos"));
  }
  select("#language-note").textContent = language === "javascript"
    ? "Edite e execute os exemplos no navegador."
    : "Baixe os exemplos em " + variant.name + " e rode com os comandos da aula.";
  const sample = language === "python" ? pythonLessons[0][1] : active[0][4][0][4];
  select(".terminal-bar span").textContent = variant.file;
  select(".terminal-body").replaceChildren(element("pre", sample.split("\n").slice(0, 8).join("\n")));

  const last = active.at(-1)[4].at(-1);
  projectHeading.textContent = variant.modules ? last[0] : originalProject.heading;
  projectSummary.textContent = variant.modules ? last[1] : originalProject.summary;
  if (projectChecklist) projectChecklist.hidden = !!variant.modules;
  projectLink.href = variant.modules ? "#aula-" + lessons.length : originalProject.route;
  const catalog = select('a[download][href="catalogo.js"], a[data-project-download]');
  if (catalog) {
    catalog.dataset.projectDownload = "";
    const example = language === "python" ? pythonLessons[16][1] : last[4];
    catalog.href = language === "javascript" ? "catalogo.js" : downloadHref(example);
    catalog.download = language === "javascript" ? "catalogo.js" : language === "python" ? "catalogo.py" : variant.file;
    catalog.textContent = "Baixar " + catalog.download;
  }
  refreshProgress();
  readHash();
}

const choices = Object.entries(variants).map(([id, variant]) => {
  const option = element("option", variant.name);
  option.value = id;
  return option;
});
picker.replaceChildren(...choices);
picker.addEventListener("change", () => {
  language = picker.value;
  try {
    localStorage.setItem(storageKey + "-language", language);
    const url = new URL(location.href);
    url.searchParams.set("lang", language);
    history.replaceState(null, "", url);
  } catch {}
  updateLanguage();
});
updateLanguage();