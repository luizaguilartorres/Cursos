"""Pipeline didático de análise e regressão em dados fictícios."""
import argparse
import csv
import json
import math
import os
import sqlite3
from contextlib import closing
from dataclasses import dataclass
from pathlib import Path
from statistics import mean
from tempfile import NamedTemporaryFile

PASTA = Path(__file__).resolve().parent


@dataclass(frozen=True)
class Lista:
    id: int
    questoes: int
    minutos: float


def importar(arquivo: Path) -> list[Lista]:
    registros = []
    ids = set()
    with arquivo.open(encoding="utf-8-sig", newline="") as fonte:
        leitor = csv.DictReader(fonte)
        if leitor.fieldnames != ["id", "questoes", "minutos"]:
            raise ValueError("O CSV precisa ter as colunas id, questoes, minutos.")
        for linha in leitor:
            try:
                if set(linha) != {"id", "questoes", "minutos"}:
                    raise ValueError
                item = Lista(int(linha["id"]), int(linha["questoes"]), float(linha["minutos"]))
                if (item.id in ids or not 1 <= item.id < 2**63
                        or not 1 <= item.questoes <= 1000
                        or not math.isfinite(item.minutos) or not 0 < item.minutos <= 1440):
                    raise ValueError
            except (TypeError, ValueError) as erro:
                raise ValueError(f"Linha {leitor.line_num} inválida no CSV.") from erro
            registros.append(item)
            ids.add(item.id)
    if len(registros) < 10:
        raise ValueError("Use ao menos 10 registros válidos para a prática.")
    return registros


def dividir(registros, porcentagem_teste=25):
    if not 10 <= porcentagem_teste <= 50:
        raise ValueError("A parte de teste deve ficar entre 10% e 50%.")
    # Regra determinística para repetir a mesma divisão no laboratório do site.
    ordem = sorted(registros, key=lambda item: ((item.id * 37) % 101, item.id))
    corte = max(1, len(ordem) * porcentagem_teste // 100)
    return ordem[corte:], ordem[:corte]


def ajustar(treino):
    media_x = mean(item.questoes for item in treino)
    media_y = mean(item.minutos for item in treino)
    dispersao = sum((item.questoes - media_x) ** 2 for item in treino)
    if not dispersao:
        raise ValueError("O treino precisa de quantidades diferentes de questões.")
    inclinacao = sum(
        (item.questoes - media_x) * (item.minutos - media_y) for item in treino
    ) / dispersao
    intercepto = media_y - inclinacao * media_x
    return intercepto, inclinacao


def mae(reais, previstos):
    return mean(abs(real - previsto) for real, previsto in zip(reais, previstos, strict=True))


def preparar_banco(arquivo, registros):
    with closing(sqlite3.connect(arquivo)) as db, db:
        db.execute("""
            CREATE TABLE IF NOT EXISTS listas (
                id INTEGER PRIMARY KEY,
                questoes INTEGER NOT NULL CHECK (questoes BETWEEN 1 AND 1000),
                minutos REAL NOT NULL CHECK (minutos > 0 AND minutos <= 1440)
            )
        """)
        db.execute("DELETE FROM listas")
        db.executemany(
            "INSERT INTO listas VALUES (?, ?, ?)",
            ((item.id, item.questoes, item.minutos) for item in registros),
        )
        linhas = db.execute("""
            SELECT CASE WHEN questoes < 12 THEN 'até 11'
                        WHEN questoes < 22 THEN '12 a 21'
                        ELSE '22 ou mais' END AS faixa,
                   COUNT(*) AS total,
                   ROUND(AVG(minutos), 2) AS media_minutos
            FROM listas GROUP BY faixa ORDER BY MIN(questoes)
        """)
        return [{"faixa": faixa, "total": total, "media_minutos": media} for faixa, total, media in linhas]


def gravar_texto(caminho, escrever):
    temporario = None
    try:
        with NamedTemporaryFile(mode="w", encoding="utf-8", newline="", dir=caminho.parent, delete=False) as arquivo:
            temporario = Path(arquivo.name)
            escrever(arquivo)
        os.replace(temporario, caminho)
    finally:
        if temporario is not None:
            temporario.unlink(missing_ok=True)


def executar(entrada, saida, porcentagem_teste=25, prever=16):
    if not 1 <= prever <= 1000:
        raise ValueError("Informe uma quantidade de questões entre 1 e 1000.")
    nomes = ["estudos.db", "relatorio.json", "previsoes.csv"]
    destinos = [saida / nome for nome in nomes]
    if any(entrada.resolve() == caminho.resolve() for caminho in destinos):
        raise ValueError("O CSV de entrada precisa ficar separado dos arquivos gerados.")

    registros = importar(entrada)
    treino, teste = dividir(registros, porcentagem_teste)
    b, a = ajustar(treino)
    reais = [item.minutos for item in teste]
    previstos = [b + a * item.questoes for item in teste]
    referencia = mean(item.minutos for item in treino)
    saida.mkdir(parents=True, exist_ok=True)
    faixas = preparar_banco(destinos[0], registros)
    relatorio = {
        "registros": len(registros),
        "treino": len(treino),
        "teste": len(teste),
        "faixas_sql": faixas,
        "mae_media": round(mae(reais, [referencia] * len(teste)), 2),
        "mae_regressao": round(mae(reais, previstos), 2),
        "modelo": {"intercepto": round(b, 4), "minutos_por_questao": round(a, 4)},
        "previsao": {
            "questoes": prever,
            "minutos": round(b + a * prever, 1),
            "fora_do_intervalo_de_treino": not (
                min(item.questoes for item in treino) <= prever <= max(item.questoes for item in treino)
            ),
        },
    }

    def escrever_previsoes(arquivo):
        escritor = csv.writer(arquivo)
        escritor.writerow(["id", "questoes", "real", "previsto"])
        escritor.writerows(
            (item.id, item.questoes, item.minutos, round(valor, 2))
            for item, valor in zip(teste, previstos, strict=True)
        )

    gravar_texto(destinos[1], lambda arquivo: json.dump(relatorio, arquivo, ensure_ascii=False, indent=2))
    gravar_texto(destinos[2], escrever_previsoes)
    return relatorio


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--entrada", type=Path, default=PASTA / "listas.csv")
    parser.add_argument("--saida", type=Path, default=Path("saida"))
    parser.add_argument("--teste", type=int, default=25, help="Porcentagem reservada para teste.")
    parser.add_argument("--prever", type=int, default=16, help="Quantidade de questões para estimar.")
    args = parser.parse_args()
    try:
        resultado = executar(args.entrada, args.saida, args.teste, args.prever)
    except (OSError, ValueError, sqlite3.Error) as erro:
        parser.exit(1, f"Erro: {erro}\n")
    print(json.dumps(resultado, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
