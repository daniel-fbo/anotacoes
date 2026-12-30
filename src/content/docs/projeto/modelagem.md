---
title: Modelagem de dados
description: Diagrama ER, chaves, relacionamentos, normalização, decisões comuns.
---

Modelar é decidir quais tabelas existem, o que cada uma guarda e como se ligam. É a tradução do mundo real para o banco: cliente, pedido e produto viram tabelas, e "o cliente faz pedidos" vira uma ligação entre elas.

O código muda toda semana; os dados ficam por anos. Um bom modelo impede erros que nenhum código conseguiria evitar, e um ruim obriga todo o resto a dar voltas. Vale gastar uma hora aqui antes da primeira tabela.

## Diagrama ER

<figura nome="er" />

Para chegar nele: os **substantivos** dos requisitos viram tabelas, os **verbos** viram relacionamentos. Depois pergunte, dos dois lados, "um ou vários?".

## Chaves

| Chave | O que é | Exemplo |
| --- | --- | --- |
| Primária (PK) | Identifica a linha: única e nunca nula. | `pedido.id` |
| Estrangeira (FK) | Aponta para a chave de outra tabela; o banco garante que existe. | `pedido.cliente_id` |
| Composta | Chave de duas ou mais colunas. | `PRIMARY KEY (pedido_id, produto_id)` |
| Única | Não repete, mas não é a principal. | `cliente.email` |
| Natural | Vem do mundo real. | CPF, placa, ISBN |
| Substituta | Número ou código gerado, sem significado. | `id`, `uuid` |

Prefira a substituta como primária e deixe a natural como única: e-mail muda, e CPF pode ter sido digitado errado. Entre número e `uuid`, veja os [tipos do PostgreSQL](/anotacoes/construcao/postgresql/#tipos).

## Relacionamentos

| Tipo | O que fazer | Exemplo |
| --- | --- | --- |
| Um para muitos | A chave estrangeira fica no lado "muitos". | `pedido.cliente_id` |
| Muitos para muitos | Uma tabela no meio, com as duas chaves. | `item` entre `pedido` e `produto` |
| Um para um | Chave estrangeira com `UNIQUE`; ou junte em uma tabela só. | `cliente` e `preferencias` |
| Da tabela com ela mesma | Chave estrangeira para a própria tabela, que pode ser nula. | `categoria.pai_id` |

```sql
CREATE TABLE item (
  pedido_id  bigint NOT NULL REFERENCES pedido ON DELETE CASCADE,
  produto_id bigint NOT NULL REFERENCES produto,
  quantidade int    NOT NULL CHECK (quantidade > 0),
  preco      numeric(10, 2) NOT NULL,   -- o preço no dia da compra
  PRIMARY KEY (pedido_id, produto_id)
);
```

A tabela do meio quase sempre ganha dados próprios, como a quantidade.

## Normalização

Cada fato guardado em um lugar só. Se o e-mail do cliente está em cada pedido, um dia dois pedidos vão discordar.

| Forma | O que é | Exemplo |
| --- | --- | --- |
| 1FN | Um valor por célula, sem listas nem colunas numeradas. | `telefone1` e `telefone2` viram a tabela `telefone`. |
| 2FN | Nada depende só de uma parte da chave composta. | Em `item`, o nome do produto vai para `produto`. |
| 3FN | Coluna comum não depende de outra coluna comum. | Com `cep` e `cidade` no cliente, a cidade depende do CEP. |

Repetir é certo quando são **fatos diferentes**: o preço em `item` é o que foi cobrado; o de `produto` é o de hoje. Fora isso, só repita dado por desempenho, com a lentidão medida.

## Decisões comuns

| Evite | Prefira | Por quê |
| --- | --- | --- |
| `float` para dinheiro | `numeric(10, 2)` ou centavos em `bigint` | `0.1 + 0.2` não dá `0.3` em ponto flutuante. |
| `timestamp` sem fuso | `timestamptz` | Horário de verão e servidor em outro país. |
| Tudo aceitando nulo | `NOT NULL` por padrão | Nulo obriga todo código a perguntar "e se não tiver?". |
| Texto livre para status | Texto com `CHECK`, ou tabela própria | Impede "Aberto", "aberto" e "ABERTO" na mesma coluna. |
| `ativo`, `pago` e `enviado` como três booleanos | Uma coluna `status` | Três booleanos permitem combinações sem sentido. |
| Validar só na aplicação | Validar nela **e** no banco | Script, importação e concorrência passam por fora. |

| Opção | Quando usar | Prós | Contras |
| --- | --- | --- | --- |
| Apagar a linha | Padrão. | Simples; atende a quem pede exclusão dos dados. | Sem volta e sem histórico. |
| Marcar `apagado_em` | Precisa desfazer ou auditar. | Dá para recuperar. | Toda consulta precisa do filtro; `UNIQUE` tem de ser parcial. |

Ponha `criado_em` e `atualizado_em` em toda tabela: custam pouco e salvam investigações.
