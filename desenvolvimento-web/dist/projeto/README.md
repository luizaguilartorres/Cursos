# Painel de estudos

Projeto do curso Desenvolvimento Web. Use Python 3.10 ou superior. O projeto usa apenas a biblioteca padrão do Python.

1. Extraia os arquivos na mesma pasta.
2. Abra o terminal nessa pasta e execute `python servidor.py`. Se o comando não estiver disponível, tente `py servidor.py` no Windows ou `python3 servidor.py` no macOS e Linux.
3. Abra http://127.0.0.1:8000/. Cadastre, conclua, reabra e remova tarefas.
4. Pare o servidor com Ctrl+C e inicie de novo. As tarefas ficam em `estudos.db`.
5. Para os testes, execute `python -m unittest -v`.

Abrir `index.html` como arquivo inicia a demonstração com dados no navegador. Abrir pelo servidor inicia o modo conectado à API. Para mudar de porta, rode `python servidor.py --porta 8001` e abra a porta 8001 no navegador.

| Método | Rota | Resposta |
| --- | --- | --- |
| GET | /api/tarefas | 200 com a coleção |
| GET | /api/tarefas/{id} | 200 com uma tarefa |
| POST | /api/tarefas | 201 com a tarefa criada |
| PATCH | /api/tarefas/{id} | 200 com a tarefa alterada |
| DELETE | /api/tarefas/{id} | 204 sem corpo |

O POST recebe `{"titulo":"Praticar CSS"}`. O PATCH recebe `{"concluida":true}` ou `false`. O servidor roda apenas no seu computador para esta prática.
