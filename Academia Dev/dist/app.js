const $ = id => document.getElementById(id);
const picker = $("language");
const areas = ["Todas", ...new Set(courses.map(item => item[2]))];
let area = "Todas";
let selected = "todas";
const key = "academia-dev-language";
try { selected = localStorage.getItem(key) || selected; } catch {}
if (!languages.some(item => item[0] === selected)) selected = "todas";

function element(tag, value, cls) {
  const node = document.createElement(tag);
  if (value) node.textContent = value;
  if (cls) node.className = cls;
  return node;
}
for (const [id, name] of languages) {
  const option = element("option", name);
  option.value = id;
  picker.append(option);
}
picker.value = selected;
for (const name of areas) {
  const button = element("button", name, "button");
  button.type = "button";
  button.onclick = () => { area = name; render(); };
  $("filters").append(button);
}
function matches(text, term) {
  return text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().includes(term);
}
function theme() {
  const [,name,color,headline,summary,file,code] = languages.find(item => item[0] === selected);
  document.documentElement.style.setProperty("--accent",color);
  $("headline").textContent = headline;
  $("summary").textContent = summary;
  $("filename").textContent = file;
  $("sample").textContent = code;
  $("catalog-title").textContent = selected === "todas" ? "Todos os cursos" : "Cursos para " + name;
}
function courseUrl(folder) {
  const url = new URL("../../" + encodeURIComponent(folder) + "/dist/index.html", location.href);
  if (selected !== "todas") url.searchParams.set("lang", selected);
  url.hash = "trilha";
  return url.href;
}

function render() {
  theme();
  for (const button of $("filters").children) button.setAttribute("aria-pressed", String(button.textContent === area));
  const term = $("query").value.trim().normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const available = selected === "todas" ? courses : courses.filter(item => item[5].includes(selected));
  const filtered = available.filter(item => (area === "Todas" || item[2] === area) && matches(item.slice(1,4).join(" "), term));
  $("quantity").textContent = filtered.length + (filtered.length === 1 ? " curso" : " cursos");
  const cards = filtered.map(([,title,category,description,folder]) => {
    const card = element("article","","card");
    const link = element("a","Abrir curso","button");
    link.href = courseUrl(folder);
    link.setAttribute("aria-label","Abrir curso " + title);
    card.append(element("small",category),element("h3",title),element("p",description),link);
    return card;
  });
  $("catalog").replaceChildren(...(cards.length ? cards : [element("p","Nenhum curso nesta seleção. Escolha outra área ou limpe a busca.")]));
}
function redirectSavedCourseLink() {
  if (!location.hash.startsWith("#curso/")) return;
  const id = location.hash.slice("#curso/".length);
  const item = courses.find(course => course[0] === id);
  if (item) location.replace(courseUrl(item[4]));
}
picker.onchange = () => {
  selected = picker.value;
  area = "Todas";
  $("query").value = "";
  try { localStorage.setItem(key, selected); } catch {}
  render();
};
$("query").addEventListener("input", render);
window.addEventListener("hashchange", redirectSavedCourseLink);
render();
redirectSavedCourseLink();
