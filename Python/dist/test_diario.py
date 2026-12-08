import unittest
from datetime import date
from pathlib import Path
from tempfile import TemporaryDirectory

from diario import Sessao, carregar, salvar, totais_por_materia


class TesteDiario(unittest.TestCase):
    def test_totais_por_materia(self):
        sessoes = [
            Sessao(date(2026, 12, 8), "Python", 25),
            Sessao(date(2026, 12, 8), "Git", 10),
            Sessao(date(2026, 12, 9), "Python", 15),
        ]
        self.assertEqual(totais_por_materia(sessoes), {"Python": 40, "Git": 10})

    def test_sessao_rejeita_minutos_invalidos(self):
        with self.assertRaises(ValueError):
            Sessao(date(2026, 12, 8), "Python", 0)

    def test_arquivo_persiste_acento_e_data(self):
        with TemporaryDirectory() as pasta:
            caminho = Path(pasta) / "estudos.json"
            self.assertEqual(carregar(caminho), [])
            sessoes = [Sessao(date(2026, 12, 8), "Lógica", 30)]
            salvar(caminho, sessoes)
            self.assertEqual(carregar(caminho), sessoes)


if __name__ == "__main__":
    unittest.main()
