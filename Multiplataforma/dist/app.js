const $ = id => document.getElementById(id);
const dialog = $("lesson");
const content = $("lesson-content");
const key = "multiplataforma-lab-progress";
const lessons = [];
let done = new Set();
let returnFocus;

function el(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

for (const [title, role, description, items] of course) {
  const card = el("section", "", "module");
  card.dataset.role = role;
  card.append(el("small", role), el("h3", title), el("p", description));
  for (const lesson of items) {
    const id = lessons.length + 1;
    const link = el("a");
    link.href = "#aula-" + id;
    const icon = el("span");
    icon.setAttribute("aria-hidden", "true");
    link.append(icon, el("div", lesson[0]));
    card.append(link);
    lessons.push({ id, title, role, parts: lesson, icon, link });
  }
  $("modules").append(card);
}
try {
  const value = JSON.parse(localStorage.getItem(key) || "[]");
  if (Array.isArray(value)) done = new Set(value.filter(id => Number.isInteger(id) && id > 0 && id <= lessons.length));
} catch {}

function progress() {
  for (const lesson of lessons) {
    const status = done.has(lesson.id);
    lesson.icon.textContent = status ? "✓" : "▷";
    lesson.link.setAttribute("aria-label", lesson.parts[0] + (status ? ", concluída" : ""));
  }
  $("progress-bar").max = lessons.length;
  $("progress-bar").value = done.size;
  $("progress-text").textContent = done.size + " de " + lessons.length + " aulas concluídas";
  const next = lessons.find(item => !done.has(item.id));
  $("start").href = "#aula-" + (next?.id ?? 1);
  $("start").textContent = done.size ? next ? "Continuar a trilha" : "Revisar a trilha" : "Começar a trilha";
}

function lessonLink(id, label) {
  const link = el("a", label, "button");
  link.href = typeof id === "number" ? "#aula-" + id : id;
  return link;
}

function read() {
  const match = location.hash.match(/^#aula-(\d+)$/);
  const lesson = match && lessons[Number(match[1]) - 1];
  if (!lesson) {
    if (dialog.open) dialog.close();
    return;
  }
  if (!dialog.open) returnFocus = document.activeElement;
  const [title, intro, steps, language, code, exercise, hint] = lesson.parts;
  const heading = el("h2", title);
  heading.id = "lesson-title";
  heading.tabIndex = -1;
  $("lesson-label").textContent = "Aula " + lesson.id + " · " + lesson.role;
  const guide = el("ol");
  for (const step of steps) guide.append(el("li", step));
  const snippet = el("section", "", "snippet");
  const caption = el("div", language);
  const copy = el("button", "Copiar exemplo", "button");
  const pre = el("pre");
  const source = el("code", code);
  pre.append(source);
  copy.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(code);
      copy.textContent = "Copiado";
    } catch {
      const range = document.createRange();
      range.selectNodeContents(source);
      const selection = getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      copy.textContent = "Selecionado para copiar";
    }
  });
  caption.append(copy);
  snippet.append(caption, pre);
  const practice = el("section", "", "exercise");
  const details = el("details");
  details.append(el("summary", "Ver dica"), el("p", hint));
  practice.append(el("h3", "Exercício"), el("p", exercise), details);
  const actions = el("div", "", "actions");
  const finish = el("button", "", "button primary");
  function updateFinish() {
    const selected = done.has(lesson.id);
    finish.setAttribute("aria-pressed", String(selected));
    finish.textContent = selected ? "✓ Aula concluída" : "Marcar como concluída";
  }
  finish.addEventListener("click", () => {
    if (done.has(lesson.id)) done.delete(lesson.id);
    else done.add(lesson.id);
    try { localStorage.setItem(key, JSON.stringify([...done])); } catch {}
    updateFinish();
    progress();
  });
  updateFinish();
  actions.append(finish);
  if (lesson.id > 1) actions.append(lessonLink(lesson.id - 1, "Aula anterior"));
  actions.append(lesson.id < lessons.length ? lessonLink(lesson.id + 1, "Próxima aula") : lessonLink("#projeto", "Projeto final"));
  content.replaceChildren(heading, el("p", intro), el("h3", "Passo a passo"), guide, snippet, practice, actions);
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
  heading.focus({ preventScroll: true });
}

for (const button of document.querySelectorAll("[data-track]")) {
  button.addEventListener("click", () => {
    for (const filter of document.querySelectorAll("[data-track]")) filter.setAttribute("aria-pressed", String(filter === button));
    for (const card of $("modules").children) card.hidden = button.dataset.track !== "Todas" && card.dataset.role !== button.dataset.track;
  });
}
$("close").addEventListener("click", () => dialog.close());
dialog.addEventListener("close", () => {
  if (/^#aula-\d+$/.test(location.hash)) {
    history.replaceState(null, "", "#trilha");
    returnFocus?.focus({ preventScroll: true });
  }
});
window.addEventListener("hashchange", read);
progress();
read();
