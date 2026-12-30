---
title: PostgreSQL
---

PostgreSQL é um banco relacional livre, conhecido por ser confiável e por fazer muita coisa além de tabelas: JSON, busca textual, filas, dados geográficos. Para a maioria dos projetos, é a escolha segura.

Aqui está o que é próprio dele: o terminal `psql`, os tipos, os índices e o que olhar quando algo fica lento. A linguagem em si está em [SQL](/anotacoes/construcao/sql/).

## psql

| Comando | O que faz | Quando usar |
| --- | --- | --- |
| `psql -h <host> -U <usuario> -d <banco>` | Conecta ao banco. | Entrar pelo terminal; a porta vai em `-p`. |
| `\l` | Lista os bancos. | Descobrir o nome certo. |
| `\c <banco>` | Troca de banco. | Conectou no errado. |
| `\dt` | Lista as tabelas. | Primeira olhada; `\dt *.*` mostra todos os schemas. |
| `\d <tabela>` | Mostra colunas, índices e restrições. | Antes de escrever a consulta. |
| `\du` | Lista usuários e permissões. | Erro de permissão. |
| `\x` | Alterna a exibição de uma coluna por linha. | Linha larga demais; `\x auto` decide sozinho. |
| `\timing` | Mostra o tempo de cada comando. | Comparar consultas. |
| `\i <arquivo>` | Executa um arquivo SQL. | Rodar um script. |
| `\q` | Sai. | `Ctrl D` faz o mesmo. |

## Backup

| Comando | O que faz | Quando usar |
| --- | --- | --- |
| `pg_dump` | Exporta um banco em SQL. | Backup pequeno e legível; restaure com `psql`. |
| `pg_dump -Fc` | Exporta em formato próprio, comprimido. | Backup normal: permite restaurar só uma parte. |
| `pg_restore` | Restaura um backup que não seja SQL puro. | Com `-Fc`; acelere com `-j 4`. |

## Tipos

| Tipo | Quando usar | Prós | Contras |
| --- | --- | --- | --- |
| `bigint generated always as identity` | Chave primária comum. | Pequeno, em ordem e rápido. Substitui o `serial`. | Revela quantos registros há. |
| `uuid` | Chave criada fora do banco ou exposta em URL. | Único entre sistemas; não dá para adivinhar. | 16 bytes; se for aleatório, espalha o índice. |
| `text` | Qualquer texto. | Sem limite para manter; mesmo desempenho do `varchar`. | O limite, se houver, vai em um `CHECK`. |
| `varchar(n)` | O limite é regra do negócio. | O banco recusa o que passar. | Mudar o limite exige migração. |
| `numeric(p, s)` | Dinheiro e valores exatos. | Sem erro de arredondamento binário. | Mais lento que `double precision`. |
| `timestamptz` | Todo instante no tempo. | Guarda em UTC e converte na leitura. | Não guarda o fuso original. |
| `jsonb` | Dados de formato variável. | Aceita índice GIN e consulta por chave. | Sem estrutura garantida; evite para o que é fixo. |

## Índices

| Índice | Quando usar | Prós | Contras |
| --- | --- | --- | --- |
| B-tree | Igualdade, intervalo e ordenação. É o padrão. | Serve para quase tudo. | Não ajuda em `LIKE '%texto'`. |
| Hash | Só igualdade, em valores longos. | Pode ser menor que o B-tree. | Não ordena nem busca intervalo. |
| GIN | `jsonb`, arrays e busca textual. | Acha itens dentro do valor. | Escrita mais lenta. |
| GiST | Geometria, intervalos e proximidade. | Suporta sobreposição e restrição `EXCLUDE`. | Mais lento que o GIN em busca textual. |
| BRIN | Tabela enorme gravada em ordem, como logs por data. | Minúsculo. | Só funciona se a ordem física acompanhar a coluna. |
| Parcial | Consultas sempre com o mesmo filtro. | Menor: `WHERE ativo`. | Só vale se a consulta tiver esse filtro. |
| Composto | Filtro por várias colunas. | Um índice atende à consulta toda. | A ordem importa: funciona melhor a partir da primeira coluna. |

## Desempenho

