import json
import tempfile
import unittest
from http.client import HTTPConnection
from pathlib import Path
from threading import Thread

from servidor import criar_servidor


class PainelTest(unittest.TestCase):
    def setUp(self):
        pasta = tempfile.TemporaryDirectory()
        self.addCleanup(pasta.cleanup)
        self.banco = Path(pasta.name) / "teste.db"
        self.iniciar()

    def iniciar(self):
        self.servidor = criar_servidor(self.banco, 0)
        self.thread = Thread(target=self.servidor.serve_forever, daemon=True)
        self.thread.start()

    def parar(self):
        self.servidor.shutdown()
        self.servidor.server_close()
        self.thread.join()

    def tearDown(self):
        self.parar()

    def chamar(self, metodo, caminho, dados=None):
        conexao = HTTPConnection("127.0.0.1", self.servidor.server_port, timeout=3)
        try:
            corpo = json.dumps(dados) if dados is not None else None
            conexao.request(metodo, caminho, corpo, {"Content-Type": "application/json"})
            resposta = conexao.getresponse()
            bruto = resposta.read()
            return resposta.status, resposta.getheader("Location"), bruto
        finally:
            conexao.close()

    def test_pagina_e_lista_vazia(self):
        status, _, html = self.chamar("GET", "/")
        self.assertEqual(status, 200)
        self.assertIn("Painel de estudos", html.decode())
        self.assertEqual(json.loads(self.chamar("GET", "/api/tarefas")[2]), {"tarefas": []})

    def test_fluxo_e_persistencia(self):
        status, rota, corpo = self.chamar("POST", "/api/tarefas", {"titulo": "Lógica"})
        self.assertEqual(status, 201)
        self.assertEqual(json.loads(corpo)["titulo"], "Lógica")
        self.assertEqual(self.chamar("GET", rota)[0], 200)
        status, _, corpo = self.chamar("PATCH", rota, {"concluida": True})
        self.assertEqual(status, 200)
        self.assertTrue(json.loads(corpo)["concluida"])
        self.parar()
        self.iniciar()
        self.assertTrue(json.loads(self.chamar("GET", rota)[2])["concluida"])
        self.assertEqual(self.chamar("DELETE", rota), (204, None, b""))
        self.assertEqual(self.chamar("GET", rota)[0], 404)

    def test_validacao(self):
        self.assertEqual(self.chamar("POST", "/api/tarefas", {"titulo": " "})[0], 400)
        self.assertEqual(self.chamar("PATCH", "/api/tarefas/999", {"concluida": True})[0], 404)
        self.assertEqual(self.chamar("DELETE", "/api/tarefas/999")[0], 404)
        self.assertEqual(json.loads(self.chamar("GET", "/api/tarefas")[2]), {"tarefas": []})

