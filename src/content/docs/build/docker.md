---
title: Docker
---

## Imagens

| Comando                         | O que faz | Quando usar |
| ------------------------------- | --------- | ----------- |
| `docker build -t <nome> .`      |           |             |
| `docker images`                 |           |             |
| `docker pull <imagem>`          |           |             |
| `docker push <imagem>`          |           |             |
| `docker tag <origem> <destino>` |           |             |
| `docker rmi <imagem>`           |           |             |

## Containers

| Comando                          | O que faz | Quando usar |
| -------------------------------- | --------- | ----------- |
| `docker run`                     |           |             |
| `docker run --rm -it`            |           |             |
| `docker ps -a`                   |           |             |
| `docker exec -it <container> sh` |           |             |
| `docker logs -f <container>`     |           |             |
| `docker stop <container>`        |           |             |
| `docker rm <container>`          |           |             |
| `docker inspect <container>`     |           |             |

## Docker Compose

| Comando                            | O que faz | Quando usar |
| ---------------------------------- | --------- | ----------- |
| `docker compose up -d`             |           |             |
| `docker compose up --build`        |           |             |
| `docker compose down`              |           |             |
| `docker compose down -v`           |           |             |
| `docker compose logs -f`           |           |             |
| `docker compose exec <servico> sh` |           |             |

## Limpeza

| Comando                | O que faz | Quando usar |
| ---------------------- | --------- | ----------- |
| `docker system df`     |           |             |
| `docker system prune`  |           |             |
| `docker volume prune`  |           |             |
| `docker builder prune` |           |             |

## Dockerfile

| Instrução     | O que faz | Quando usar |
| ------------- | --------- | ----------- |
| `FROM`        |           |             |
| `WORKDIR`     |           |             |
| `COPY`        |           |             |
| `RUN`         |           |             |
| `ENV`         |           |             |
| `ARG`         |           |             |
| `EXPOSE`      |           |             |
| `USER`        |           |             |
| `ENTRYPOINT`  |           |             |
| `CMD`         |           |             |
| `HEALTHCHECK` |           |             |

## Escolhas

| Opção          | Quando usar | Prós | Contras |
| -------------- | ----------- | ---- | ------- |
| Volume nomeado |             |      |         |
| Bind mount     |             |      |         |
| `tmpfs`        |             |      |         |
| `COPY`         |             |      |         |
| `ADD`          |             |      |         |

## Conceitos

| Conceito          | O que é | Quando usar |
| ----------------- | ------- | ----------- |
| Imagem            |         |             |
| Container         |         |             |
| Camada            |         |             |
| Multi-stage build |         |             |
| Rede bridge       |         |             |
| Registry          |         |             |
