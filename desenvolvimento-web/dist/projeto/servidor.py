"""Painel de estudos. Execute com Python 3.10+ em localhost."""
import argparse
import json
import sqlite3
from contextlib import closing
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit

PASTA = Path(__file__).resolve().parent
ESTATICOS = {
    "/": ("index.html", "text/html; charset=utf-8"),
    "/app.css": ("app.css", "text/css; charset=utf-8"),
    "/app.js": ("app.js", "text/javascript; charset=utf-8"),
}
API = "/api/tarefas"
COLUNAS = "id, titulo, concluida"


def tarefa(linha):
    return {"id": linha[0], "titulo": linha[1], "concluida": bool(linha[2])}


def criar_servidor(banco, porta=8000):
    def conectar():
        return sqlite3.connect(banco, timeout=5)

    with closing(conectar()) as conexao, conexao:
        conexao.execute("""
            CREATE TABLE IF NOT EXISTS tarefas (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                titulo TEXT NOT NULL CHECK (length(titulo) BETWEEN 1 AND 80),
                concluida INTEGER NOT NULL DEFAULT 0 CHECK (concluida IN (0, 1))
            )
        """)

    class Painel(BaseHTTPRequestHandler):
        def enviar(self, status, corpo, tipo, location=None):
            self.send_response(status)
            if tipo:
                self.send_header("Content-Type", tipo)
            if status != 204:
                self.send_header("Content-Length", str(len(corpo)))
            if location:
                self.send_header("Location", location)
            self.end_headers()
            if corpo:
                self.wfile.write(corpo)

        def json(self, status, dados, location=None):
            corpo = json.dumps(dados, ensure_ascii=False).encode("utf-8")
            self.enviar(status, corpo, "application/json; charset=utf-8", location)

        def erro(self, status, mensagem):
            self.json(status, {"erro": mensagem})

        def ler_objeto(self):
            if self.headers.get_content_type() != "application/json":
                self.erro(415, "Envie application/json.")
                return None
            tamanho = self.headers.get("Content-Length", "")
            if not tamanho.isascii() or not tamanho.isdigit() or len(tamanho) > 4:
                self.erro(400, "Tamanho do corpo inválido.")
                return None
            if not 1 <= int(tamanho) <= 4096:
                self.erro(400, "Tamanho do corpo inválido.")
                return None
            try:
                dados = json.loads(self.rfile.read(int(tamanho)))
            except (ValueError, RecursionError):
                dados = None
            if not isinstance(dados, dict):
                self.erro(400, "Envie um objeto JSON válido.")
                return None
            return dados

        def obter_id(self):
            prefixo = API + "/"
            caminho = urlsplit(self.path).path
            sufixo = caminho[len(prefixo):] if caminho.startswith(prefixo) else ""
            if 1 <= len(sufixo) <= 19 and sufixo.isascii() and sufixo.isdigit():
                numero = int(sufixo)
                if 1 <= numero < 2**63:
                    return numero
            return None

        def do_GET(self):
            caminho = urlsplit(self.path).path
            if caminho in ESTATICOS:
                nome, tipo = ESTATICOS[caminho]
                self.enviar(200, (PASTA / nome).read_bytes(), tipo)
            elif caminho == API:
                with closing(conectar()) as conexao:
                    linhas = conexao.execute(f"SELECT {COLUNAS} FROM tarefas ORDER BY id")
                    self.json(200, {"tarefas": [tarefa(linha) for linha in linhas]})
            else:
                numero = self.obter_id()
                if numero is None:
                    self.erro(404, "Rota não encontrada.")
                    return
                with closing(conectar()) as conexao:
                    linha = conexao.execute(f"SELECT {COLUNAS} FROM tarefas WHERE id = ?", (numero,)).fetchone()
                if linha is None:
                    self.erro(404, "Tarefa não encontrada.")
                else:
                    self.json(200, tarefa(linha))

        def do_POST(self):
            if urlsplit(self.path).path != API:
                self.erro(404, "Rota não encontrada.")
                return
            dados = self.ler_objeto()
            if dados is None:
                return
            titulo = dados.get("titulo")
            if not isinstance(titulo, str) or not 1 <= len(titulo.strip()) <= 80 or "\0" in titulo:
                self.erro(400, "Informe um título de 1 a 80 caracteres.")
                return
            titulo = titulo.strip()
            with closing(conectar()) as conexao, conexao:
                cursor = conexao.execute("INSERT INTO tarefas (titulo) VALUES (?)", (titulo,))
                numero = cursor.lastrowid
            self.json(201, tarefa((numero, titulo, 0)), f"{API}/{numero}")

        def do_PATCH(self):
            numero = self.obter_id()
            if numero is None:
                self.erro(404, "Rota não encontrada.")
                return
            dados = self.ler_objeto()
            if dados is None:
                return
            concluida = dados.get("concluida")
            if type(concluida) is not bool:
                self.erro(400, "O campo concluida deve ser true ou false.")
                return
            with closing(conectar()) as conexao, conexao:
                cursor = conexao.execute(
                    "UPDATE tarefas SET concluida = ? WHERE id = ?",
                    (concluida, numero),
                )
                linha = conexao.execute(f"SELECT {COLUNAS} FROM tarefas WHERE id = ?", (numero,)).fetchone() if cursor.rowcount else None
            if linha is None:
                self.erro(404, "Tarefa não encontrada.")
            else:
                self.json(200, tarefa(linha))

        def do_DELETE(self):
            numero = self.obter_id()
            if numero is None:
                self.erro(404, "Rota não encontrada.")
                return
            with closing(conectar()) as conexao, conexao:
                removidas = conexao.execute("DELETE FROM tarefas WHERE id = ?", (numero,)).rowcount
            if removidas:
                self.enviar(204, b"", None)
            else:
                self.erro(404, "Tarefa não encontrada.")

    return ThreadingHTTPServer(("127.0.0.1", porta), Painel)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--porta", type=int, default=8000)
    parser.add_argument("--db", type=Path, default=Path("estudos.db"))
    args = parser.parse_args()
    with criar_servidor(args.db, args.porta) as servidor:
        print(f"Painel disponível em http://127.0.0.1:{servidor.server_port}/")
        try:
            servidor.serve_forever()
        except KeyboardInterrupt:
            pass


if __name__ == "__main__":
    main()
