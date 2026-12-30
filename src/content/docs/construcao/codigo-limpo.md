---
title: Código limpo e refatoração
sidebar:
  label: Código limpo
description: Nomes, funções pequenas, duplicação, code smells, tratamento de erros, comentários.
---

Código limpo é o que a próxima pessoa entende sem perguntar, e essa pessoa costuma ser você daqui a três meses. Refatorar é chegar lá aos poucos, melhorando a estrutura sem mudar o que o programa faz.

Importa porque código é lido muito mais vezes do que escrito. Quando cada mudança exige decifrar o que já existe, o projeto vai ficando lento até parar. Nada aqui é lei: são hábitos que, na dúvida, costumam dar certo.

## Nomes

| Evite | Prefira | Por quê |
| --- | --- | --- |
| `d`, `tmp`, `dados2` | `diasAteVencer` | O nome conta o que é; a unidade evita erro. |
| `processar()` | `enviarCobranca()` | "Processar" serve para qualquer coisa. |
| `ativo`, `flag` | `estaPago`, `temEstoque` | Booleano se lê como pergunta. |
| `getPedido()` que também grava | `criarOuBuscarPedido()` | O nome não pode esconder um efeito. |
| `if (status == 3)` | `if (status == ENVIADO)` | Número solto obriga a procurar o significado. |
| `cliente`, `usuario` e `comprador` para o mesmo | Um termo só | Três nomes parecem três coisas. |

Difícil achar um nome? Em geral a função faz duas coisas.

## Funções pequenas

Uma função faz uma coisa e cabe na tela. Trate os casos ruins primeiro e saia: o caminho principal fica sem recuo.

```python
# Antes: o que importa está no fundo
def cancelar(pedido):
    if pedido is not None:
        if not pedido.enviado:
            pedido.status = "cancelado"
            estornar(pedido)
        else:
            raise PedidoEnviado()

# Depois
def cancelar(pedido):
    if pedido is None:
        return
    if pedido.enviado:
        raise PedidoEnviado()
    pedido.status = "cancelado"
    estornar(pedido)
```

- Passou de três parâmetros? Junte os relacionados em um objeto.
- Parâmetro booleano, como `gerar(true)`, costuma pedir duas funções.
- Separe quem **calcula** de quem **grava ou envia**: o cálculo fica fácil de testar.

## Duplicação

O problema não é repetir texto, é repetir uma **regra**: um dia ela muda em um lugar só. Dois trechos iguais por acaso podem continuar separados.

Na segunda vez, copie. Na terceira, junte. Juntar cedo demais cria uma função cheia de `if` para atender casos que não eram o mesmo, e isso é pior que a cópia.

## Code smells

Sinais de que algo pode melhorar. Não são erros: são um convite para olhar.

| Sinal | O que é | O que fazer |
| --- | --- | --- |
| Função longa | Precisa de comentários separando as partes. | Cada parte vira uma função com aquele nome. |
| Classe que faz tudo | `Util`, `Manager`, mil linhas. | Separe por motivo de mudança. |
| `if` do mesmo tipo em vários lugares | Um caso novo exige mexer em todos. | [Strategy](/anotacoes/projeto/padroes/#strategy) ou `switch` em um lugar só. |
| Inveja de dados | Um método só usa dados de outra classe. | Mova para lá. |
| Corrente de chamadas | `pedido.getCliente().getEndereco().getCep()` | `pedido.cepDeEntrega()` |
| Grupo que anda junto | `rua, numero, cep` em cinco funções. | Crie `Endereco`. |
| Mudança espalhada | Um campo novo mexe em dez arquivos. | Junte o que muda junto. |
| Código morto | Comentado "por garantia", ou nunca chamado. | Apague. O Git lembra. |

## Tratamento de erros

| Evite | Prefira | Por quê |
| --- | --- | --- |
| `catch (Exception e) {}` | Tratar ou deixar subir | Erro engolido vira mistério semanas depois. |
| Registrar e relançar em cada camada | Registrar uma vez, na borda | O mesmo erro cinco vezes no log confunde. |
| Devolver `null` | Lista vazia, `Optional` ou exceção | O `null` explode longe de onde nasceu. |
| "Erro inesperado" | "Pedido 42: pagamento recusado (cartão vencido)" | Quem lê precisa saber o quê e com qual dado. |
| Exceção para fluxo comum | Conferir antes com `if` | Exceção é para o que não devia acontecer. |

Falhe cedo: confira os dados na entrada e pare ali. Quanto mais longe o dado errado anda, mais difícil é achar a origem.

## Refatoração

Mudar a estrutura **sem** mudar o que o programa faz. Tem de haver teste antes; se não houver, escreva um que registre o comportamento atual.

1. Testes passando.
2. Uma mudança pequena.
3. Rode os testes. Quebrou? Desfaça em vez de consertar.
4. Commit, separado do commit da funcionalidade.

| Movimento | O que faz | Quando usar |
| --- | --- | --- |
| Extrair função | Dá nome a um trecho. | Você ia escrever um comentário explicando. |
| Renomear | Troca o nome em todo lugar, pela IDE. | Assim que entender melhor o que aquilo é. |
| Extrair variável | Dá nome a uma conta ou condição. | `if` com três `&&`. |
| Mover | Leva o método para a classe dos dados. | Inveja de dados. |
| Embutir | Desfaz uma função que não ajuda. | O corpo é tão claro quanto o nome. |

## Comentários

Comente o **porquê**, que o código não consegue contar. O quê já está escrito nele.

```java
// Ruim: soma um ao contador
contador++;

// Bom: o gateway recusa valores abaixo de 1 real, então juntamos na próxima fatura
if (total < 100) return adiar(fatura);
```
