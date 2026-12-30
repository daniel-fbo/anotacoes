---
title: Flyway
---

Flyway guarda as mudanças na estrutura do banco em arquivos SQL numerados, no mesmo repositório do código, e aplica em cada banco só as que ainda faltam. É para o banco o que o Git é para o código.

Sem isso, alguém sempre esquece um `ALTER TABLE` feito à mão, e a sua máquina, a do colega e a produção ficam diferentes. Com ele, um banco vazio chega ao estado atual com um comando.

## Comandos

| Comando | O que faz | Quando usar |
| --- | --- | --- |
| `migrate` | Aplica as migrações pendentes, em ordem. | O Spring Boot roda sozinho ao subir. |
| `info` | Mostra o que foi aplicado e o que falta. | Conferir o estado do banco. |
| `validate` | Compara os arquivos com o que foi aplicado. | Descobrir se alguém editou uma migração antiga. |
| `baseline` | Marca um banco existente como ponto de partida. | Adotar o Flyway em um banco que já tem tabelas. |
| `repair` | Remove registros de falha e realinha os checksums. | Migração falhou no meio, ou o arquivo mudou de propósito. |
| `clean` | **Apaga tudo no schema.** | Só em desenvolvimento; vem desativado. |

## Nomes de migração

| Arquivo | O que faz | Quando usar |
| --- | --- | --- |
| `V1__descricao.sql` | Migração versionada: roda uma vez. | Toda mudança de estrutura. São **dois** sublinhados. |
| `R__descricao.sql` | Repetível: roda de novo quando o arquivo muda, depois das versionadas. | Views, funções e outros objetos que se recriam por inteiro. |

Migração aplicada não se edita: crie outra.

## Configuração no Spring

| Propriedade | O que faz | Quando usar |
| --- | --- | --- |
| `spring.flyway.enabled` | Liga ou desliga o Flyway. | Desligar em um teste que não usa banco. |
| `spring.flyway.locations` | Pastas das migrações; o padrão é `classpath:db/migration`. | Acrescentar uma pasta só com dados de desenvolvimento. |
| `spring.flyway.baseline-on-migrate` | Faz o baseline sozinho em banco com tabelas e sem histórico. | Só na adoção: ligado sempre, esconde uma conexão com o banco errado. |
| `spring.flyway.clean-disabled` | Bloqueia o `clean`. | Deixe `true` em produção. |

## Escolhas

| Opção | Quando usar | Prós | Contras |
| --- | --- | --- | --- |
| Migração versionada | Tabelas, colunas e índices. | História clara; todo banco chega ao mesmo estado. | Para corrigir, só com outra migração. |
| Migração repetível | Views e funções. | Um arquivo por objeto, fácil de comparar. | Precisa poder rodar de novo: `CREATE OR REPLACE`. |
| `ddl-auto` do Hibernate | Protótipo descartável. | Nenhum SQL para escrever. | `update` não renomeia nem remove; em produção use `validate`. |

## Conceitos

| Conceito | O que é | Quando usar |
| --- | --- | --- |
| `flyway_schema_history` | Tabela com cada migração aplicada, data e resultado. | Consulte ao investigar uma falha. Não edite à mão. |
| Checksum | Número calculado do conteúdo do arquivo. | "Checksum mismatch": o arquivo mudou depois de aplicado. |
| Baseline | Versão a partir da qual o Flyway assume o banco. | As migrações até ela são ignoradas. |
