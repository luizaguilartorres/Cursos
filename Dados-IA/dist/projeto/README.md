# Quanto tempo leva uma lista de exercícios?

Prática de Python, SQL, automação e regressão com 48 observações fictícias. O modelo usa a quantidade de questões para estimar a duração. O resultado serve para entender avaliação de modelos.

## Execute

Extraia os arquivos na mesma pasta. Com Python 3.10 ou superior, execute no terminal:

```sh
python pipeline.py
python pipeline.py --teste 35 --prever 22 --saida teste-35
python -m unittest -v
```

No Windows, use `py` se `python` não estiver disponível. Em macOS ou Linux, tente `python3`.

- `estudos.db` guarda os registros numa tabela SQLite.
- `relatorio.json` traz os totais por faixa, a estimativa e os erros de teste.
- `previsoes.csv` mostra respostas reais e previstas nas linhas de teste.

O modelo de referência sempre usa a duração média do treino. A regressão aprende uma linha no treino. Compare os dois usando o erro absoluto médio (MAE) nas mesmas linhas de teste. Um MAE menor indica previsões mais próximas para essas observações. Não há instalação de bibliotecas externas.
