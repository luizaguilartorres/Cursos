import json
import os
import sqlite3
from contextlib import closing
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import urlsplit


DB_PATH = os.environ.get("DB_PATH", "estudos.sqlite3")
MAX_BODY = 4096


def conectar():
    db = sqlite3.connect(DB_PATH)
    db.row_factory = sqlite3.Row
    return db


def preparar_banco():
    with closing(conectar()) as db:
        db.execute(
            """
            CREATE TABLE IF NOT EXISTS sessoes (
                id INTEGER PRIMARY KEY,
                materia TEXT NOT NULL,
                minutos INTEGER NOT NULL CHECK (minutos BETWEEN 1 AND 1440)
            )
            """
        )
        db.commit()


class DiarioHandler(BaseHTTPRequestHandler):
    def responder(self, status, dados):
        corpo = json.dumps(dados, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(corpo)))
        self.end_headers()
        self.wfile.write(corpo)

    def do_GET(self):
        rota = urlsplit(self.path).path
        if rota == "/saude":
            with closing(conectar()) as db:
                db.execute("SELECT id FROM sessoes LIMIT 1")
            self.responder(200, {"ok": True})
        elif rota == "/sessoes":
            with closing(conectar()) as db:
                linhas = db.execute("SELECT id, materia, minutos FROM sessoes ORDER BY id")
                sessoes = [dict(linha) for linha in linhas]
            self.responder(200, {"sessoes": sessoes, "total": sum(item["minutos"] for item in sessoes)})
        else:
            self.responder(404, {"erro": "Rota inexistente."})

    def do_POST(self):
        if urlsplit(self.path).path != "/sessoes":
            self.responder(404, {"erro": "Rota inexistente."})
            return

        try:
            tamanho = int(self.headers.get("Content-Length", "0"))
            if not 0 < tamanho <= MAX_BODY:
                self.responder(400, {"erro": "Envie um JSON com até 4096 bytes."})
                return
            dados = json.loads(self.rfile.read(tamanho))
        except (UnicodeDecodeError, ValueError):
            self.responder(400, {"erro": "JSON inválido."})
            return

        if not isinstance(dados, dict):
            self.responder(400, {"erro": "Envie um objeto JSON."})
            return
        materia = dados.get("materia")
        minutos = dados.get("minutos")
        if not isinstance(materia, str) or not 1 <= len(materia.strip()) <= 80:
            self.responder(400, {"erro": "Informe uma matéria com 1 a 80 caracteres."})
            return
        if type(minutos) is not int or not 1 <= minutos <= 1440:
            self.responder(400, {"erro": "Informe uma duração inteira de 1 a 1440 minutos."})
            return

        materia = materia.strip()
        with closing(conectar()) as db:
            cursor = db.execute("INSERT INTO sessoes (materia, minutos) VALUES (?, ?)", (materia, minutos))
            db.commit()
            identificador = cursor.lastrowid
        self.responder(201, {"id": identificador, "materia": materia, "minutos": minutos})


if __name__ == "__main__":
    preparar_banco()
    host = os.environ.get("HOST", "0.0.0.0")
    port = int(os.environ.get("PORT", "8000"))
    with ThreadingHTTPServer((host, port), DiarioHandler) as servidor:
        print(f"API ouvindo em {host}:{servidor.server_port}", flush=True)
        servidor.serve_forever()
