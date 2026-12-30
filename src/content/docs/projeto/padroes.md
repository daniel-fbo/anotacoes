---
title: Padrões e SOLID
description: SOLID, injeção de dependência, Factory, Builder, Strategy, Observer, Adapter.
---

Padrões de projeto são soluções conhecidas para problemas que se repetem em código orientado a objetos. SOLID são cinco princípios por trás delas. O propósito de tudo é um só: que o código aceite mudança sem quebrar, separando o que muda do que fica igual.

Servem também de vocabulário: "usa um Strategy aqui" resume uma conversa inteira. O risco é aplicar sem precisar, porque padrão sem problema é só código a mais. Por isso, parta da situação:

| Situação | O que fazer | Exemplo |
| --- | --- | --- |
| Muitos `if` escolhendo **como** fazer | [Strategy](#strategy) | Frete por Correios, motoboy ou retirada. |
| Muitos `if` escolhendo **o que** criar | [Factory](#factory) | Notificação por e-mail, SMS ou push. |
| Construtor com muitos parâmetros | [Builder](#builder) | Relatório com filtros opcionais. |
| Uma ação dispara várias outras | [Observer](#observer) | Pedido pago: e-mail, estoque, nota. |
| A biblioteca tem outro formato | [Adapter](#adapter) | Trocar o serviço de pagamento. |
| A classe cria aquilo de que precisa | [Injeção de dependência](#injeção-de-dependência) | Testar sem banco. |

## SOLID

| Princípio | O que é | Exemplo |
| --- | --- | --- |
| **S**: responsabilidade única | A classe tem um só motivo para mudar. | `Pedido` que calcula, grava e envia e-mail: separe em três. |
| **O**: aberto e fechado | Comportamento novo entra com código novo, sem mexer no que funciona. | Frete novo é uma classe nova, não mais um `else if`. |
| **L**: substituição de Liskov | A subclasse serve onde a classe-mãe serve. | `Pinguim extends Ave` que lança erro em `voar()` quebra a regra. |
| **I**: segregação de interfaces | Interfaces pequenas; ninguém implementa o que não usa. | Método com `UnsupportedOperationException` é o sinal. |
| **D**: inversão de dependência | A regra depende de uma interface, não do detalhe. | `PedidoService` conhece `Pagamento`, não `StripeClient`. |

O S e o D são os que mais ajudam no dia a dia.

## Injeção de dependência

A classe **recebe** o que usa, em vez de criar. Assim dá para trocar por outra coisa, principalmente nos testes.

```java
// Preso: não há como testar sem cobrar de verdade
class PedidoService {
  private final Pagamento pagamento = new StripePagamento();
}

// Solto: quem monta decide
class PedidoService {
  private final Pagamento pagamento;
  PedidoService(Pagamento pagamento) { this.pagamento = pagamento; }
}
```

Não precisa de framework: é só um parâmetro no construtor. O [Spring](/anotacoes/construcao/spring/#injeção-de-dependência) e o [`Depends`](/anotacoes/construcao/fastapi/#dependências) do FastAPI só fazem a montagem por você.

## Factory

Junta em um lugar a decisão de qual classe criar. O resto do código só conhece a interface.

```java
static Notificacao para(Canal canal) {
  return switch (canal) {
    case EMAIL -> new Email();
    case SMS -> new Sms();
  };
}
```

**Use** quando a escolha se repete ou criar dá trabalho. **Evite** se só existe um tipo: `new` resolve.

## Builder

Monta um objeto por partes, com nome em cada uma. Sem ele, ninguém sabe o que é o terceiro `null`.

```java
new Relatorio(inicio, fim, null, true, null);   // o que é cada um?

Relatorio.de(inicio, fim)
    .somentePagos()
    .build();
```

**Use** com vários campos opcionais. **Evite** em Kotlin e Python: parâmetros nomeados com valor padrão já fazem isso.

## Strategy

Cada forma de fazer vira um objeto com a mesma interface, e escolhe-se qual usar na hora.

```java
interface Frete { int calcular(Pedido p); }

Map<String, Frete> fretes = Map.of(
    "retirada", p -> 0,
    "motoboy", p -> 1500,
    "correios", p -> 2000 + p.peso() * 3);

int valor = fretes.get(tipo).calcular(pedido);
```

**Use** quando há várias formas e surgem outras. Com um método só, uma função basta. **Evite** para dois casos que não mudam: um `if` é mais claro.

## Observer

Quem faz avisa que fez; quem se interessa reage. O pedido não precisa conhecer o e-mail nem o estoque.

```java
record PedidoPago(long id) {}

eventos.publishEvent(new PedidoPago(id));       // em PedidoService

@EventListener                                  // em outra classe
void baixarEstoque(PedidoPago e) { ... }
```

**Use** quando há várias reações independentes. **Evite** se a ordem importa ou se uma falha deve cancelar tudo: a chamada direta deixa isso à vista.

É a mesma ideia do `addEventListener` no navegador e, entre sistemas, das [filas](/anotacoes/projeto/arquitetura/#filas).

## Adapter

Uma camada fina que traduz a interface de fora para a sua. Se a biblioteca mudar, muda só um arquivo.

```java
class StripePagamento implements Pagamento {
  public Recibo cobrar(int centavos, String cartao) {
    var r = stripe.criarCobranca(centavos, "brl", cartao);
    return new Recibo(r.id(), r.aprovada());
  }
}
```

**Use** em todo serviço externo de que a regra de negócio depende. **Evite** embrulhar o que já é estável, como a biblioteca padrão.