| Comando | O que faz | Quando usar |
| --- | --- | --- |
| `EXPLAIN` | Mostra o plano estimado, sem executar. | Ver se o índice seria usado. |
| `EXPLAIN ANALYZE` | **Executa** e mostra tempos reais. | Consulta lenta. Com `UPDATE` ou `DELETE`, use dentro de `BEGIN` e `ROLLBACK`. |
| `VACUUM` | Libera o espaço de linhas mortas para reuso. | O autovacuum cuida; à mão, após apagar muita coisa. |
| `ANALYZE` | Atualiza as estatísticas do planejador. | Depois de uma carga grande. |
| `CREATE INDEX CONCURRENTLY` | Cria o índice sem travar as escritas. | Tabela em uso. Não roda em transação; se falhar, deixa um índice inválido. |

## Diagnóstico

| Comando | O que faz | Quando usar |
| --- | --- | --- |
| `SELECT * FROM pg_stat_activity` | Mostra as conexões e o que cada uma executa. | Banco lento ou travado: ache o `pid` do culpado. |
| `SELECT pg_blocking_pids(<pid>)` | Mostra quem está bloqueando o processo. | Consulta parada esperando uma trava. |
| `SELECT pg_cancel_backend(<pid>)` | Cancela a consulta e mantém a conexão. | Primeira tentativa. |
| `SELECT pg_terminate_backend(<pid>)` | **Derruba a conexão** e desfaz a transação dela. | O cancelamento não resolveu, ou a transação ficou aberta. |
| `SELECT pg_size_pretty(pg_total_relation_size('<tabela>'))` | Tamanho da tabela com os índices. | Descobrir o que ocupa o disco. |

## Níveis de isolamento

| Nível | Quando usar | Prós | Contras |
| --- | --- | --- | --- |
| Read Committed | Padrão, para quase tudo. | Simples e sem repetir transações. | Duas leituras na mesma transação podem divergir. |
| Repeatable Read | Relatório com várias consultas. | Vê uma foto única do banco. | Escrita concorrente gera erro: é preciso repetir. |
| Serializable | Regra que depende de várias linhas. | Como se rodassem uma por vez. | Mais erros de serialização; repetir é obrigatório. |

## Próprio do PostgreSQL

| Sintaxe | O que faz | Quando usar |
| --- | --- | --- |
| `ON CONFLICT` | Insere, ou atualiza/ignora se já existir. | Upsert; exige restrição única na coluna. |
| `RETURNING` | Devolve as linhas alteradas. | Pegar o `id` gerado sem outra consulta. |
| `FOR UPDATE SKIP LOCKED` | Trava linhas livres e pula as já travadas. | Fila de tarefas com vários consumidores. |
| `DISTINCT ON` | Fica com a primeira linha de cada grupo. | O último pedido de cada cliente; depende do `ORDER BY`. |
| `ILIKE` | `LIKE` sem diferenciar maiúsculas. | Busca por nome digitado pelo usuário. |
| `FILTER (WHERE ...)` | Limita as linhas de uma agregação. | `COUNT(*) FILTER (WHERE pago)`, no lugar do `CASE`. |
| `string_agg(coluna, ', ')` | Junta os textos do grupo em um só. | As etiquetas de cada post em uma linha. |
| `date_trunc('month', data)` | Corta a data no início do período. | Agrupar vendas por mês. |
| `generate_series(a, b, passo)` | Gera uma sequência de números ou datas. | Mostrar também os dias sem venda, com `LEFT JOIN`. |
| `LATERAL` | A subconsulta enxerga a linha da tabela anterior. | Os três últimos pedidos de cada cliente. |
| `MERGE` | Insere, atualiza ou apaga conforme haja par (versão 15+). | Sincronizar com uma tabela de carga; para upsert comum, `ON CONFLICT`. |
| `NULLS LAST` | Põe os nulos no fim. | `ORDER BY ... DESC`, que por padrão começa pelos nulos. |
| `CREATE MATERIALIZED VIEW` | Guarda em disco o resultado de uma consulta. | Relatório pesado que pode estar um pouco desatualizado. |
| `REFRESH MATERIALIZED VIEW CONCURRENTLY` | Atualiza sem bloquear a leitura. | View em uso; exige um índice único nela. |

## Conceitos

| Conceito | O que é | Quando usar |
| --- | --- | --- |
| MVCC | Cada escrita cria uma nova versão da linha. | Leitura não bloqueia escrita; as versões velhas ficam para o `VACUUM`. |
| WAL | Diário em que toda mudança é gravada antes dos dados. | Recuperação após queda e replicação. |
| Schema | Espaço de nomes dentro do banco; o padrão é `public`. | Separar módulos no mesmo banco. |
| Deadlock | Duas transações esperando uma pela outra; o banco cancela uma. | Trave as linhas sempre na mesma ordem. |
