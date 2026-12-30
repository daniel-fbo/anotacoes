---
title: Depuração
description: Reproduzir o erro, stack trace, breakpoints, logs, sintomas comuns.
---

Depurar é descobrir por que o programa faz algo diferente do que você esperava. O propósito é achar a causa, e não só fazer o sintoma sumir. Isso toma boa parte do tempo de quem programa e, por sorte, é uma habilidade que se treina: tem método.

O método é o de um experimento: observar, supor uma causa, testar a suposição. Mudar linhas até funcionar costuma deixar a causa lá. Se você não sabe por que parou de falhar, ainda não corrigiu.

## Reproduzir o erro

Sem repetir o erro, não há como saber se foi corrigido.

1. Anote o que foi feito, o que se esperava e o que aconteceu.
2. Repita com os **mesmos** dados, versão e configuração.
3. Corte pela metade: tire dados e passos enquanto o erro continuar.
4. Transforme o menor caso em um teste que falha.
5. Uma hipótese por vez, uma mudança por vez. Não era? Desfaça.
6. Corrija a causa, veja o teste passar e procure o mesmo erro em outros lugares.

## Stack trace

A lista de chamadas até o erro. Procure a primeira linha que é **sua**: o resto é biblioteca.

```text
java.lang.IllegalStateException: falha ao fechar pedido 42       ← o que se viu
    at com.loja.PedidoService.fechar(PedidoService.java:58)
    at com.loja.PedidoController.fechar(PedidoController.java:31)
    ... 40 more
Caused by: java.lang.NullPointerException: Cannot invoke
  "Endereco.cep()" because "endereco" is null                    ← a causa
    at com.loja.FreteService.calcular(FreteService.java:22)      ← comece aqui
```

| Linguagem | O que fazer | Por quê |
| --- | --- | --- |
| Java, Kotlin | Vá ao **último** `Caused by`. | É o erro original; os de cima só embrulharam. |
| Python | Leia de baixo para cima. | A última linha é o erro; a anterior, o lugar. |
| JavaScript | Leia de cima para baixo. | Em produção, exige *source map* para mostrar o seu código. |
| C, C++ | Compile com `-g` e `-fsanitize=address`. | Sem isso, só aparece `Segmentation fault`. |

## Breakpoints

Parar o programa e olhar tudo. Rende mais que `print` quando você não sabe o que procurar.

| Recurso | O que faz | Quando usar |
| --- | --- | --- |
| Na linha | Para ali, antes de executar. | Um pouco antes de onde o valor fica errado. |
| Condicional | Para só se a condição valer: `pedido.id == 42`. | O erro acontece na volta 900 do laço. |
| Em exceção | Para no momento em que ela é lançada. | A exceção é engolida em algum lugar. |
| Em campo | Para quando a variável muda. | "Quem está alterando isto?" |
| *Logpoint* | Escreve no console sem parar. | Parar muda o tempo e esconde o erro. |
| `breakpoint()` | Abre o depurador do Python ali. | No terminal; com o Pytest funciona direto. |
| `debugger` | Para ali, com as ferramentas do navegador abertas. | JavaScript. |

| Passo | O que faz | Quando usar |
| --- | --- | --- |
| *Step over* | Executa a linha inteira. | A função chamada não interessa. |
| *Step into* | Entra na função. | A suspeita está lá dentro. |
| *Step out* | Termina a função e volta. | Entrou onde não queria. |
| *Evaluate* | Calcula uma expressão ali. | Testar a correção antes de escrever. |

## Logs

Para o que não dá para parar: produção, concorrência e erro que aparece uma vez por dia.

```python
log.info("frete calculado", extra={"pedido": 42, "cep": cep, "valor": valor})
```

Registre a entrada, a saída e a decisão tomada, sempre com o id. "Chegou aqui" não ajuda ninguém. Mais em [Logs e monitoramento](/anotacoes/entrega/monitoramento/).

## Sintomas comuns

| Sintoma | O que é | O que fazer |
| --- | --- | --- |
| Mudei o código e nada muda | Outro código está rodando. | Ponha um erro de propósito. Não apareceu? Cache, build antigo ou outra pasta. |
| Funcionava ontem | Algo mudou. | [`git bisect`](/anotacoes/entrega/git/#investigar) acha o commit. |
| Só na minha máquina funciona | Versão, variável de ambiente ou dado diferente. | Compare os três; um container iguala. |
| Falha às vezes | Ordem, tempo ou concorrência. | Rode cem vezes em laço; procure estado compartilhado. |
| Só falha com muitos dados | Consulta sem índice, N+1 ou memória. | Meça antes de mexer: `EXPLAIN ANALYZE`, profiler. |
| Um caractere estranho: `Ã§` | Texto UTF-8 lido como Latin-1. | Ache quem não declara a codificação. |
| Diferença de algumas horas | Fuso. | Guarde em UTC e converta só ao mostrar. |

Travou por meia hora? Explique o problema em voz alta, linha por linha, para alguém ou para um pato de borracha. Falar obriga a conferir o que você só supôs.
