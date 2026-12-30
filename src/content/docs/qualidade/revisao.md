---
title: Revisão de código
description: Checklist, pull requests, como comentar, como receber comentários.
---

Revisão de código é outra pessoa ler a mudança antes de ela entrar na `main`. Acha erros que o autor não vê mais, de tanto olhar, e faz com que pelo menos duas pessoas conheçam cada parte do sistema.

É também uma conversa, e o tom conta tanto quanto o conteúdo. Funciona bem quando as mudanças são pequenas, a resposta vem rápido e o comentário traz um motivo. Sozinho no projeto? Reler o próprio diff no dia seguinte já ajuda.

## Checklist

Nesta ordem: não adianta discutir nome de variável se a ideia está errada. Formatação é trabalho da ferramenta, não da pessoa.

| Olhe | O que fazer | Exemplo |
| --- | --- | --- |
| Objetivo | Leia a tarefa antes do código. Resolve o que foi pedido? | Pediram cancelar; o PR também muda o frete. |
| Projeto | Está no lugar certo? Já existe algo igual? | Regra de negócio dentro do controller. |
| Casos de borda | Vazio, nulo, repetido, dois ao mesmo tempo. | Dois cliques criam dois pedidos? |
| Segurança | Entrada validada, dono conferido, nenhum segredo. | A rota busca pelo id sem olhar o cliente. |
| Dados | A migração serve à versão que está no ar? Há índice? | Consulta dentro de um laço (N+1). |
| Erros | O que acontece se o serviço externo cair? | `catch` vazio, chamada sem tempo limite. |
| Testes | Falhariam se o código estivesse errado? | Só o caminho feliz. |
| Leitura | Entendeu de primeira? | Se precisou perguntar, o código precisa mudar. |

## Pull requests

O melhor jeito de receber uma boa revisão é mandar pouco. Com 100 linhas, acham problemas; com 1.000, escrevem "parece bom".

```md
## O que muda
O cliente pode cancelar um pedido ainda não enviado.

## Por quê
Hoje isso é feito por telefone. Closes #42

## Como testar
1. Faça um pedido e pague.
2. Em "Meus pedidos", clique em Cancelar.

## Atenção
O estorno é assíncrono: o status muda antes de o dinheiro voltar.
```

- Leia o próprio diff antes de pedir revisão. Metade dos comentários some aí.
- Um assunto por PR: refatoração separada de funcionalidade.
- Mudou a tela? Ponha uma imagem de antes e depois.
- Ficou grande? Quebre em partes que funcionam sozinhas.

Como fechar: [merge, squash ou rebase](/anotacoes/entrega/git/#fechar-pull-request).

## Como comentar

Comente o código, não a pessoa, e diga o motivo. Uma marca no início mostra o peso:

| Marca | O que é | Exemplo |
| --- | --- | --- |
| `bloqueia:` | Precisa mudar antes de entrar. | "Aqui qualquer usuário lê o pedido de outro." |
| `sugestão:` | Melhoraria; quem fez decide. | "Um `record` tiraria esses getters." |
| `dúvida:` | Não entendi. | "Quando `total` pode ser nulo?" |
| `detalhe:` | Gosto ou capricho. | "Eu inverteria este `if`." |
| `elogio:` | Ficou bom. | "Ótimo teste, eu não teria pensado nesse caso." |

| Evite | Prefira | Por quê |
| --- | --- | --- |
| "Isso está errado." | "Com a lista vazia, isso dá divisão por zero." | Mostra o caso e já ajuda a corrigir. |
| "Por que você fez assim?" | "Qual a vantagem sobre usar o `Pageable`?" | A primeira soa como acusação. |
| "Mude para X." | "Que tal X? Evita uma consulta por item." | O motivo ensina; a ordem, não. |
| Trinta comentários | Uma conversa de dez minutos | O problema é de projeto, não de linhas. |

Responda no mesmo dia, mesmo que seja só para dizer quando vai olhar. PR parado envelhece e gera conflito.

## Receber comentários

- A crítica é ao código. Se um comentário soou mal, suponha pressa, não maldade.
- Explicou algo no comentário? Ponha a explicação no código, onde o próximo vai ler.
- Discorda? Diga o motivo. Duas idas e voltas sem acordo: conversem ao vivo e registrem a decisão no PR.
- Feche cada comentário com o que foi feito, ou por que não foi.
