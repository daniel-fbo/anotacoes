---
title: Design de APIs
description: REST, rotas, status, paginação, versionamento, erros, OpenAPI.
---

Uma API é o contrato pelo qual outros programas usam o seu: que endereços existem, o que mandar e o que volta. Quem usa não vê o código, só o contrato, e por isso ele precisa ser previsível.

Depois que alguém depende dela, mudar fica caro: um campo renomeado derruba o aplicativo de outra pessoa. Meia hora escolhendo rotas, erros e paginação antes de programar evita meses mantendo duas versões.

## REST

A URL diz **qual recurso**; o método HTTP diz **o que fazer** com ele. Quem conhece uma API assim já sabe usar metade da sua.

| Rota | O que faz | Exemplo |
| --- | --- | --- |
| `GET /pedidos` | Lista. | 200 e uma página de pedidos |
| `GET /pedidos/42` | Busca um. | 200 ou 404 |
| `POST /pedidos` | Cria. | 201 e `Location: /pedidos/42` |
| `PUT /pedidos/42` | Troca inteiro. | 200 ou 204 |
| `PATCH /pedidos/42` | Muda alguns campos. | 200 com o pedido atualizado |
| `DELETE /pedidos/42` | Apaga. | 204 |

## Rotas

| Evite | Prefira | Por quê |
| --- | --- | --- |
| `POST /criarPedido` | `POST /pedidos` | O verbo já está no método. |
| `/pedido` e `/clientes` | `/pedidos` e `/clientes` | Sempre plural: ninguém precisa adivinhar. |
| `/clientes/7/pedidos/42/itens/3` | `/pedidos/42/itens/3` | Um nível basta; o id do pedido já é único. |
| `/pedidos/status/aberto` | `/pedidos?status=aberto` | Filtro e ordem vão na consulta; o caminho identifica. |
| `/itensPedido` | `/itens-pedido` | Minúsculas com hífen: maiúscula faz diferença em URL. |
| `PATCH` com `{"status": "cancelado"}` | `POST /pedidos/42/cancelamento` | Ação com regra própria merece uma rota própria. |

## Status

| Código | O que é | Quando usar |
| --- | --- | --- |
| 200 | Certo, com corpo. | Leitura e alteração. |
| 201 | Criado. | `POST` que cria; mande o `Location`. |
| 202 | Aceito, ainda não feito. | Foi para uma fila. |
| 204 | Certo, sem corpo. | `DELETE`. |
| 400 | Não entendi o pedido. | JSON quebrado, tipo errado. |
| 401 | Não sei quem é você. | Sem login ou token vencido. |
| 403 | Sei quem é, e não pode. | Falta permissão. |
| 404 | Não existe. | Serve também para esconder o que é de outro usuário. |
| 409 | Conflito com o estado atual. | E-mail já cadastrado; pedido já enviado. |
| 422 | Entendi, mas os dados não valem. | Validação. O Spring usa 400 por padrão; o FastAPI, 422. |
| 429 | Pedidos demais. | Limite de uso; mande `Retry-After`. |
| 500 | Erro meu. | Exceção não tratada. Nunca de propósito. |

Nunca responda 200 com `{"erro": ...}`: clientes, proxies e alertas olham o código.

## Paginação

Toda lista que cresce precisa de página e de um tamanho máximo, desde o primeiro dia.

| Opção | Quando usar | Prós | Contras |
| --- | --- | --- | --- |
| Número da página | Tela de administração, poucos milhares de linhas. | Pula para a página 7. | Página distante é lenta; item novo desloca a lista. |
| Cursor | Rolagem infinita, listas grandes, integração. | Sempre rápida e sem repetir itens. | Só próxima e anterior. |

```json
{
  "itens": [{ "id": 42, "total": 5000 }],
  "proximo": "eyJpZCI6NDJ9"
}
```

O cursor aponta para o último item visto; no banco vira `WHERE id < 42 ORDER BY id DESC LIMIT 20`.

## Versionamento

Acrescentar não quebra; tirar ou mudar, sim. Versão nova é o último recurso, porque a antiga continua no ar.

| Mudança | O que é | O que fazer |
| --- | --- | --- |
| Campo novo na resposta | Compatível. | Só publique. |
| Parâmetro opcional novo | Compatível. | Só publique. |
| Renomear ou remover campo | Quebra. | Mande os dois por um tempo e avise a data do fim. |
| Campo que vira obrigatório | Quebra. | Aceite sem ele, com um padrão. |

| Opção | Quando usar | Prós | Contras |
| --- | --- | --- | --- |
| `/v1/pedidos` | Padrão. | Visível e fácil de testar. | Muda a URL do recurso. |
| Cabeçalho | Muitas versões ao mesmo tempo. | URL limpa. | Fácil de esquecer; ruim de testar no navegador. |
| Sem versão | Só o seu front-end usa. | Nada a manter. | Os dois precisam subir juntos. |

## Erros

Um formato só para todos, com um código que o programa entende e um texto que a pessoa entende. Existe um padrão, a RFC 9457, e o Spring já traz pronto (`ProblemDetail`).

```json
{
  "type": "https://loja.com/erros/estoque",
  "title": "Estoque insuficiente",
  "status": 409,
  "detail": "Restam 2 unidades de Caneca.",
  "campos": { "quantidade": "máximo 2" }
}
```

- Na validação, devolva **todos** os campos errados de uma vez.
- Nunca mande stack trace, SQL ou caminho de arquivo: vão para o log, com um id que também aparece na resposta.

## OpenAPI

Descrição da API em um arquivo. Dele saem a página de testes, o cliente em TypeScript e a verificação de contrato.

| Opção | Quando usar | Prós | Contras |
| --- | --- | --- | --- |
| Gerar do código | API sua, um time só. | Nunca fica desatualizada. [FastAPI](/anotacoes/construcao/fastapi/) já faz; no Spring, `springdoc`. | O contrato só existe depois do código. |
| Escrever antes | Front-end e back-end em paralelo, ou API pública. | Discute-se o contrato antes; o front-end usa um servidor falso. | Precisa de um teste que garanta que o código cumpre. |

## Antes de publicar

- Todo `POST` que cobra ou cria aceita ser repetido? Uma chave no cabeçalho `Idempotency-Key` resolve.
- Datas em ISO 8601 com fuso (`2026-12-30T14:00:00Z`) e dinheiro em centavos ou texto, nunca `float`.
- Cada rota confere se o recurso é **deste** usuário, e não só se ele está logado.
