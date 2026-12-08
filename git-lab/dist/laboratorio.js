(() => {
  const byId = (id) => document.getElementById(id);
  const editor = byId("git-editor");
  const form = byId("git-form");
  const command = byId("git-command");
  const output = byId("git-output");
  const initial = "# Meu portfólio\n";
  let current, branches, staged, sequence;

  function reset() {
    current = "main";
    branches = new Map([[current, { id: "c000001", message: "Cria README", text: initial, parent: null }]]);
    staged = initial;
    editor.value = initial;
    sequence = 1;
    render();
    output.textContent = "Repositório de exemplo pronto. Experimente git status.";
  }

  function head() {
    return branches.get(current);
  }

  function clean() {
    return editor.value === staged && staged === head().text;
  }

  function render() {
    byId("git-branch").textContent = current;
    byId("git-working").textContent = editor.value === staged ? "Igual à preparação" : "Edição sem preparar";
    byId("git-staged").textContent = staged === head().text ? "Sem mudanças preparadas" : "README.md preparado para commit";
    byId("git-head").textContent = head().id + " " + head().message;
    byId("git-branches").textContent = [...branches.keys()].map((name) => name === current ? "* " + name : name).join("  ·  ");
  }

  function status() {
    const lines = ["Branch atual: " + current];
    if (staged !== head().text) lines.push("Mudança preparada: README.md");
    if (editor.value !== staged) lines.push("Mudança sem preparar: README.md");
    if (lines.length === 1) lines.push("Área de trabalho limpa.");
    return lines.join("\n");
  }

  function diff(before, after) {
    if (before === after) return "Sem diferenças.";
    const split = (text) => text ? text.replace(/\n$/, "").split("\n") : [];
    const oldLines = split(before);
    const newLines = split(after);
    let prefix = 0;
    while (prefix < oldLines.length && prefix < newLines.length && oldLines[prefix] === newLines[prefix]) prefix++;
    let oldEnd = oldLines.length;
    let newEnd = newLines.length;
    while (oldEnd > prefix && newEnd > prefix && oldLines[oldEnd - 1] === newLines[newEnd - 1]) {
      oldEnd--;
      newEnd--;
    }
    const changes = [
      "--- README.md (antes)", "+++ README.md (depois)",
      ...oldLines.slice(prefix, oldEnd).map((line) => "- " + line),
      ...newLines.slice(prefix, newEnd).map((line) => "+ " + line),
    ];
    if (changes.length === 2) changes.push("Mudança na quebra de linha ao fim do arquivo.");
    return changes.join("\n");
  }

  function log(all) {
    const commits = new Map();
    const tips = all ? [...branches.values()] : [head()];
    for (let commit of tips) {
      while (commit && !commits.has(commit.id)) {
        commits.set(commit.id, commit);
        commit = commit.parent;
      }
    }
    return [...commits.values()].sort((a, b) => b.id.localeCompare(a.id)).map((commit) => {
      const pointers = [...branches].filter(([, tip]) => tip === commit).map(([name]) => name === current ? "HEAD → " + name : name);
      return commit.id + (pointers.length ? " (" + pointers.join(", ") + ")" : "") + " " + commit.message;
    }).join("\n");
  }

  function ancestor(older, newer) {
    for (let commit = newer; commit; commit = commit.parent) {
      if (commit === older) return true;
    }
    return false;
  }

  function execute(input) {
    if (input === "git status" || input === "git status --short") return status();
    if (input === "git diff") return diff(staged, editor.value);
    if (input === "git diff --staged") return diff(head().text, staged);
    if (input === "git log" || input === "git log --oneline") return log(false);
    if (input === "git log --oneline --all") return log(true);
    if (input === "git branch") return [...branches.keys()].map((name) => (name === current ? "* " : "  ") + name).join("\n");
    if (input === "git add README.md") {
      staged = editor.value;
      return "README.md preparado.";
    }
    if (input === "git restore --staged README.md") {
      staged = head().text;
      return "README.md retirado da preparação. Sua edição continua no editor.";
    }

    const commit = input.match(/^git commit -m\s+(?:"([^"]+)"|'([^']+)')$/);
    if (commit) {
      if (staged === head().text) return "Não há mudanças preparadas. Use git add README.md.";
      const message = (commit[1] || commit[2]).trim();
      if (!message) return "Escreva uma mensagem para o commit.";
      const id = "c" + String(++sequence).padStart(6, "0");
      branches.set(current, { id, message, text: staged, parent: head() });
      return "[" + current + " " + id + "] " + message;
    }

    const change = input.match(/^git switch (-c )?([a-zA-Z0-9][a-zA-Z0-9_-]*)$/);
    if (change) {
      const [, create, name] = change;
      if (!clean()) return "No simulador, conclua suas mudanças antes de trocar de branch.";
      if (create && branches.has(name)) return "Essa branch já existe.";
      if (!create && !branches.has(name)) return "Branch não encontrada. Use git branch para listar.";
      if (create) branches.set(name, head());
      current = name;
      staged = head().text;
      editor.value = staged;
      return "Branch atual: " + name;
    }

    const merge = input.match(/^git merge --ff-only ([a-zA-Z0-9][a-zA-Z0-9_-]*)$/);
    if (merge) {
      if (!clean()) return "Conclua suas mudanças antes de integrar.";
      const tip = branches.get(merge[1]);
      if (!tip) return "Branch não encontrada.";
      if (ancestor(tip, head())) return "A branch atual já contém esses commits.";
      if (!ancestor(head(), tip)) return "Fast-forward indisponível. As branches têm commits diferentes.";
      branches.set(current, tip);
      editor.value = staged = tip.text;
      return "Fast-forward até " + tip.id + ".";
    }

    return "Comando indisponível no simulador. Veja os exemplos em Comandos do laboratório.";
  }

  editor.addEventListener("input", render);
  command.addEventListener("input", () => command.setCustomValidity(""));
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const input = command.value.trim();
    if (!input) {
      command.setCustomValidity("Digite um comando Git.");
      command.reportValidity();
      return;
    }
    const next = execute(input);
    output.textContent = "$ " + input + "\n" + next;
    render();
  });
  for (const button of document.querySelectorAll("[data-command]")) {
    button.addEventListener("click", () => {
      command.value = button.dataset.command;
      command.setCustomValidity("");
      form.requestSubmit();
    });
  }
  byId("git-reset").addEventListener("click", reset);
  reset();
})();
