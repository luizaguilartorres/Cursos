const select = (selector) => document.querySelector(selector);
const modules = select("#modules");
const dialog = select("#lesson");
const content = select("#lesson-content");
const picker = select("#language");
const lessons = [];
const storageKey = "frameworks-lab-progress";

function element(tag, value, className) {
  const item = document.createElement(tag);
  if (value) item.textContent = value;
  if (className) item.className = className;
  return item;
}

for (const [language, label] of [["", "Todas"], ...Object.entries(courseLanguages)]) {
  const option = element("option", label);
  option.value = language;
  picker.append(option);
}
const requestedLanguage = new URLSearchParams(location.search).get("lang");
picker.value = Object.hasOwn(courseLanguages, requestedLanguage) ? requestedLanguage : "";

for (const [title, language, description, docs, items] of course) {
  const card = element("section", "", "module");
  card.dataset.language = language;
  const top = element("small", courseLanguages[language], "module-language");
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
    lessons.push({ id, moduleTitle: title, language, docs, data: item, link, status });
  }
  card.append(top, element("h3", title), element("p", description), list);
  modules.append(card);
}

let completed = new Set();
try {
  const stored = JSON.parse(localStorage.getItem(storageKey) || "[]");
  if (Array.isArray(stored)) {
    completed = new Set(stored.filter((id) => Number.isInteger(id) && id >= 1 && id <= lessons.length));
  }
} catch {}

function visibleLessons() {
  return picker.value ? lessons.filter((lesson) => lesson.language === picker.value) : lessons;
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
  const current = visibleLessons();
  const firstPending = current.find((lesson) => !completed.has(lesson.id));
  const start = select("#start");
  start.href = "#aula-" + (firstPending ?? current[0]).id;
  start.textContent = !firstPending ? "Revisar a trilha" :
    current.some((lesson) => completed.has(lesson.id)) ? "Continuar a trilha" : "Começar a trilha";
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
  const moduleHeader = file.endsWith(".bas") ? 'Attribute VB_Name = "Aula' + id + '"\r\n' : "";
  download.href = "data:text/plain;charset=utf-8," + encodeURIComponent(
    moduleHeader + example.replaceAll("\n", "\r\n") + "\r\n"
  );
  download.download = file;
  codeHead.append(element("span", file), copy, download);
  code.append(codeHead, pre);

  const preview = element("details", "", "example-output");
  preview.append(
    element("summary", "Ver resultado esperado"),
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
  const current = visibleLessons();
  const sequence = current.includes(lesson) ? current : lessons.filter((item) => item.language === lesson.language);
  const index = sequence.indexOf(lesson);
  if (index > 0) {
    const previous = element("a", "Aula anterior", "button");
    previous.href = "#aula-" + sequence[index - 1].id;
    actions.append(previous);
  }
  const next = sequence[index + 1];
  const nextLink = element("a", next ? "Próxima aula" : "Projeto final", "button");
  nextLink.href = next ? "#aula-" + next.id : "#projeto";
  actions.append(nextLink);
  const docs = element("a", "Documentação oficial", "docs");
  docs.href = lesson.docs;
  content.replaceChildren(heading, element("p", intro), element("h3", "Passo a passo"), list, code, practice, actions, docs);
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

function showLanguage() {
  for (const card of modules.children) {
    card.hidden = Boolean(picker.value && card.dataset.language !== picker.value);
  }
  refreshProgress();
}
picker.addEventListener("change", showLanguage);
select("#close").addEventListener("click", () => dialog.close());
dialog.addEventListener("close", () => {
  if (/^#aula-\d+$/.test(location.hash)) {
    history.replaceState(null, "", returnHash || location.pathname + location.search);
  }
  returnFocus?.focus({ preventScroll: true });
});
window.addEventListener("hashchange", readHash);
select("#track-count").textContent = Object.keys(courseLanguages).length + " linguagens";
select("#lesson-count").textContent = lessons.length + " aulas";
select(".meter").setAttribute("aria-valuemax", lessons.length);
showLanguage();
readHash();
