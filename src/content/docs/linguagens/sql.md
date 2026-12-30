---
title: SQL
---

## Consultas

| Sintaxe | O que faz | Quando usar |
| --- | --- | --- |
| `SELECT` | Escolhe as colunas. | Liste as que usa; `*` só para explorar. |
| `WHERE` | Filtra linhas, antes de agrupar. | Nulo se testa com `IS NULL`, não com `=`. |
| `GROUP BY` | Junta linhas com os mesmos valores. | Com `COUNT`, `SUM`, `AVG`. |
| `HAVING` | Filtra grupos, depois de agrupar. | `HAVING COUNT(*) > 5`. |
| `ORDER BY` | Ordena o resultado. | Sem ele, a ordem não é garantida. |
| `LIMIT` e `OFFSET` | Quantas linhas trazer e pular. | Páginas iniciais; `OFFSET` alto é lento: filtre pela última chave. |
| `DISTINCT` | Remove linhas repetidas. | Se surgiu para "consertar" um `JOIN`, reveja o `JOIN`. |
| `UNION` | Junta resultados e tira os repetidos. | Listas que se sobrepõem. |
| `UNION ALL` | Junta sem tirar repetidos. | Padrão: mais rápido, se a repetição não importa ou não existe. |

Ordem em que o banco avalia: `FROM`, `WHERE`, `GROUP BY`, `HAVING`, `SELECT`, `ORDER BY`, `LIMIT`. Por isso o `WHERE` não enxerga um apelido criado no `SELECT`.

## Junções

| Junção | Quando usar | Prós | Contras |
| --- | --- | --- | --- |
| `INNER JOIN` | Só interessam os que têm par. | Direta e rápida. | Descarta em silêncio quem não tem par. |
| `LEFT JOIN` | Manter todos da esquerda: clientes sem pedidos também. | Nada da esquerda se perde. | Filtro da direita no `WHERE` vira `INNER`: ponha no `ON`. |
| `RIGHT JOIN` | Quase nunca. | O mesmo do `LEFT`, invertido. | Difícil de ler: troque a ordem das tabelas. |
| `FULL JOIN` | Comparar duas listas. | Mostra o que falta em cada lado. | Nulos dos dois lados para tratar. |
| `CROSS JOIN` | Todas as combinações. | Gera grades, como datas × produtos. | Multiplica as linhas. |

## Modificar dados

| Sintaxe | O que faz | Quando usar |
| --- | --- | --- |
| `INSERT` | Adiciona linhas. | Várias em um comando só é bem mais rápido. |
| `UPDATE` | Altera linhas. **Sem `WHERE`, altera todas.** | Teste antes com um `SELECT` igual. |
| `DELETE` | Apaga linhas. **Sem `WHERE`, apaga todas.** | Rode em transação e confira a contagem. |
| `TRUNCATE` | Esvazia a tabela inteira, muito rápido. | Limpar dados de teste. |

## Estrutura

| Sintaxe | O que faz | Quando usar |
| --- | --- | --- |
| `CREATE TABLE` | Cria a tabela. | Dentro de uma migração. |
| `ALTER TABLE` | Muda colunas e restrições. | Em tabela grande, cuidado com o tempo de trava. |
| `DROP TABLE` | Apaga a tabela e os dados. | Só com backup ou certeza. |
| `CREATE INDEX` | Cria um índice. | Colunas de `WHERE`, `JOIN` e `ORDER BY` em consultas frequentes. |
| `CREATE VIEW` | Dá nome a uma consulta. | Reaproveitar uma consulta; não guarda dados. |

## Restrições

| Restrição | O que faz | Quando usar |
| --- | --- | --- |
| `PRIMARY KEY` | Identifica a linha: única e não nula. | Toda tabela. |
| `FOREIGN KEY` | Exige que o valor exista na outra tabela. | Todo relacionamento; crie também um índice na coluna. |
| `UNIQUE` | Impede repetição. | E-mail, código. Validar só na aplicação não basta. |
| `NOT NULL` | Exige valor. | Padrão; permita nulo só com motivo. |
| `CHECK` | Exige uma condição. | `CHECK (preco >= 0)`. |
| `ON DELETE CASCADE` | Apaga os filhos junto com o pai. | O filho não existe sem o pai: itens de um pedido. |

## Avançado

| Sintaxe | O que faz | Quando usar |
| --- | --- | --- |
| `WITH` | Dá nome a uma etapa da consulta (CTE). | Consulta longa em partes; `RECURSIVE` para árvores. |
| `OVER (PARTITION BY)` | Calcula sobre um grupo sem juntar as linhas. | Total do grupo ao lado de cada linha. |
| `ROW_NUMBER()` | Numera as linhas de cada grupo. | O mais recente de cada um: filtre `= 1` por fora. |
| `EXISTS` | Testa se há ao menos uma linha. | "Clientes que têm pedido"; `NOT EXISTS` é seguro com nulos, `NOT IN` não. |
| `CASE` | Condição dentro da consulta. | Faixas e rótulos: `CASE WHEN nota >= 5 THEN ...`. |
| `COALESCE` | Primeiro valor não nulo. | Trocar nulo por zero em uma soma. |

## Transações

| Sintaxe | O que faz | Quando usar |
| --- | --- | --- |
| `BEGIN` | Abre a transação. | Várias mudanças que só valem juntas. |
| `COMMIT` | Confirma tudo. | Deu certo; mantenha a transação curta. |
| `ROLLBACK` | Desfaz tudo desde o `BEGIN`. | Erro, ou só um teste. |
| `SAVEPOINT` | Marca um ponto para voltar. | Desfazer uma parte sem perder o resto. |

## Escolhas

| Opção | Quando usar | Prós | Contras |
| --- | --- | --- | --- |
| Subconsulta | Um valor ou lista simples. | Curta, no próprio lugar. | Aninhada, fica difícil de ler. |
| CTE | Várias etapas ou uma etapa usada duas vezes. | Lê de cima para baixo. | Em alguns bancos, impede otimizações. |
| `JOIN` | Precisa de colunas das duas tabelas. | O banco otimiza bem. | Pode repetir linhas e inflar somas. |

## Conceitos

| Conceito | O que é | Quando usar |
| --- | --- | --- |
| ACID | Atomicidade, consistência, isolamento e durabilidade. | O que uma transação promete. |
| Normalização | Cada fato guardado em um só lugar. | Padrão; repita dados só com ganho medido. |
| Índice | Estrutura ordenada que evita ler a tabela toda. | Acelera a leitura, encarece a escrita. |
| Chave natural e substituta | Natural vem do mundo (CPF); substituta é gerada (`id`). | Prefira a gerada: dados do mundo mudam. |
