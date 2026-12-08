import csv
import json
import sqlite3
import tempfile
import unittest
from contextlib import closing
from pathlib import Path

from pipeline import PASTA, dividir, executar, importar, mae


class TestePipeline(unittest.TestCase):
    def test_divisao_e_mae(self):
        treino, teste = dividir(importar(PASTA / "listas.csv"))
        self.assertEqual((len(treino), len(teste)), (36, 12))
        self.assertTrue({x.id for x in treino}.isdisjoint(x.id for x in teste))
        self.assertAlmostEqual(mae([10, 20], [8, 24]), 3)

    def test_pipeline_e_repeticao(self):
        with tempfile.TemporaryDirectory() as pasta:
            saida = Path(pasta)
            primeiro = executar(PASTA / "listas.csv", saida)
            self.assertEqual(executar(PASTA / "listas.csv", saida), primeiro)
            self.assertLess(primeiro["mae_regressao"], primeiro["mae_media"])
            with closing(sqlite3.connect(saida / "estudos.db")) as db:
                self.assertEqual(db.execute("SELECT COUNT(*) FROM listas").fetchone()[0], 48)
            self.assertEqual(json.loads((saida / "relatorio.json").read_text(encoding="utf-8")), primeiro)
            with (saida / "previsoes.csv").open(encoding="utf-8", newline="") as arquivo:
                self.assertEqual(len(list(csv.DictReader(arquivo))), 12)

    def test_entrada_invalida(self):
        with tempfile.TemporaryDirectory() as pasta:
            csv_ruim = Path(pasta) / "entrada.csv"
            csv_ruim.write_text("id,questoes,minutos\n1,8,nan\n", encoding="utf-8")
            with self.assertRaisesRegex(ValueError, "Linha 2"):
                importar(csv_ruim)

