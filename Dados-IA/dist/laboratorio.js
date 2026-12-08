(() => {
  const byId = id => document.getElementById(id);
  const split = byId("split");
  const questions = byId("questions");
  const model = byId("model");
  const list = byId("predictions");
  const format = new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 2 });
  const order = [...labData].sort((a, b) => (a.id * 37 % 101) - (b.id * 37 % 101) || a.id - b.id);
  const mean = values => values.reduce((total, value) => total + value, 0) / values.length;
  const minutes = value => format.format(value) + " min";

  function row(label, real, predicted, scale) {
    const item = document.createElement("li");
    const title = document.createElement("strong");
    title.textContent = label;
    const metrics = document.createElement("small");
    metrics.textContent = "Real " + minutes(real) + " · Previsto " + minutes(predicted);
    const bars = document.createElement("div");
    bars.className = "bars";
    bars.setAttribute("aria-hidden", "true");
    for (const [value, style] of [[real, "real"], [predicted, "predicted"]]) {
      const bar = document.createElement("span");
      bar.className = style;
      bar.style.width = Math.max(0, Math.min(100, value / scale * 100)) + "%";
      bars.append(bar);
    }
    item.append(title, metrics, bars);
    return item;
  }

  function render() {
    const percent = Number(split.value);
    const input = Number(questions.value);
    const count = Math.max(1, Math.floor(order.length * percent / 100));
    const test = order.slice(0, count);
    const train = order.slice(count);
    const x = mean(train.map(item => item.questoes));
    const y = mean(train.map(item => item.minutos));
    const variance = train.reduce((total, item) => total + (item.questoes - x) ** 2, 0);
    const slope = train.reduce((total, item) => total + (item.questoes - x) * (item.minutos - y), 0) / variance;
    const intercept = y - slope * x;
    const linear = n => intercept + slope * n;
    const reference = () => y;
    const predict = model.value === "mean" ? reference : linear;
    const mae = fn => mean(test.map(item => Math.abs(item.minutos - fn(item.questoes))));

    byId("split-value").value = percent + "%";
    byId("question-value").value = String(input);
    byId("estimate").textContent = minutes(Math.round(predict(input) * 10) / 10);
    byId("sample-counts").textContent = train.length + " no treino · " + test.length + " no teste";
    byId("mae-linear").textContent = minutes(mae(linear));
    byId("mae-mean").textContent = minutes(mae(reference));
    const shown = test.slice(0, 6);
    const scale = Math.max(...shown.flatMap(item => [item.minutos, predict(item.questoes)]));
    list.replaceChildren(...shown.map(item => row(item.questoes + " questões · lista " + item.id, item.minutos, predict(item.questoes), scale)));
  }

  split.addEventListener("input", render);
  questions.addEventListener("input", render);
  model.addEventListener("change", render);
  render();
})();
