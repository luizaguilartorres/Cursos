(() => {
  const sqlForm = document.getElementById("sql-form");
  const sqlInput = document.getElementById("sql-input");
  const sqlStatus = document.getElementById("sql-status");
  const sqlResults = document.getElementById("sql-results");
  const httpForm = document.getElementById("http-form");
  const method = document.getElementById("http-method");
  const pathInput = document.getElementById("http-path");
  const bodyInput = document.getElementById("http-body");
  const bodyLabel = document.getElementById("http-body-label");
  const httpStatus = document.getElementById("http-status");
  const httpMessages = document.getElementById("http-messages");
  const httpRequest = document.getElementById("http-request");
  const httpResponse = document.getElementById("http-response");
  const apiPath = "/api/livros";
  const jsonType = "application/json; charset=utf-8";
  const reasons = { 200: "OK", 201: "Created", 400: "Bad Request", 404: "Not Found" };
  let engine;
  let apiDatabase;

  async function createDatabase() {
    engine ??= initSqlJs();
    const SQLite = await engine;
    const db = new SQLite.Database();
    try {
      db.run(esquema);
      return db;
    } catch (error) {
      db.close();
      throw error;
    }
  }

  function addTable(names, rows, index, truncated) {
    const tableWrap = document.createElement("div");
    tableWrap.className = "results-scroll";
    const table = document.createElement("table");
    table.createCaption().textContent = "Resultado " + index +
      (truncated ? " · primeiras 100 linhas" : " · " + rows.length + " linha(s)");
    const head = table.createTHead().insertRow();
    for (const name of names) {
      const cell = document.createElement("th");
      cell.scope = "col";
      cell.textContent = name;
      head.append(cell);
    }
    const body = table.createTBody();
    for (const values of rows) {
      const row = body.insertRow();
      for (const value of values) row.insertCell().textContent = value === null ? "NULL" : String(value);
    }
    tableWrap.append(table);
    sqlResults.append(tableWrap);
  }

  sqlForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const sql = sqlInput.value.trim();
    const button = sqlForm.querySelector("button");
    sqlResults.replaceChildren();
    if (!sql) {
      sqlStatus.textContent = "Digite uma instrução SQL.";
      return;
    }
    button.disabled = true;
    sqlStatus.textContent = "Executando…";
    let db;
    try {
      db = await createDatabase();
      let results = 0;
      for (const statement of db.iterateStatements(sql)) {
        const names = statement.getColumnNames();
        const rows = [];
        while (rows.length <= 100 && statement.step()) rows.push(statement.get());
        if (names.length) {
          const truncated = rows.length === 101;
          addTable(names, rows.slice(0, 100), ++results, truncated);
        }
      }
      sqlStatus.textContent = results ? "Consulta concluída." : "Comando concluído. Acrescente um SELECT para visualizar os dados.";
    } catch (error) {
      sqlStatus.textContent = "Erro de SQL: " + error.message;
    } finally {
      db?.close();
      button.disabled = false;
    }
  });

  function query(db, sql, argumentsList = []) {
    const statement = db.prepare(sql);
    try {
      statement.bind(argumentsList);
      const rows = [];
      while (statement.step()) rows.push(statement.getAsObject());
      return rows;
    } finally {
      statement.free();
    }
  }

  function fail(status, erro) {
    return { status, dados: { erro } };
  }

  function getBooks(url, db) {
    if (url.pathname === apiPath) {
      const years = url.searchParams.getAll("ano");
      if (years.length > 1 || (years.length && (!/^[0-9]{1,4}$/.test(years[0]) || Number(years[0]) < 1))) {
        return fail(400, "Informe um ano de 1 a 9999.");
      }
      const columns = "SELECT id, titulo, ano, autor_id FROM livros";
      const livros = years.length
        ? query(db, columns + " WHERE ano = ? ORDER BY id", [Number(years[0])])
        : query(db, columns + " ORDER BY id");
      return { status: 200, dados: { livros } };
    }
    const match = url.pathname.match(/^\/api\/livros\/([0-9]{1,19})$/);
    if (!match) return fail(404, "Rota não encontrada.");
    const livro = query(db, "SELECT id, titulo, ano, autor_id FROM livros WHERE id = ?", [match[1]])[0];
    return livro ? { status: 200, dados: livro } : fail(404, "Livro não encontrado.");
  }

  function addBook(url, db, text) {
    if (url.pathname !== apiPath) return fail(404, "Rota não encontrada.");
    let value;
    try {
      value = JSON.parse(text);
    } catch {
      return fail(400, "JSON inválido.");
    }
    const { titulo, ano, autor_id } = value ?? {};
    if (typeof titulo !== "string" || [...titulo.trim()].length < 1 || [...titulo.trim()].length > 120 ||
        !Number.isInteger(ano) || ano < 1 || ano > 9999 || !Number.isSafeInteger(autor_id) || autor_id < 1) {
      return fail(400, "Confira título, ano e autor_id.");
    }
    if (!query(db, "SELECT id FROM autores WHERE id = ?", [autor_id]).length) {
      return fail(400, "Autor inexistente ou registro inválido.");
    }
    db.run("INSERT INTO livros (titulo, ano, autor_id) VALUES (?, ?, ?)", [titulo.trim(), ano, autor_id]);
    const { id } = query(db, "SELECT last_insert_rowid() AS id")[0];
    return { status: 201, dados: { id, titulo: titulo.trim(), ano, autor_id }, location: apiPath + "/" + id };
  }

  method.addEventListener("change", () => {
    bodyLabel.hidden = method.value !== "POST";
    if (method.value === "POST" && pathInput.value === "/api/livros?ano=2018") pathInput.value = apiPath;
  });

  httpForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const requestMethod = method.value;
    const target = pathInput.value.trim();
    const body = bodyInput.value;
    const button = httpForm.querySelector("button");
    let url;
    try {
      url = new URL(target, "https://biblioteca.example");
      if (!target.startsWith("/") || url.origin !== "https://biblioteca.example" || url.hash) throw Error();
    } catch {
      httpMessages.hidden = true;
      httpStatus.textContent = "Use um caminho como /api/livros?ano=2018.";
      return;
    }

    button.disabled = true;
    try {
      apiDatabase ??= await createDatabase();
      const isPost = requestMethod === "POST";
      const result = isPost ? addBook(url, apiDatabase, body) : getBooks(url, apiDatabase);
      const request = [
        requestMethod + " " + url.pathname + url.search + " HTTP/1.1",
        "Host: biblioteca.example",
        "Accept: application/json",
      ];
      if (isPost) request.push("Content-Type: application/json", "Content-Length: " + new TextEncoder().encode(body).length, "", body);
      const response = [
        "HTTP/1.1 " + result.status + " " + reasons[result.status],
        "Content-Type: " + jsonType,
      ];
      if (result.location) response.push("Location: " + result.location);
      const responseBody = JSON.stringify(result.dados, null, 2);
      response.push("Content-Length: " + new TextEncoder().encode(responseBody).length, "", responseBody);
      httpRequest.textContent = request.join("\n");
      httpResponse.textContent = response.join("\n");
      httpStatus.textContent = "Resposta simulada: " + result.status + " " + reasons[result.status] + ".";
      httpMessages.hidden = false;
    } catch (error) {
      httpMessages.hidden = true;
      httpStatus.textContent = "Falha no laboratório: " + error.message;
    } finally {
      button.disabled = false;
    }
  });
})();
