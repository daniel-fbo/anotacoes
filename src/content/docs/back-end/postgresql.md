---
title: PostgreSQL
---

## psql

| Comando                                  | O que faz | Quando usar |
| ---------------------------------------- | --------- | ----------- |
| `psql -h <host> -U <usuario> -d <banco>` |           |             |
| `\l`                                     |           |             |
| `\c <banco>`                             |           |             |
| `\dt`                                    |           |             |
| `\d <tabela>`                            |           |             |
| `\du`                                    |           |             |
| `\x`                                     |           |             |
| `\timing`                                |           |             |
| `\i <arquivo>`                           |           |             |
| `\q`                                     |           |             |

## Backup

| Comando       | O que faz | Quando usar |
| ------------- | --------- | ----------- |
| `pg_dump`     |           |             |
| `pg_dump -Fc` |           |             |
| `pg_restore`  |           |             |

## Tipos

| Tipo                                  | Quando usar | Prós | Contras |
| ------------------------------------- | ----------- | ---- | ------- |
| `bigint generated always as identity` |             |      |         |
| `uuid`                                |             |      |         |
| `text`                                |             |      |         |
| `varchar(n)`                          |             |      |         |
| `numeric(p, s)`                       |             |      |         |
| `timestamptz`                         |             |      |         |
| `jsonb`                               |             |      |         |

## Índices

| Índice   | Quando usar | Prós | Contras |
| -------- | ----------- | ---- | ------- |
| B-tree   |             |      |         |
| Hash     |             |      |         |
| GIN      |             |      |         |
| GiST     |             |      |         |
| BRIN     |             |      |         |
| Parcial  |             |      |         |
| Composto |             |      |         |

## Desempenho

| Comando                     | O que faz | Quando usar |
| --------------------------- | --------- | ----------- |
| `EXPLAIN`                   |           |             |
| `EXPLAIN ANALYZE`           |           |             |
| `VACUUM`                    |           |             |
| `ANALYZE`                   |           |             |
| `CREATE INDEX CONCURRENTLY` |           |             |

## Níveis de isolamento

| Nível           | Quando usar | Prós | Contras |
| --------------- | ----------- | ---- | ------- |
| Read Committed  |             |      |         |
| Repeatable Read |             |      |         |
| Serializable    |             |      |         |

## Próprio do PostgreSQL

| Sintaxe                  | O que faz | Quando usar |
| ------------------------ | --------- | ----------- |
| `ON CONFLICT`            |           |             |
| `RETURNING`              |           |             |
| `FOR UPDATE SKIP LOCKED` |           |             |
| `DISTINCT ON`            |           |             |

## Conceitos

| Conceito | O que é | Quando usar |
| -------- | ------- | ----------- |
| MVCC     |         |             |
| WAL      |         |             |
| Schema   |         |             |
| Deadlock |         |             |
