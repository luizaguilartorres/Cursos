(() => {
  const $ = id => document.getElementById(id);
  const form = $("demo-form");
  let total = 0;
  form.addEventListener("submit", event => {
    event.preventDefault();
    const name = $("demo-subject").value.trim();
    const text = $("demo-minutes").value.trim();
    const duration = /^[0-9]+$/.test(text) ? Number(text) : NaN;
    if (!name || name.length > 80 || !Number.isInteger(duration) || duration < 1 || duration > 600) {
      $("demo-status").textContent = "Informe uma matéria e de 1 a 600 minutos inteiros.";
      return;
    }
    total += duration;
    $("demo-total").textContent = "Total: " + total + " min";
    const item = document.createElement("li");
    item.textContent = name + " · " + duration + " min";
    $("demo-list").append(item);
    $("demo-status").textContent = "Sessão adicionada.";
    form.reset();
    $("demo-subject").focus();
  });
})();
