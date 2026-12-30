---
title: Flyway
---

## Comandos

| Comando    | O que faz | Quando usar |
| ---------- | --------- | ----------- |
| `migrate`  |           |             |
| `info`     |           |             |
| `validate` |           |             |
| `baseline` |           |             |
| `repair`   |           |             |
| `clean`    |           |             |

## Nomes de migração

| Arquivo             | O que faz | Quando usar |
| ------------------- | --------- | ----------- |
| `V1__descricao.sql` |           |             |
| `R__descricao.sql`  |           |             |

## Configuração no Spring

| Propriedade                         | O que faz | Quando usar |
| ----------------------------------- | --------- | ----------- |
| `spring.flyway.enabled`             |           |             |
| `spring.flyway.locations`           |           |             |
| `spring.flyway.baseline-on-migrate` |           |             |
| `spring.flyway.clean-disabled`      |           |             |

## Escolhas

| Opção                   | Quando usar | Prós | Contras |
| ----------------------- | ----------- | ---- | ------- |
| Migração versionada     |             |      |         |
| Migração repetível      |             |      |         |
| `ddl-auto` do Hibernate |             |      |         |

## Conceitos

| Conceito                | O que é | Quando usar |
| ----------------------- | ------- | ----------- |
| `flyway_schema_history` |         |             |
| Checksum                |         |             |
| Baseline                |         |             |
