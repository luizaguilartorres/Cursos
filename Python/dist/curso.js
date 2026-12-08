const course = [
  [
    "Primeiros passos",
    "Iniciante",
    "Instale o interpretador e escreva seus primeiros programas.",
    "⌘",
    [
      [
        "Seu primeiro arquivo Python",
        "O interpretador executa as instruções de um arquivo .py. Python usa indentação para agrupar trechos de código. Comece com Python 3.11 ou uma versão mais recente.",
        [
          "Instale Python e confira python --version no terminal. Se necessário, use py no Windows ou python3 no Linux e no macOS.",
          "Baixe o exemplo como exemplo.py e abra um terminal na pasta do arquivo.",
          "Execute python exemplo.py. Altere a mensagem, salve e execute novamente."
        ],
        "exemplo.py",
        "print(\"Olá, Python!\")\nprint(\"Meu primeiro programa.\")",
        "Acrescente uma terceira linha com o nome de um assunto que você quer estudar.",
        "Use outro print e coloque a mensagem entre aspas.",
        "Olá, Python!\nMeu primeiro programa."
      ],
      [
        "Variáveis, tipos e f-strings",
        "Variáveis dão nomes a valores. int guarda inteiros, float representa números com ponto flutuante, str guarda texto e bool guarda True ou False. Uma f-string insere valores onde aparecem chaves.",
        [
          "Identifique o tipo de nome, minutos e atingiu_meta.",
          "Compare / para dividir e // para a divisão arredondada para baixo.",
          "Troque os minutos e veja em que momento a meta é atingida."
        ],
        "exemplo.py",
        "nome = \"Ana\"\nminutos = 95\natingiu_meta = minutos >= 90\n\nprint(f\"{nome}: {minutos} min\")\nprint(f\"Blocos de 30 min: {minutos // 30}\")\nprint(f\"Minutos restantes: {minutos % 30}\")\nprint(atingiu_meta)",
        "Formate o total em horas com duas casas decimais.",
        "Use print(f'{minutos / 60:.2f} h'). Para 95 minutos, o resultado é 1.58 h.",
        "Ana: 95 min\nBlocos de 30 min: 3\nMinutos restantes: 5\nTrue"
      ],
      [
        "Entrada e conversão",
        "input lê texto do teclado. int converte uma string válida em um inteiro. strip limpa espaços nas extremidades de um texto.",
        [
          "Execute e digite Ana na primeira linha e 35 na segunda.",
          "Identifique em qual linha o conteúdo digitado vira um número.",
          "Teste com outro nome e compare a mensagem final."
        ],
        "exemplo.py",
        "print(\"Qual é seu nome?\")\nnome = input().strip()\nprint(\"Quantos minutos você estudou?\")\nminutos = int(input())\nprint(f\"{nome} estudou {minutos} minutos.\")",
        "O que acontece se você digitar trinta no lugar de 35?",
        "int gera ValueError. Na aula de exceções você vai aprender a tratar essa entrada.",
        "Qual é seu nome?\nQuantos minutos você estudou?\nAna estudou 35 minutos."
      ]
    ]
  ],
  [
    "Decisões, laços e funções",
    "Iniciante",
    "Transforme regras em condições e separe tarefas em funções.",
    "▤",
    [
      [
        "Condições com if, elif e else",
        "Uma comparação produz um booleano. if avalia a primeira regra. elif testa outra possibilidade e else cobre o restante. A indentação indica quais linhas pertencem a cada bloco.",
        [
          "Leia as condições na ordem de execução.",
          "Execute para 50 minutos e depois mude para 60.",
          "Teste zero e descubra qual bloco roda."
        ],
        "exemplo.py",
        "minutos = 50\nif minutos >= 60:\n    print(\"Meta atingida\")\nelif minutos > 0:\n    print(\"Em andamento\")\nelse:\n    print(\"Ainda não começou\")",
        "Inclua uma categoria Meta superada para 90 minutos ou mais.",
        "Teste minutos >= 90 primeiro. Caso contrário, minutos >= 60 capturaria 90 antes.",
        "Em andamento"
      ],
      [
        "Laços e acumuladores",
        "for percorre os elementos de uma coleção. while repete enquanto uma condição for verdadeira. Um acumulador guarda o resultado parcial de um cálculo.",
        [
          "Some as sessões manualmente antes de rodar.",
          "Observe como += incorpora uma nova duração.",
          "Acompanhe tentativas até atingir o limite de 3."
        ],
        "exemplo.py",
        "duracoes = [20, 15, 25]\ntotal = 0\nfor minutos in duracoes:\n    total += minutos\n\ntentativas = 0\nwhile tentativas < 3:\n    tentativas += 1\n\nprint(f\"Total: {total} minutos\")\nprint(f\"Tentativas: {tentativas}\")",
        "Acrescente uma sessão de 10 minutos à coleção. Qual é o novo total?",
        "Inclua 10 na lista de durações. O total passa a 70 minutos.",
        "Total: 60 minutos\nTentativas: 3"
      ],
      [
        "Funções, parâmetros e retorno",
        "Uma função recebe valores por parâmetros. return entrega um resultado. Separar cálculo e exibição permite reutilizar a mesma função com outros dados.",
        [
          "Localize o valor usado quando a lista está vazia.",
          "Observe que a função não imprime o resultado.",
          "Chame a função com uma lista de um único número."
        ],
        "exemplo.py",
        "def media(duracoes):\n    if not duracoes:\n        return 0\n    return sum(duracoes) / len(duracoes)\n\n\nprint(media([20, 35, 5]))\nprint(media([]))",
        "Escreva uma função meta_atingida(duracoes, meta) que devolva True ou False.",
        "Compare sum(duracoes) >= meta e devolva o resultado.",
        "20.0\n0"
      ]
    ]
  ],
  [
    "Coleções e transformação",
    "Intermediário",
    "Organize dados com listas, dicionários e conjuntos.",
    "◇",
    [
      [
        "Listas, tuplas e fatias",
        "Listas guardam sequências e permitem alterações. Tuplas agrupam valores numa sequência imutável. Fatias usam inicio:fim e deixam de fora a posição final.",
        [
          "Identifique os componentes de cada tupla.",
          "Acrescente uma sessão com append.",
          "Veja quais itens entram na fatia [:2]."
        ],
        "exemplo.py",
        "sessoes = [(\"Python\", 25), (\"Git\", 15)]\nsessoes.append((\"SQL\", 20))\n\nfor materia, minutos in sessoes[:2]:\n    print(f\"{materia}: {minutos} min\")\n\nprint(f\"Sessões: {len(sessoes)}\")",
        "Mostre as duas últimas sessões em vez das primeiras.",
        "Use sessoes[-2:] para começar na segunda posição a partir do fim.",
        "Python: 25 min\nGit: 15 min\nSessões: 3"
      ],
      [
        "Dicionários e conjuntos",
        "Um dicionário associa chaves a valores. get aceita um valor padrão para chaves ausentes. Um conjunto guarda valores únicos e permite verificar participação com in.",
        [
          "Acompanhe a soma de duas sessões de Python.",
          "Compare o resultado com o comprimento do conjunto.",
          "Consulte uma matéria ausente usando get."
        ],
        "exemplo.py",
        "sessoes = [(\"Python\", 25), (\"Git\", 15), (\"Python\", 10)]\ntotais = {}\nfor materia, minutos in sessoes:\n    totais[materia] = totais.get(materia, 0) + minutos\n\nmaterias = set(totais)\nprint(totais)\nprint(len(materias), \"SQL\" in materias)",
        "Como obter uma lista de matérias únicas em ordem alfabética?",
        "Use sorted(materias). A ordenação devolve uma lista.",
        "{'Python': 35, 'Git': 15}\n2 False"
      ],
      [
        "Compreensões e ordenação",
        "Uma compreensão cria uma coleção a partir de outra. sorted devolve uma nova lista ordenada. O argumento key define qual valor usar para comparar cada elemento.",
        [
          "Leia primeiro o filtro da compreensão.",
          "Veja como sorted usa os minutos em vez da matéria.",
          "Troque reverse=True por False e compare."
        ],
        "exemplo.py",
        "sessoes = [(\"Python\", 25), (\"Git\", 15), (\"SQL\", 40)]\nlongas = [(materia, minutos) for materia, minutos in sessoes if minutos >= 20]\npor_duracao = sorted(longas, key=lambda item: item[1], reverse=True)\n\nprint(por_duracao)\nprint(sessoes)",
        "Ordene por duração decrescente e use o nome como desempate crescente.",
        "Use key=lambda item: (-item[1], item[0]) e retire reverse=True.",
        "[('SQL', 40), ('Python', 25)]\n[('Python', 25), ('Git', 15), ('SQL', 40)]"
      ]
    ]
  ],
  [
    "Erros, arquivos e modelos",
    "Intermediário",
    "Valide dados e leia informações gravadas no disco.",
    "◎",
    [
      [
        "Exceções e validação",
        "try executa uma operação que pode falhar. except trata um tipo específico de erro. Você também pode usar raise para informar que uma regra foi violada.",
        [
          "Compare a falha de conversão de 'vinte' com a validação de '-5'.",
          "Troque a entrada por 1 e depois por 1440.",
          "Confira que o programa continua após tratar um valor inválido."
        ],
        "exemplo.py",
        "def ler_minutos(texto):\n    minutos = int(texto)\n    if not 1 <= minutos <= 1440:\n        raise ValueError(\"Informe de 1 a 1440 minutos.\")\n    return minutos\n\n\nfor texto in (\"25\", \"vinte\", \"-5\"):\n    try:\n        print(f\"Sessão de {ler_minutos(texto)} minutos\")\n    except ValueError:\n        print(\"Duração inválida:\", texto)",
        "Aceite apenas sessões de até 180 minutos e teste 180 e 181.",
        "Troque o limite por 180 e ajuste a mensagem da exceção.",
        "Sessão de 25 minutos\nDuração inválida: vinte\nDuração inválida: -5"
      ],
      [
        "Arquivos, pathlib e JSON",
        "Path representa caminhos. A biblioteca json converte estruturas simples, como listas e dicionários, para texto JSON. Use UTF-8 para guardar caracteres com acento.",
        [
          "Observe a conversão de lista em texto com json.dumps.",
          "Execute e confira como loads devolve dados Python.",
          "Note que a pasta temporária é removida ao sair do bloco with."
        ],
        "exemplo.py",
        "import json\nfrom pathlib import Path\nfrom tempfile import TemporaryDirectory\n\nsessoes = [{\"materia\": \"Lógica\", \"minutos\": 30}]\nwith TemporaryDirectory() as pasta:\n    caminho = Path(pasta) / \"exemplo.json\"\n    caminho.write_text(json.dumps(sessoes, ensure_ascii=False), encoding=\"utf-8\")\n    carregadas = json.loads(caminho.read_text(encoding=\"utf-8\"))\n\nprint(carregadas[0][\"materia\"], carregadas[0][\"minutos\"])",
        "Grave duas sessões e some os minutos que foram lidos do arquivo.",
        "Use sum(sessao['minutos'] for sessao in carregadas).",
        "Lógica 30"
      ],
      [
        "Classes, dataclasses e tipos",
        "Uma classe reúne estado e métodos. dataclass cria operações comuns, como o construtor. Anotações de tipo ajudam a entender o código, mas regras de validação ainda precisam ser escritas.",
        [
          "Identifique os campos materia e minutos.",
          "Observe como frozen=True impede reatribuir diretamente os campos.",
          "Crie outra sessão e compare o resultado de rotulo()."
        ],
        "exemplo.py",
        "from dataclasses import dataclass\n\n\n@dataclass(frozen=True)\nclass Sessao:\n    materia: str\n    minutos: int\n\n    def rotulo(self) -> str:\n        return f\"{self.materia}: {self.minutos} min\"\n\n\nleitura = Sessao(\"Python\", 25)\nprint(leitura.rotulo())",
        "Adicione validação para rejeitar minutos menores que 1.",
        "Implemente __post_init__ e use raise ValueError quando o limite não for cumprido.",
        "Python: 25 min"
      ]
    ]
  ],
  [
    "Organização, CLI e testes",
    "Avançado",
    "Estruture programas reutilizáveis e automatize verificações.",
    "⇄",
    [
      [
        "Módulos, imports e ambiente virtual",
        "Um módulo é um arquivo .py que pode ser importado. O bloco if __name__ == '__main__' executa quando o arquivo é chamado como programa. Um ambiente virtual separa as dependências de cada projeto.",
        [
          "Crie um ambiente com python -m venv .venv na pasta de prática.",
          "No PowerShell, rode .\\.venv\\Scripts\\python.exe exemplo.py. No macOS ou Linux, use .venv/bin/python exemplo.py.",
          "Compare executar o arquivo com importá-lo em outro script na mesma pasta usando import exemplo."
        ],
        "exemplo.py",
        "from math import ceil\n\n\ndef blocos(minutos: int, tamanho: int = 30) -> int:\n    return ceil(minutos / tamanho)\n\n\nif __name__ == \"__main__\":\n    print(blocos(65))",
        "Como reutilizar blocos em outro arquivo chamado rotina.py?",
        "Use from exemplo import blocos e chame blocos(65). O print protegido pelo if não roda na importação.",
        "3"
      ],
      [
        "Comandos de terminal com argparse",
        "argparse descreve os argumentos que o programa aceita e cria instruções de ajuda. Um argumento pode declarar seu tipo. Uma opção com -- nome permite configurar o comportamento.",
        [
          "Execute python exemplo.py para ver o valor padrão.",
          "Execute python exemplo.py --minutos 45 para passar outro valor.",
          "Rode python exemplo.py --help e localize a opção gerada."
        ],
        "exemplo.py",
        "import argparse\n\nparser = argparse.ArgumentParser(description=\"Mostra a duração de uma sessão.\")\nparser.add_argument(\"--minutos\", type=int, default=25)\nargs = parser.parse_args()\nprint(f\"Sessão: {args.minutos} min\")",
        "Experimente --minutos abc. Onde a entrada é recusada?",
        "argparse tenta a conversão para int antes do print e mostra uma mensagem de uso.",
        "Sessão: 25 min"
      ],
      [
        "Escreva testes com unittest",
        "TestCase reúne testes de uma regra. Métodos test_ são descobertos automaticamente. assertEqual compara o valor produzido com o esperado. assertRaises verifica que uma exceção ocorre.",
        [
          "Rode o exemplo com python exemplo.py.",
          "Troque o retorno de soma para uma expressão incorreta e observe o teste falhar.",
          "Reponha a implementação e adicione um caso de lista vazia."
        ],
        "exemplo.py",
        "import unittest\n\n\ndef soma(duracoes):\n    return sum(duracoes)\n\n\nclass TesteSoma(unittest.TestCase):\n    def test_total(self):\n        self.assertEqual(soma([20, 15]), 35)\n\n\nif __name__ == \"__main__\":\n    unittest.main()",
        "Como testar se soma([]) devolve zero?",
        "Crie def test_lista_vazia(self): e use self.assertEqual(soma([]), 0).",
        "Ran 1 test\n\nOK"
      ]
    ]
  ],
  [
    "Projeto final",
    "Avançado",
    "Crie um diário de estudos que registra, lista e resume sessões.",
    "▱",
    [
      [
        "Modele as sessões e os totais",
        "Defina quais informações entram, como elas são guardadas e como serão exibidas. O relatório soma sessões por matéria. As operações do terminal ficam separadas do cálculo.",
        [
          "Identifique os três campos que descrevem cada sessão.",
          "Some manualmente os minutos de Python.",
          "Acrescente uma sessão de SQL e confira o relatório."
        ],
        "exemplo.py",
        "sessoes = [\n    {\"data\": \"2026-12-08\", \"materia\": \"Python\", \"minutos\": 25},\n    {\"data\": \"2026-12-08\", \"materia\": \"Git\", \"minutos\": 15},\n    {\"data\": \"2026-12-09\", \"materia\": \"Python\", \"minutos\": 20},\n]\n\ntotal = {}\nfor sessao in sessoes:\n    materia = sessao[\"materia\"]\n    total[materia] = total.get(materia, 0) + sessao[\"minutos\"]\n\nfor materia, minutos in sorted(total.items()):\n    print(f\"{materia}: {minutos} min\")",
        "Adicione um total geral ao fim da saída.",
        "Use sum(total.values()). A lista original soma 60 minutos.",
        "Git: 15 min\nPython: 45 min"
      ],
      [
        "Execute o diário no terminal",
        "O diário usa subcomandos para registrar, listar e resumir. O programa grava em estudos.json. Você pode usar --arquivo antes do subcomando para escolher outro arquivo na mesma pasta.",
        [
          "Baixe diario.py e execute python diario.py --help na pasta do arquivo.",
          "Registre com python diario.py registrar Python 25 --data 2026-12-08.",
          "Rode python diario.py listar e python diario.py resumo. Execute novamente e confirme que a sessão permanece no arquivo."
        ],
        "diario.py",
        "from __future__ import annotations\n\nimport argparse\nimport json\nimport os\nfrom collections.abc import Iterable, Sequence\nfrom dataclasses import dataclass\nfrom datetime import date\nfrom pathlib import Path\nfrom tempfile import NamedTemporaryFile\n\n\n@dataclass(frozen=True)\nclass Sessao:\n    dia: date\n    materia: str\n    minutos: int\n\n    def __post_init__(self) -> None:\n        if type(self.dia) is not date:\n            raise ValueError(\"Informe uma data válida.\")\n        if not isinstance(self.materia, str) or not self.materia.strip():\n            raise ValueError(\"Informe o nome da matéria.\")\n        if type(self.minutos) is not int or not 1 <= self.minutos <= 1440:\n            raise ValueError(\"Os minutos devem ser um inteiro de 1 a 1440.\")\n        object.__setattr__(self, \"materia\", self.materia.strip())\n\n    def para_json(self) -> dict[str, str | int]:\n        return {\"data\": self.dia.isoformat(), \"materia\": self.materia, \"minutos\": self.minutos}\n\n\ndef ler_data(texto: str) -> date:\n    if not isinstance(texto, str):\n        raise ValueError(\"Use uma data no formato AAAA-MM-DD.\")\n    dia = date.fromisoformat(texto)\n    if dia.isoformat() != texto:\n        raise ValueError(\"Use uma data no formato AAAA-MM-DD.\")\n    return dia\n\n\ndef carregar(caminho: Path) -> list[Sessao]:\n    try:\n        texto = caminho.read_text(encoding=\"utf-8\")\n    except FileNotFoundError:\n        return []\n\n    dados = json.loads(texto)\n    if not isinstance(dados, list):\n        raise ValueError(\"O diário precisa conter uma lista de sessões.\")\n    sessoes = []\n    for numero, registro in enumerate(dados, start=1):\n        try:\n            sessoes.append(Sessao(\n                ler_data(registro[\"data\"]), registro[\"materia\"], registro[\"minutos\"],\n            ))\n        except (KeyError, TypeError, ValueError) as erro:\n            raise ValueError(f\"Sessão {numero} inválida no arquivo {caminho.name}.\") from erro\n    return sessoes\n\n\ndef salvar(caminho: Path, sessoes: Iterable[Sessao]) -> None:\n    registros = [sessao.para_json() for sessao in sessoes]\n    temporario: Path | None = None\n    try:\n        with NamedTemporaryFile(\n            mode=\"w\", encoding=\"utf-8\", dir=caminho.parent, delete=False\n        ) as arquivo:\n            temporario = Path(arquivo.name)\n            json.dump(registros, arquivo, ensure_ascii=False, indent=2)\n            arquivo.write(\"\\n\")\n        os.replace(temporario, caminho)\n    finally:\n        if temporario is not None:\n            temporario.unlink(missing_ok=True)\n\n\ndef totais_por_materia(sessoes: Iterable[Sessao]) -> dict[str, int]:\n    totais: dict[str, int] = {}\n    for sessao in sessoes:\n        totais[sessao.materia] = totais.get(sessao.materia, 0) + sessao.minutos\n    return totais\n\n\ndef main(argv: Sequence[str] | None = None) -> int:\n    parser = argparse.ArgumentParser(description=\"Registre e resuma sessões de estudo.\")\n    parser.add_argument(\"--arquivo\", type=Path, default=Path(\"estudos.json\"))\n    comandos = parser.add_subparsers(dest=\"comando\", required=True)\n    registrar = comandos.add_parser(\"registrar\", help=\"Adiciona uma sessão\")\n    registrar.add_argument(\"materia\")\n    registrar.add_argument(\"minutos\", type=int)\n    registrar.add_argument(\"--data\", default=date.today().isoformat())\n    comandos.add_parser(\"listar\", help=\"Mostra sessões por data\")\n    comandos.add_parser(\"resumo\", help=\"Mostra tempo por matéria\")\n    args = parser.parse_args(argv)\n\n    try:\n        sessoes = carregar(args.arquivo)\n\n        if args.comando == \"registrar\":\n            sessao = Sessao(ler_data(args.data), args.materia, args.minutos)\n            salvar(args.arquivo, [*sessoes, sessao])\n            print(f\"Registrado: {sessao.materia} · {sessao.minutos} min\")\n        elif args.comando == \"listar\":\n            if not sessoes:\n                print(\"Nenhuma sessão registrada.\")\n            for sessao in sorted(sessoes, key=lambda item: item.dia):\n                print(f\"{sessao.dia.isoformat()} · {sessao.materia} · {sessao.minutos} min\")\n        else:\n            totais = totais_por_materia(sessoes)\n            for nome, minutos in sorted(totais.items(), key=lambda item: (-item[1], item[0])):\n                print(f\"{nome}: {minutos} min\")\n            print(f\"Total: {sum(totais.values())} min\")\n    except (OSError, ValueError) as erro:\n        parser.exit(1, f\"Erro: {erro}\\n\")\n    return 0\n\n\nif __name__ == \"__main__\":\n    raise SystemExit(main())",
        "Registre uma segunda sessão de Python com 15 minutos. Quanto o resumo deve mostrar?",
        "Se as duas sessões forem as únicas no arquivo, o resumo mostra Python: 40 min e Total: 40 min.",
        "2026-12-08 · Python · 25 min"
      ],
      [
        "Teste o diário e amplie o relatório",
        "Os testes verificam o agrupamento por matéria, a validação de duração e a leitura do arquivo depois da gravação. O teste de persistência usa um arquivo separado.",
        [
          "Baixe test_diario.py na mesma pasta de diario.py.",
          "Execute python -m unittest -v test_diario.",
          "Adicione um caso de data inválida e rode de novo para verificar a mudança."
        ],
        "test_diario.py",
        "import unittest\nfrom datetime import date\nfrom pathlib import Path\nfrom tempfile import TemporaryDirectory\n\nfrom diario import Sessao, carregar, salvar, totais_por_materia\n\n\nclass TesteDiario(unittest.TestCase):\n    def test_totais_por_materia(self):\n        sessoes = [\n            Sessao(date(2026, 12, 8), \"Python\", 25),\n            Sessao(date(2026, 12, 8), \"Git\", 10),\n            Sessao(date(2026, 12, 9), \"Python\", 15),\n        ]\n        self.assertEqual(totais_por_materia(sessoes), {\"Python\": 40, \"Git\": 10})\n\n    def test_sessao_rejeita_minutos_invalidos(self):\n        with self.assertRaises(ValueError):\n            Sessao(date(2026, 12, 8), \"Python\", 0)\n\n    def test_arquivo_persiste_acento_e_data(self):\n        with TemporaryDirectory() as pasta:\n            caminho = Path(pasta) / \"estudos.json\"\n            self.assertEqual(carregar(caminho), [])\n            sessoes = [Sessao(date(2026, 12, 8), \"Lógica\", 30)]\n            salvar(caminho, sessoes)\n            self.assertEqual(carregar(caminho), sessoes)\n\n\nif __name__ == \"__main__\":\n    unittest.main()",
        "Acrescente uma verificação para garantir que uma matéria vazia é rejeitada.",
        "Use with self.assertRaises(ValueError): e tente criar Sessao(date(2026, 12, 8), ' ', 20).",
        "Ran 3 tests\n\nOK"
      ]
    ]
  ]
];
