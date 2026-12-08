const $ = id => document.getElementById(id);
const make = (tag, text) => Object.assign(document.createElement(tag), {textContent: text});
const lessons = [];
let done = new Set();
try { done = new Set(JSON.parse(localStorage.getItem("js-ts-lab") || "[]")); } catch {}
const dialog = $("lesson");
for (const [title, level, description, icon, items, language] of course) {
  const card = make("section", ""); card.className = "panel"; card.dataset.language = language;
  card.append(make("small", language + " · " + level), make("h3", title), make("p", description));
  for (const item of items) {
    const id = lessons.length + 1, link = make("a", item[0]);
    link.href = "#aula-" + id; link.className = "lesson";
    card.append(link); lessons.push({item, link, id});
  }
  $("modules").append(card);
}
function update() {
  for (const entry of lessons) entry.link.textContent = (done.has(entry.id) ? "✓ " : "") + entry.item[0];
  $("progress").textContent = lessons.filter(entry => done.has(entry.id)).length + " de " + lessons.length + " aulas concluídas neste navegador";
  $("start").href = "#aula-" + (lessons.find(entry => !done.has(entry.id))?.id ?? 1);
}
function openLesson() {
  const match = location.hash.match(/^#aula-(\d+)$/);
  const entry = match && lessons[Number(match[1]) - 1];
  if (!entry) { if (dialog.open) dialog.close(); return; }
  const [title, intro, steps, file, source, exercise, hint, expected] = entry.item;
  const heading = make("h2", title); heading.id = "title";
  const list = make("ol", ""); for (const step of steps) list.append(make("li", step));
  const download = make("a", "Baixar " + file); download.className = "button";
  download.download = file; download.href = "data:text/plain;charset=utf-8," + encodeURIComponent(source + "\n");
  const copy = make("button", "Copiar código");
  const code = make("pre", source);
  copy.onclick = async () => {
    try { await navigator.clipboard.writeText(source); copy.textContent = "Copiado"; }
    catch { const range = document.createRange(); range.selectNodeContents(code); const selection = getSelection(); selection.removeAllRanges(); selection.addRange(range); copy.textContent = "Código selecionado"; }
  };
  const command = file.endsWith(".ts") ? "npx tsc --strict --target ES2022 --outDir compilado " + file + "\nnode compilado/" + file.replace(/\.ts$/, ".js") : "node " + file;
  const answer = make("details", ""); answer.append(make("summary","Ver dica"),make("p",hint));
  const output = make("details", ""); output.append(make("summary","Ver saída esperada"),make("pre",expected));
  const finish = make("button", done.has(entry.id) ? "Desmarcar conclusão" : "Concluir aula");
  finish.onclick = () => {
    if (done.has(entry.id)) done.delete(entry.id); else done.add(entry.id);
    try { localStorage.setItem("js-ts-lab", JSON.stringify([...done])); } catch {}
    finish.textContent = done.has(entry.id) ? "Desmarcar conclusão" : "Concluir aula"; update();
  };
  $("content").replaceChildren(heading,make("p",intro),list,download,copy,code,make("pre",command),output,make("h3","Exercício"),make("p",exercise),answer,finish);
  if (entry.id < lessons.length) { const next=make("a","Próxima aula"); next.href="#aula-"+(entry.id+1); next.className="button"; $("content").append(next); }
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
}
for (const button of $("filters").children) button.onclick = () => {
  for (const item of $("filters").children) item.setAttribute("aria-pressed", String(item === button));
  for (const card of $("modules").children) card.hidden = button.textContent !== "Todas" && card.dataset.language !== button.textContent;
};
$("close").onclick = () => dialog.close();
dialog.addEventListener("close", () => { if (/^#aula-/.test(location.hash)) history.replaceState(null,"","#trilha"); });
window.addEventListener("hashchange",openLesson);
update(); openLesson();