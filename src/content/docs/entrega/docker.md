---
title: Docker
description: Imagem e contêiner, Dockerfile, Compose, volumes, redes.
---

Docker empacota a aplicação com tudo de que ela precisa, do sistema de arquivos às bibliotecas, em uma **imagem**. Ao rodar, a imagem vira um **container**: um processo isolado, que se comporta igual na sua máquina e no servidor.

Também serve para desenvolver: um comando sobe o PostgreSQL na versão certa, sem instalar nada. O container é descartável, e o que precisa durar fica fora dele, em um volume.

## Imagens

| Comando | O que faz | Quando usar |
| --- | --- | --- |
| `docker build -t <nome> .` | Constrói a imagem a partir do `Dockerfile` da pasta. | Depois de mudar o código ou o `Dockerfile`. |
| `docker images` | Lista as imagens locais e o tamanho. | Ver o que ocupa espaço. |
| `docker pull <imagem>` | Baixa uma imagem. | Atualizar uma tag que já existe na máquina. |
| `docker push <imagem>` | Envia a imagem ao registry. | Publicar, em geral pela CI. |
| `docker tag <origem> <destino>` | Dá outro nome à mesma imagem. | Preparar para o push: `ghcr.io/<usuario>/<app>:1.0`. |
| `docker rmi <imagem>` | Remove uma imagem. | Limpar uma específica. |

## Containers

| Comando | O que faz | Quando usar |
| --- | --- | --- |
| `docker run` | Cria e inicia um container novo. | `-d` em segundo plano, `-p 8080:80` publica a porta (máquina:container). |
| `docker run --rm -it` | Roda interativo e apaga ao sair. | Testar algo rápido em um ambiente limpo. |
| `docker ps -a` | Lista containers, inclusive os parados. | O container sumiu: veja o código de saída. |
| `docker exec -it <container> sh` | Abre um terminal em um container em execução. | Investigar por dentro. |
| `docker logs -f <container>` | Mostra e acompanha a saída. | Primeiro passo quando algo não sobe. |
| `docker stop <container>` | Pede para encerrar e, após 10 s, força. | Parar sem perder o container. |
| `docker rm <container>` | Apaga o container e o que foi gravado nele. | Já parado e sem uso; volumes nomeados ficam. |
| `docker inspect <container>` | Mostra toda a configuração em JSON. | Conferir IP, montagens e variáveis. |

## Docker Compose

| Comando | O que faz | Quando usar |
| --- | --- | --- |
| `docker compose up -d` | Cria e sobe todos os serviços em segundo plano. | Subir banco e API para desenvolver. |
| `docker compose up --build` | Reconstrói as imagens antes de subir. | Mudou o código ou o `Dockerfile`. |
| `docker compose down` | Para e remove containers e redes. Mantém os volumes. | Encerrar o ambiente. |
| `docker compose down -v` | **Apaga também os volumes**, ou seja, os dados do banco. | Recomeçar do zero de propósito. |
| `docker compose logs -f` | Acompanha os logs; aceita o nome do serviço. | Ver a ordem dos erros entre serviços. |
| `docker compose exec <servico> sh` | Abre um terminal no serviço. | `exec db psql -U <usuario>` entra direto no banco. |

## Limpeza

| Comando | O que faz | Quando usar |
| --- | --- | --- |
| `docker system df` | Mostra quanto espaço cada tipo ocupa. | Antes de limpar. |
| `docker system prune` | Apaga containers parados, redes sem uso, imagens sem tag e cache. | Limpeza geral; com `-a`, vão todas as imagens sem uso. |
| `docker volume prune` | Apaga volumes anônimos sem uso; `-a` inclui os nomeados. | Sobras de testes. Cuidado com `-a`: pode ser um banco. |
| `docker builder prune` | Apaga o cache de build. | O cache cresceu demais; o próximo build será lento. |

## Dockerfile

