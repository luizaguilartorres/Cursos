import json
import unittest
from http.client import HTTPConnection
from http.server import ThreadingHTTPServer
from threading import Thread

from servidor import Servidor


class TesteServidor(unittest.TestCase):
    def test_rotas(self):
        with ThreadingHTTPServer(("127.0.0.1", 0), Servidor) as servidor:
            thread = Thread(target=servidor.serve_forever, daemon=True)
            thread.start()
            try:
                for rota, status, campo in [("/health", 200, "status"), ("/info", 200, "servico"), ("/inexistente", 404, "erro")]:
                    conexao = HTTPConnection("127.0.0.1", servidor.server_port, timeout=3)
                    try:
                        conexao.request("GET", rota)
                        resposta = conexao.getresponse()
                        self.assertEqual(resposta.status, status)
                        self.assertIn(campo, json.loads(resposta.read()))
                    finally:
                        conexao.close()
            finally:
                servidor.shutdown()
                thread.join()
