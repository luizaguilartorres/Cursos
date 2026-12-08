import json
import os
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import urlsplit


class Servidor(BaseHTTPRequestHandler):
    def do_GET(self):
        rota = urlsplit(self.path).path
        dados = {
            "/health": (200, {"status": "ok"}),
            "/info": (200, {"servico": "infra-lab", "ambiente": "pratica-local"}),
        }
        status, valor = dados.get(rota, (404, {"erro": "Rota não encontrada"}))
        corpo = json.dumps(valor, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(corpo)))
        self.end_headers()
        self.wfile.write(corpo)


if __name__ == "__main__":
    host = os.environ.get("LAB_HOST", "127.0.0.1")
    porta = int(os.environ.get("LAB_PORT", "8080"))
    with ThreadingHTTPServer((host, porta), Servidor) as servidor:
        print(f"Laboratório na porta {porta}", flush=True)
        try:
            servidor.serve_forever()
        except KeyboardInterrupt:
            pass
