"""API didática de biblioteca. Rode: python biblioteca.py."""
import json
import re
import sqlite3
from contextlib import closing
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qs, urlsplit

PASTA = Path(__file__).resolve().parent
BANCO = PASTA / "biblioteca.db"
ESQUEMA = PASTA / "biblioteca.sql"
COLECAO = "/api/livros"
COLUNAS = "id, titulo, ano, autor_id"
PAGINA = """<!doctype html>
<html lang="pt-BR">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Biblioteca local</title>
<h1>Biblioteca local</h1>
<p><a href="/api/livros">Listar livros em JSON</a></p>
<p>Volte a esta página para testar fetch no Console, conforme as aulas 14 e 15.</p>
</html>"""


def conectar():
    conexao = sqlite3.connect(BANCO)
    conexao.row_factory = sqlite3.Row
    conexao.execute("PRAGMA foreign_keys = ON")
    return conexao


def preparar_banco():
    with closing(conectar()) as conexao:
        versao = conexao.execute("PRAGMA user_version").fetchone()[0]
        if versao == 0:
            conexao.executescript(ESQUEMA.read_text(encoding="utf-8"))
        elif versao != 1:
            raise RuntimeError("Versão inesperada do banco de dados.")


def dados_validos(dados):
    return (
        isinstance(dados, dict)
        and isinstance(dados.get("titulo"), str)
        and 1 <= len(dados["titulo"].strip()) <= 120
        and type(dados.get("ano")) is int
        and 1 <= dados["ano"] <= 9999
        and type(dados.get("autor_id")) is int
        and 1 <= dados["autor_id"] <= 2**63 - 1
    )


class Biblioteca(BaseHTTPRequestHandler):
    protocol_version = "HTTP/1.1"

    def responder(self, status, corpo, tipo, location=None):
        self.send_response(status)
        self.send_header("Content-Type", tipo)
        self.send_header("Content-Length", str(len(corpo)))
        if self.close_connection:
            self.send_header("Connection", "close")
        if location:
            self.send_header("Location", location)
        self.end_headers()
        self.wfile.write(corpo)

    def responder_json(self, status, dados, location=None):
        corpo = json.dumps(dados, ensure_ascii=False).encode("utf-8")
        self.responder(status, corpo, "application/json; charset=utf-8", location)

    def do_GET(self):
        url = urlsplit(self.path)
        if url.path == "/":
            self.responder(200, PAGINA.encode("utf-8"), "text/html; charset=utf-8")
            return

        with closing(conectar()) as conexao:
            if url.path == COLECAO:
                parametros = parse_qs(url.query, keep_blank_values=True)
                valores = parametros.get("ano")
                sql = f"SELECT {COLUNAS} FROM livros"
                argumentos = ()
                if valores is not None:
                    if len(valores) != 1 or not re.fullmatch(r"[0-9]{1,4}", valores[0]):
                        self.responder_json(400, {"erro": "Informe um ano de 1 a 9999."})
                        return
                    ano = int(valores[0])
                    if ano < 1:
                        self.responder_json(400, {"erro": "Informe um ano de 1 a 9999."})
                        return
                    sql += " WHERE ano = ?"
                    argumentos = (ano,)
                linhas = conexao.execute(sql + " ORDER BY id", argumentos)
                self.responder_json(200, {"livros": [dict(linha) for linha in linhas]})
                return

            rota = re.fullmatch(r"/api/livros/([0-9]{1,19})", url.path)
            if rota and int(rota[1]) <= 2**63 - 1:
                livro = conexao.execute(
                    f"SELECT {COLUNAS} FROM livros WHERE id = ?", (int(rota[1]),)
                ).fetchone()
                if livro is None:
                    self.responder_json(404, {"erro": "Livro não encontrado."})
                else:
                    self.responder_json(200, dict(livro))
                return

        self.responder_json(404, {"erro": "Rota não encontrada."})

    def do_POST(self):
        # Encerrar a conexão evita reutilizar um corpo que tenha sido rejeitado.
        self.close_connection = True
        if urlsplit(self.path).path != COLECAO:
            self.responder_json(404, {"erro": "Rota não encontrada."})
            return
        if self.headers.get_content_type() != "application/json":
            self.responder_json(415, {"erro": "Envie application/json."})
            return
        tamanho = self.headers.get("Content-Length", "")
        if not re.fullmatch(r"[0-9]{1,5}", tamanho) or not 1 <= int(tamanho) <= 8192:
            self.responder_json(400, {"erro": "Tamanho do corpo inválido."})
            return

        try:
            dados = json.loads(self.rfile.read(int(tamanho)))
        except (UnicodeError, ValueError, RecursionError):
            self.responder_json(400, {"erro": "JSON inválido."})
            return
        if not dados_validos(dados):
            self.responder_json(400, {"erro": "Confira título, ano e autor_id."})
            return

        livro = {
            "titulo": dados["titulo"].strip(),
            "ano": dados["ano"],
            "autor_id": dados["autor_id"],
        }
        with closing(conectar()) as conexao:
            try:
                with conexao:
                    cursor = conexao.execute(
                        "INSERT INTO livros (titulo, ano, autor_id) VALUES (?, ?, ?)",
                        (livro["titulo"], livro["ano"], livro["autor_id"]),
                    )
                    livro["id"] = cursor.lastrowid
            except sqlite3.IntegrityError:
                self.responder_json(400, {"erro": "Autor inexistente ou registro inválido."})
                return

        self.responder_json(201, livro, f"{COLECAO}/{livro['id']}")


if __name__ == "__main__":
    preparar_banco()
    with ThreadingHTTPServer(("127.0.0.1", 8000), Biblioteca) as servidor:
        print("Biblioteca disponível em http://127.0.0.1:8000/")
        try:
            servidor.serve_forever()
        except KeyboardInterrupt:
            pass
