from __future__ import annotations

import argparse
import json
import os
from collections.abc import Iterable, Sequence
from dataclasses import dataclass
from datetime import date
from pathlib import Path
from tempfile import NamedTemporaryFile


@dataclass(frozen=True)
class Sessao:
    dia: date
    materia: str
    minutos: int

    def __post_init__(self) -> None:
        if type(self.dia) is not date:
            raise ValueError("Informe uma data válida.")
        if not isinstance(self.materia, str) or not self.materia.strip():
            raise ValueError("Informe o nome da matéria.")
        if type(self.minutos) is not int or not 1 <= self.minutos <= 1440:
            raise ValueError("Os minutos devem ser um inteiro de 1 a 1440.")
        object.__setattr__(self, "materia", self.materia.strip())

    def para_json(self) -> dict[str, str | int]:
        return {"data": self.dia.isoformat(), "materia": self.materia, "minutos": self.minutos}


def ler_data(texto: str) -> date:
    if not isinstance(texto, str):
        raise ValueError("Use uma data no formato AAAA-MM-DD.")
    dia = date.fromisoformat(texto)
    if dia.isoformat() != texto:
        raise ValueError("Use uma data no formato AAAA-MM-DD.")
    return dia


def carregar(caminho: Path) -> list[Sessao]:
    try:
        texto = caminho.read_text(encoding="utf-8")
    except FileNotFoundError:
        return []

    dados = json.loads(texto)
    if not isinstance(dados, list):
        raise ValueError("O diário precisa conter uma lista de sessões.")
    sessoes = []
    for numero, registro in enumerate(dados, start=1):
        try:
            sessoes.append(Sessao(
                ler_data(registro["data"]), registro["materia"], registro["minutos"],
            ))
        except (KeyError, TypeError, ValueError) as erro:
            raise ValueError(f"Sessão {numero} inválida no arquivo {caminho.name}.") from erro
    return sessoes


def salvar(caminho: Path, sessoes: Iterable[Sessao]) -> None:
    registros = [sessao.para_json() for sessao in sessoes]
    temporario: Path | None = None
    try:
        with NamedTemporaryFile(
            mode="w", encoding="utf-8", dir=caminho.parent, delete=False
        ) as arquivo:
            temporario = Path(arquivo.name)
            json.dump(registros, arquivo, ensure_ascii=False, indent=2)
            arquivo.write("\n")
        os.replace(temporario, caminho)
    finally:
        if temporario is not None:
            temporario.unlink(missing_ok=True)


def totais_por_materia(sessoes: Iterable[Sessao]) -> dict[str, int]:
    totais: dict[str, int] = {}
    for sessao in sessoes:
        totais[sessao.materia] = totais.get(sessao.materia, 0) + sessao.minutos
    return totais


def main(argv: Sequence[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Registre e resuma sessões de estudo.")
    parser.add_argument("--arquivo", type=Path, default=Path("estudos.json"))
    comandos = parser.add_subparsers(dest="comando", required=True)
    registrar = comandos.add_parser("registrar", help="Adiciona uma sessão")
    registrar.add_argument("materia")
    registrar.add_argument("minutos", type=int)
    registrar.add_argument("--data", default=date.today().isoformat())
    comandos.add_parser("listar", help="Mostra sessões por data")
    comandos.add_parser("resumo", help="Mostra tempo por matéria")
    args = parser.parse_args(argv)

    try:
        sessoes = carregar(args.arquivo)

        if args.comando == "registrar":
            sessao = Sessao(ler_data(args.data), args.materia, args.minutos)
            salvar(args.arquivo, [*sessoes, sessao])
            print(f"Registrado: {sessao.materia} · {sessao.minutos} min")
        elif args.comando == "listar":
            if not sessoes:
                print("Nenhuma sessão registrada.")
            for sessao in sorted(sessoes, key=lambda item: item.dia):
                print(f"{sessao.dia.isoformat()} · {sessao.materia} · {sessao.minutos} min")
        else:
            totais = totais_por_materia(sessoes)
            for nome, minutos in sorted(totais.items(), key=lambda item: (-item[1], item[0])):
                print(f"{nome}: {minutos} min")
            print(f"Total: {sum(totais.values())} min")
    except (OSError, ValueError) as erro:
        parser.exit(1, f"Erro: {erro}\n")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