| Instrução | O que faz | Quando usar |
| --- | --- | --- |
| `FROM` | Define a imagem base e abre um estágio. | Fixe a versão: `eclipse-temurin:21-jre`, não `latest`. |
| `WORKDIR` | Define a pasta das próximas instruções. | No lugar de `RUN cd`. |
| `COPY` | Copia arquivos do projeto para a imagem. | Copie primeiro o arquivo de dependências, para aproveitar o cache. |
| `RUN` | Executa um comando no build e grava uma camada. | Instalar pacotes; junte instalação e limpeza no mesmo `RUN`. |
| `ENV` | Variável que existe no build e no container. | Configuração com valor padrão. Nunca segredos. |
| `ARG` | Variável só do build, passada com `--build-arg`. | Versão a instalar. Fica no histórico: não serve para segredos. |
| `EXPOSE` | Documenta a porta. Não publica nada. | Informar quem usa; quem publica é o `-p`. |
| `USER` | Troca o usuário das próximas instruções e do container. | Não rodar a aplicação como root. |
| `ENTRYPOINT` | Programa fixo do container. | A imagem é um executável. |
| `CMD` | Comando padrão, ou argumentos do `ENTRYPOINT`; o `docker run` pode trocar. | Definir como a aplicação sobe. Use a forma `["java", "-jar", "app.jar"]`. |
| `HEALTHCHECK` | Testa de tempos em tempos se o container está saudável. | Outro serviço precisa esperar este (`condition: service_healthy`). |

## Exemplo

Dois estágios: o primeiro compila, o segundo só recebe o `.jar`. As dependências vêm antes do código para ficarem em cache.

```dockerfile
FROM eclipse-temurin:21-jdk AS build
WORKDIR /app
COPY .mvn .mvn
COPY mvnw pom.xml ./
RUN ./mvnw dependency:go-offline
COPY src src
RUN ./mvnw package -DskipTests

FROM eclipse-temurin:21-jre
WORKDIR /app
COPY --from=build /app/target/*.jar app.jar
USER 1000
CMD ["java", "-jar", "app.jar"]
```

```yaml
services:
  api:
    build: .
    ports: ["8080:8080"]
    environment:
      SPRING_DATASOURCE_URL: jdbc:postgresql://db:5432/loja
      SPRING_DATASOURCE_USERNAME: postgres
      SPRING_DATASOURCE_PASSWORD: ${DB_SENHA}
    depends_on:
      db: { condition: service_healthy }
  db:
    image: postgres:18
    environment:
      POSTGRES_DB: loja
      POSTGRES_PASSWORD: ${DB_SENHA}
    volumes: ["dados:/var/lib/postgresql"]
    healthcheck:
      test: pg_isready -U postgres
      interval: 5s
volumes:
  dados:
```

Crie também um `.dockerignore` com `target`, `node_modules`, `.git` e `.env`.

## Redes

<figura nome="docker" />

| Situação | O que fazer | Por quê |
| --- | --- | --- |
| Um serviço chama outro | Use o nome do serviço: `db:5432`. | O Compose cria a rede e o DNS dela. |
| `localhost` não funciona dentro do container | Troque pelo nome do serviço. | Ali, `localhost` é o próprio container. |
| Acessar algo da sua máquina | `host.docker.internal`; no Linux, exige `extra_hosts`. | A máquina não está na rede do Compose. |
| Banco que só a API usa | Não publique a porta. | Dentro da rede ela já é acessível. |
| Subiu, mas não responde de fora | A aplicação precisa escutar em `0.0.0.0`. | Em `127.0.0.1`, só o próprio container acessa. |

## Escolhas

| Opção | Quando usar | Prós | Contras |
| --- | --- | --- | --- |
| Volume nomeado | Dados que precisam durar, como um banco. | Gerido pelo Docker; sobrevive ao container. | Difícil de abrir direto na máquina. |
| Bind mount | Código em desenvolvimento. | Editou, o container já vê. | Depende do caminho da máquina; dá problema de permissão. |
| `tmpfs` | Dados temporários ou sensíveis. | Rápido: fica na memória. | Some ao parar o container; só no Linux. |
| `COPY` | Quase sempre. | Previsível. | Só copia arquivos locais ou de outro estágio. |
| `ADD` | Baixar de uma URL ou extrair um `.tar` local. | Faz os dois sozinho. | Comportamento implícito; confunde. |

## Conceitos

| Conceito | O que é | Quando usar |
| --- | --- | --- |
| Imagem | Pacote imutável com o sistema de arquivos e a configuração. | Uma imagem gera vários containers. |
| Container | Processo isolado criado de uma imagem. | Trate como descartável: dados ficam em volume. |
| Camada | Resultado de uma instrução, guardado em cache. | Ponha o que muda pouco no começo do `Dockerfile`. |
| Multi-stage build | Vários `FROM`: um compila, o outro só recebe o resultado. | Imagem final pequena, sem Maven nem código-fonte. |
| Registry | Servidor de imagens. | Docker Hub, GitHub Container Registry (`ghcr.io`). |
