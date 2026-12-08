const $ = id => document.getElementById(id);
const picker = $("language");
const areas = ["Todas", ...new Set(courses.map(item => item[2]))];
let area = "Todas";
let selected = "todas";
let opened = "";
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
function render() {
  theme();
  for (const button of $("filters").children) button.setAttribute("aria-pressed", String(button.textContent === area));
  const term = $("query").value.trim().normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const available = selected === "todas" ? courses : courses.filter(item => item[5].includes(selected));
  const filtered = available.filter(item => (area === "Todas" || item[2] === area) && matches(item.slice(1,4).join(" "), term));
  $("quantity").textContent = filtered.length + (filtered.length === 1 ? " curso" : " cursos");
  const cards = filtered.map(([id,title,category,description]) => {
    const card = element("article","","card");
    const link = element("a","Abrir curso","button");
    link.href = "#curso/" + id;
    link.setAttribute("aria-label","Abrir curso " + title);
    card.append(element("small",category),element("h3",title),element("p",description),link);
    return card;
  });
  $("catalog").replaceChildren(...(cards.length ? cards : [element("p","Nenhum curso nesta seleção. Escolha outra área ou limpe a busca.")]));
}
function route() {
  const id = location.hash.startsWith("#curso/") ? location.hash.slice(7) : "";
  const item = courses.find(course => course[0] === id);
  $("home").hidden = !!item;
  $("reader").hidden = !item;
  if (!item) {
    if (opened) { $("frame").removeAttribute("src"); opened = ""; }
    return;
  }
  const [,title,,,folder] = item;
  let url = "../../" + encodeURIComponent(folder) + "/dist/index.html";
  if (selected !== "todas") url += "?lang=" + encodeURIComponent(selected);
  $("reader-title").textContent = title;
  $("standalone").href = url;
  $("frame").title = title;
  if (url !== opened) { $("frame").src = url; opened = url; }
}
picker.onchange = () => {
  selected = picker.value;
  area = "Todas";
  $("query").value = "";
  try { localStorage.setItem(key, selected); } catch {}
  if (location.hash.startsWith("#curso/")) location.hash = "#inicio";
  render();
  route();
};
$("query").addEventListener("input", render);
window.addEventListener("hashchange", route);
render();
route();
