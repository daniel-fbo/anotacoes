---
title: SQL
---

SQL é a linguagem dos bancos relacionais: serve para buscar, gravar e mudar dados e para criar as tabelas. Você descreve **o que** quer, e o banco decide como buscar: quais índices usar, em que ordem juntar as tabelas.

Ela é quase igual em todos os bancos e pouco muda com os anos, então o que se aprende dura. Mesmo com um ORM gerando as consultas, é preciso ler SQL para entender por que uma tela ficou lenta ou por que um total veio dobrado.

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
| `INTERSECT` | Só o que está nos dois resultados. | Clientes que compraram em janeiro e em fevereiro. |
| `EXCEPT` | O que está no primeiro e não no segundo. | Conferir se duas consultas dão o mesmo resultado. |

Ordem em que o banco avalia: `FROM`, `WHERE`, `GROUP BY`, `HAVING`, `SELECT`, `ORDER BY`, `LIMIT`. Por isso o `WHERE` não enxerga um apelido criado no `SELECT`.

## Filtros

| Sintaxe | O que faz | Quando usar |
| --- | --- | --- |
| `IN (...)` | Aceita qualquer valor da lista. | No lugar de vários `OR` na mesma coluna. |
| `BETWEEN a AND b` | Intervalo que inclui as duas pontas. | Números. Em data com hora, perde quase todo o último dia. |
| `>= a AND < b` | Intervalo que exclui o fim. | Datas com hora: `>= '2026-01-01' AND < '2026-02-01'`. |
| `LIKE` | Compara com um padrão: `%` é qualquer trecho, `_` é um caractere. | Começo do texto: `LIKE 'Ana%'`. `'%ana'` não usa índice comum. |
| `IS NULL` | Testa se não há valor. | `= NULL` nunca é verdadeiro. |
| `IS DISTINCT FROM` | Diferente, tratando nulo como um valor comum. | Coluna que aceita nulo: `<>` ignora essas linhas. |

## Junções

<figura nome="joins" />

| Junção | Quando usar | Prós | Contras |
| --- | --- | --- | --- |
| `INNER JOIN` | Só interessam os que têm par. | Direta e rápida. | Descarta em silêncio quem não tem par. |
| `LEFT JOIN` | Manter todos da esquerda: clientes sem pedidos também. | Nada da esquerda se perde. | Filtro da direita no `WHERE` vira `INNER`: ponha no `ON`. |
| `RIGHT JOIN` | Quase nunca. | O mesmo do `LEFT`, invertido. | Difícil de ler: troque a ordem das tabelas. |
| `FULL JOIN` | Comparar duas listas. | Mostra o que falta em cada lado. | Nulos dos dois lados para tratar. |
| `CROSS JOIN` | Todas as combinações. | Gera grades, como datas × produtos. | Multiplica as linhas. |

## Agregação

| Sintaxe | O que faz | Quando usar |
| --- | --- | --- |
| `COUNT(*)` | Conta linhas. | Total de registros. |
| `COUNT(coluna)` | Conta só os valores não nulos. | Quantos preencheram o telefone. |
| `COUNT(DISTINCT coluna)` | Conta valores diferentes. | Quantos clientes compraram, não quantas compras houve. |
| `SUM` | Soma, ignorando nulos; sem linhas, devolve nulo. | Faturamento; use `COALESCE(SUM(valor), 0)` para ter zero. |
| `AVG` | Média só dos não nulos. | Se nulo deve valer zero: `AVG(COALESCE(nota, 0))`. |
| `SUM(CASE WHEN ... THEN 1 ELSE 0 END)` | Conta só as linhas que atendem à condição. | Pagos e pendentes lado a lado, em uma consulta só. |

## Modificar dados

| Sintaxe | O que faz | Quando usar |
| --- | --- | --- |
| `INSERT` | Adiciona linhas. | Várias em um comando só é bem mais rápido. |
| `INSERT INTO ... SELECT` | Insere o resultado de uma consulta. | Copiar linhas entre tabelas, como ao arquivar pedidos antigos. |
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

Quando criar um índice: [Banco de dados](/anotacoes/construcao/banco-de-dados/#índices). Como dividir em tabelas: [Modelagem](/anotacoes/projeto/modelagem/).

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

## Funções de janela

| Sintaxe | O que faz | Quando usar |
| --- | --- | --- |
| `RANK()` | Posição; empate repete e depois pula: 1, 1, 3. | Classificação de campeonato. |
| `DENSE_RANK()` | Posição; empate repete e não pula: 1, 1, 2. | Os três maiores preços, com todos os empatados. |
| `LAG(coluna)` | Valor da linha anterior. | Variação em relação ao mês passado. |
| `LEAD(coluna)` | Valor da linha seguinte. | Tempo até o próximo evento. |
| `SUM(valor) OVER (ORDER BY data)` | Soma acumulada; linhas empatadas recebem o mesmo total. | Saldo ao longo do tempo; desempate com o `id`. |
| `NTILE(n)` | Divide as linhas em `n` partes de tamanho parecido. | Separar clientes em quatro faixas de gasto. |

O `WHERE` não filtra uma função de janela, porque ela é calculada depois dele. Filtre por fora:

```sql
WITH numerados AS (
  SELECT *, ROW_NUMBER() OVER (PARTITION BY cliente_id ORDER BY criado_em DESC) AS n
  FROM pedidos
)
SELECT * FROM numerados WHERE n = 1;
```

## Transações

| Sintaxe | O que faz | Quando usar |
| --- | --- | --- |
| `BEGIN` | Abre a transação. | Várias mudanças que só valem juntas. |
| `COMMIT` | Confirma tudo. | Deu certo; mantenha a transação curta. |
| `ROLLBACK` | Desfaz tudo desde o `BEGIN`. | Erro, ou só um teste. |
| `SAVEPOINT` | Marca um ponto para voltar. | Desfazer uma parte sem perder o resto. |

O que uma transação garante: [Banco de dados](/anotacoes/construcao/banco-de-dados/#transações).

## Escolhas

| Opção | Quando usar | Prós | Contras |
| --- | --- | --- | --- |
| Subconsulta | Um valor ou lista simples. | Curta, no próprio lugar. | Aninhada, fica difícil de ler. |
| CTE | Várias etapas ou uma etapa usada duas vezes. | Lê de cima para baixo. | Em alguns bancos, impede otimizações. |
| `JOIN` | Precisa de colunas das duas tabelas. | O banco otimiza bem. | Pode repetir linhas e inflar somas. |

## Armadilhas

| Armadilha | O que é | Quando usar |
| --- | --- | --- |
| `NOT IN` com nulo | Se a lista tiver um nulo, não volta nenhuma linha. | Troque por `NOT EXISTS`. |
| Função na coluna filtrada | `WHERE YEAR(data) = 2026` impede o uso do índice comum. | Compare a coluna pura com um intervalo. |
| Divisão entre inteiros | `1 / 2` dá `0` em bancos como PostgreSQL e SQLite. | Percentuais: multiplique antes por `1.0`. |
| Soma inflada por `JOIN` | Cada filho repete o pai, e o `SUM` conta o pai várias vezes. | Some cada tabela em uma CTE antes de juntar. |
