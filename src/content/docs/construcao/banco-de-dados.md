---
title: Banco de dados
description: Escolha do banco, índices, transações, mudar a estrutura sem parar.
---

O banco guarda o que não pode se perder e responde perguntas sobre isso, mesmo com muita gente lendo e gravando ao mesmo tempo. Fazer o mesmo com arquivos obrigaria você a resolver sozinho concorrência, busca e queda de energia.

É também onde a lentidão costuma aparecer primeiro, quando os dados crescem. Três ideias resolvem a maior parte dos casos: escolher o banco certo, criar os índices que as consultas pedem e usar transações onde duas mudanças só valem juntas.

## Escolher o banco

| Opção | Quando usar | Prós | Contras |
| --- | --- | --- | --- |
| [PostgreSQL](/anotacoes/construcao/postgresql/) | Na dúvida, este. | Relações, transações, JSON, busca e filas no mesmo lugar. | É mais um servidor para cuidar. |
| SQLite | Aplicativo de celular ou desktop, site pequeno, testes locais. | Um arquivo, nenhum servidor. | Uma escrita por vez. |
| Documentos (MongoDB) | Dados de formato variável, lidos sempre inteiros. | Sem estrutura fixa; escala dividindo. | Relação entre documentos fica por sua conta. |
| Chave e valor (Redis) | Cache, sessão, contador, limite de uso. | Resposta em menos de um milissegundo. | Tudo na memória; não é o lugar do dado principal. |

A linguagem está em [SQL](/anotacoes/construcao/sql/), com as [junções](/anotacoes/construcao/sql/#junções) desenhadas.

## Índices

Como o índice de um livro: em vez de ler tudo, vai direto à página. Em troca, cada escrita precisa atualizar o índice também.

| Situação | O que fazer | Por quê |
| --- | --- | --- |
| Filtro ou junção frequente em tabela grande | Crie. | É para isso que serve. |
| Chave estrangeira | Crie: o PostgreSQL **não** cria sozinho. | Junções, e apagar o pai, varrem a tabela filha. |
| Tabela com poucas centenas de linhas | Não precisa. | Ler tudo já é rápido. |
| Coluna com dois ou três valores | Sozinho, pouco ajuda. | Metade da tabela casa com o filtro. Tente um índice parcial. |
| Função no filtro: `lower(email)` | Índice na própria expressão. | O índice da coluna pura não serve. |
| Índice que ninguém usa | Apague. | Só atrasa a escrita. |

```sql
CREATE INDEX ON pedido (cliente_id, criado_em DESC);

-- usa bem:  WHERE cliente_id = 7 ORDER BY criado_em DESC
-- usa bem:  WHERE cliente_id = 7
-- usa mal:  WHERE criado_em > '2026-01-01'   (falta a primeira coluna)
```

Não adivinhe: `EXPLAIN ANALYZE` mostra se o índice foi usado. Os tipos estão em [PostgreSQL](/anotacoes/construcao/postgresql/#índices).

## Transações

Várias mudanças que valem juntas ou não valem. Se o programa cair no meio, o banco desfaz.

```sql
BEGIN;
UPDATE conta SET saldo = saldo - 100 WHERE id = 1 AND saldo >= 100;
UPDATE conta SET saldo = saldo + 100 WHERE id = 2;
COMMIT;   -- só se o primeiro UPDATE alterou uma linha; senão, ROLLBACK
```

| Letra | O que é | Exemplo |
| --- | --- | --- |
| **A**tomicidade | Tudo ou nada. | O dinheiro não sai sem entrar. |
| **C**onsistência | As restrições valem no fim. | Um `CHECK (saldo >= 0)` barra a operação inteira. |
| **I**solamento | Uma não vê a outra pela metade. | O relatório não pega a transferência no meio. |
| **D**urabilidade | Confirmou, está gravado. | Faltou luz depois do `COMMIT`: o dado está lá. |

| Evite | Prefira | Por quê |
| --- | --- | --- |
| Chamar outro serviço com a transação aberta | Chamar antes ou depois | As linhas ficam travadas enquanto a rede demora. |
| Ler o saldo, calcular no código e gravar | `SET saldo = saldo - 100` | Duas ao mesmo tempo: uma apaga a [conta da outra](/anotacoes/fundamentos/sistemas-operacionais/#concorrência). |
| Um `INSERT` por vez em um laço | Um `INSERT` com várias linhas | Cada ida ao banco custa. |

## Mudar a estrutura sem parar

Durante um deploy, a versão velha e a nova rodam juntas. A mudança precisa servir às duas. Para renomear `nome` para `nome_completo`:

1. **Acrescente** a coluna nova, aceitando nulo.
2. Publique o código que grava nas duas e lê da antiga.
3. Copie os dados antigos, em lotes.
4. Publique o código que só usa a nova.
5. **Remova** a antiga, dias depois.

Cada passo de banco é uma migração do [Flyway](/anotacoes/construcao/flyway/). Se o renomeio puder esperar uma parada curta, faça de uma vez: cinco passos só valem quando não dá para parar.
