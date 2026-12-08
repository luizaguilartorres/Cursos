(() => {
  const flashcards = [
    ["O que o CSS controla?", "A apresentação da interface, como cores, espaçamento e layout."],
    ["Qual é o papel de uma API?", "Ela define como partes de um sistema pedem e trocam dados."],
    ["O que SELECT faz no SQL?", "Consulta as linhas e colunas escolhidas no banco de dados."],
  ];
  const byId = id => document.getElementById(id);
  const reveal = byId("demo-reveal");
  const review = byId("demo-review");
  let position = 0;
  let revealed = false;
  let reviewed = new Set();
  const key = "mobile-lab-preview";
  try {
    const saved = JSON.parse(localStorage.getItem(key) || "[]");
    if (Array.isArray(saved)) reviewed = new Set(saved.filter(i => Number.isInteger(i) && i >= 0 && i < flashcards.length));
  } catch {}

  function render() {
    const [question, answer] = flashcards[position];
    byId("demo-progress").textContent = reviewed.size + " de " + flashcards.length + " revisados";
    byId("demo-position").textContent = "Cartão " + (position + 1) + " de " + flashcards.length;
    byId("demo-question").textContent = question;
    byId("demo-answer").textContent = answer;
    byId("demo-answer").hidden = !revealed;
    reveal.textContent = revealed ? "Ocultar resposta" : "Ver resposta";
    reveal.setAttribute("aria-expanded", String(revealed));
    review.hidden = !revealed || reviewed.has(position);
    byId("demo-status").textContent = reviewed.has(position) ? "Cartão revisado" : "";
  }
  reveal.addEventListener("click", () => { revealed = !revealed; render(); });
  byId("demo-next").addEventListener("click", () => {
    position = (position + 1) % flashcards.length;
    revealed = false;
    render();
  });
  review.addEventListener("click", () => {
    if (!revealed) return;
    reviewed.add(position);
    try { localStorage.setItem(key, JSON.stringify([...reviewed])); } catch {}
    render();
    byId("demo-next").focus();
  });
  render();
})();
