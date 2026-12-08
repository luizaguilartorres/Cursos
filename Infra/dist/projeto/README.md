# Infra Lab

Abra o terminal na pasta. Rode `python servidor.py` e visite `http://127.0.0.1:8080/health`. Veja também `/info`. Rode `python -m unittest -v` para os testes.

Para praticar com Docker, pare o servidor anterior, execute `docker compose up --build -d`, consulte a mesma URL, veja `docker compose logs servidor` e finalize com `docker compose down`.
