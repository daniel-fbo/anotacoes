---
title: CI/CD
description: Pipeline, GitHub Actions, deploy, rollback.
---

CI, integração contínua, é conferir todo push com build e testes automáticos. CD, entrega contínua, é levar o que passou até a produção, também de forma automática. Juntas, formam o caminho do seu commit até o usuário.

A ideia é que publicar seja tão comum que ninguém precise se preparar. Mudança pequena e frequente é fácil de conferir e de desfazer; a que junta três meses de trabalho, não.

## Pipeline

<figura nome="pipeline" />

| Evite | Prefira | Por quê |
| --- | --- | --- |
| Um build para homologação e outro para produção | O mesmo artefato nos dois | O que foi testado é o que vai para o ar. |
| Pipeline de 30 minutos | Menos de 10: cache e etapas em paralelo | Ninguém espera, e os PRs se acumulam. |
| Conviver com o teste que falha às vezes | Corrigir ou tirar no mesmo dia | Logo todos ignoram o vermelho. |
| `main` quebrada até amanhã | Reverter agora, investigar depois | Trava todo mundo. |

## GitHub Actions

Um arquivo em `.github/workflows/`:

```yaml
name: CI
on:
  pull_request:
  push:
    branches: [main]
permissions:
  contents: read
jobs:
  testes:
    runs-on: ubuntu-latest
    timeout-minutes: 10
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-java@v6
        with:
          distribution: temurin
          java-version: 21
          cache: maven
      - run: ./mvnw --batch-mode verify
```

| Termo | O que é | Quando usar |
| --- | --- | --- |
| *Workflow* | O arquivo inteiro, disparado por um evento. | Um para CI, outro para deploy. |
| *Job* | Grupo de passos em uma máquina nova. Rodam em paralelo. | `needs: testes` faz um esperar o outro. |
| *Step* | Um comando (`run`) ou uma action pronta (`uses`). | Os passos de um job dividem a mesma pasta. |
| `secrets` | Valores cifrados, escondidos no log. | `${{ secrets.TOKEN }}`. Não chegam a PR vindo de fork. |
| `permissions` | O que o token do workflow pode fazer. | Comece só com leitura e acrescente o necessário. |
| `strategy.matrix` | Repete o job com valores diferentes. | Testar em Java 21 e 25. |
| `concurrency` | Impede duas execuções juntas. | Deploy: a segunda espera ou cancela a primeira. |
| `workflow_dispatch` | Botão para rodar à mão. | Publicar ou voltar versão. |

Action de terceiros roda com acesso ao seu código. Fora das oficiais, fixe pelo hash do commit em vez da tag.

## Deploy

| Opção | Quando usar | Prós | Contras |
| --- | --- | --- | --- |
| Parar e subir | Projeto pequeno, uso interno. | Simples; só uma versão no ar. | Fica fora por alguns segundos ou minutos. |
| Gradual (*rolling*) | Vários servidores. É o padrão do Kubernetes. | Sem parada. | As duas versões convivem: [cuidado com o banco](/anotacoes/construcao/banco-de-dados/#mudar-a-estrutura-sem-parar). |
| *Blue-green* | Precisa voltar na hora. | Dois ambientes; troca-se o tráfego de uma vez. | Custa o dobro durante a troca. |
| *Canary* | Muitos usuários e boas métricas. | Só 5% veem o erro. | Exige comparar números das duas versões. |
| *Feature flag* | Separar publicar de lançar. | Liga e desliga sem deploy. | Esquecidas, viram `if` para sempre: anote quando remover. |

Antes: migração compatível, variáveis novas criadas, alguém por perto. Depois: olhe erros e tempo de resposta por 15 minutos. Evite sexta à tarde.

## Rollback

Primeiro volte, depois investigue. Decida antes do deploy como voltar.

| Opção | Quando usar | Prós | Contras |
| --- | --- | --- | --- |
| Publicar a versão anterior | Quase sempre. | Rápido: o artefato já existe. | Exige guardar os antigos, com número de versão. |
| Desligar a *flag* | O problema está atrás de uma. | Segundos. | Só se houver a flag. |
| `git revert` | Deploy automático a partir da `main`. | Fica registrado. | Espera o pipeline inteiro. |
| Corrigir para a frente | O banco já mudou e não volta. | Às vezes é a única saída. | Correção feita com pressa. |

O código volta; **os dados, não**. Por isso não se apaga coluna no mesmo deploy que deixa de usá-la.
