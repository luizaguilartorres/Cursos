# Diário de estudos com Docker

Este projeto usa Docker Compose para conectar duas aplicações. O Nginx serve a página e encaminha caminhos com prefixo `/api/` para a API Python. O SQLite guarda as sessões no volume `estudos`.

## Rodar o projeto

Abra a pasta que contém o `compose.yaml` e execute:

```sh
docker compose config
docker compose up --build -d
docker compose ps
```

Abra [http://127.0.0.1:8082](http://127.0.0.1:8082). Registre `Docker` com 25 minutos e `Compose` com 35. Em um volume novo, a página mostra 60 minutos.

Confira a comunicação pelo navegador em [http://127.0.0.1:8082/api/saude](http://127.0.0.1:8082/api/saude) e acompanhe o processamento com `docker compose logs api`.

## Conferir a persistência

```sh
docker compose down
docker compose up -d
docker compose ps
```

Reabra a página e confira as sessões anteriores. O primeiro comando remove os contêineres e a rede do projeto. O volume nomeado continua disponível.

Se a porta 8082 já estiver ocupada, troque só o número antes de `:80` em `ports` do serviço `web`, por exemplo para `127.0.0.1:8083:80`, e use o novo endereço.
