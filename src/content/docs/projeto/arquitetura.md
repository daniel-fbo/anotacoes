---
title: Arquitetura
description: Camadas, MVC, hexagonal, monólito e microsserviços, cache, filas.
---

Arquitetura é como o sistema se divide em partes e quem pode falar com quem. Na prática, são as decisões caras de mudar depois: onde ficam as regras, quantos serviços existem, o que é feito na hora e o que vai para uma fila.

O propósito é poder mudar uma parte sem quebrar as outras. Nenhuma serve para tudo: a boa é a que cabe no problema e no time de hoje. Comece pelo simples e mude quando doer: um problema real orienta melhor que uma previsão.

## Camadas

<figura nome="camadas" />

| Camada | O que faz | Exemplo |
| --- | --- | --- |
| Apresentação | Recebe, valida o formato e responde. | `PedidoController`: lê o JSON, devolve 201. |
| Serviço | Decide. É onde ficam as regras. | `PedidoService`: pedido enviado não se cancela. |
| Dados | Busca e grava. | `PedidoRepository`: o SQL. |

Sinal de camada furada: SQL no controller, ou um serviço que devolve código HTTP.

## MVC

Divide a tela em três. É a apresentação organizada, não o sistema inteiro: as regras maiores continuam no serviço.

| Parte | O que faz | Exemplo |
| --- | --- | --- |
| *Model* | Os dados que a tela mostra. | Lista de pedidos. |
| *View* | Desenha. | Template [Jinja](/anotacoes/construcao/flask/#templates-jinja), que vira HTML. |
| *Controller* | Recebe a ação, chama o serviço e escolhe a view. | `@app.get("/pedidos")` |

Em uma API REST, a "view" é o JSON.

## Hexagonal

Também chamada de portas e adaptadores. O domínio diz do que precisa por uma interface (a **porta**), e o lado de fora implementa (o **adaptador**).

<figura nome="hexagonal" />

```java
interface Pedidos {                                // porta, no domínio
  Optional<Pedido> buscar(long id);
}
class PedidosPostgres implements Pedidos { ... }   // adaptador, fora dele
class PedidosEmMemoria implements Pedidos { ... }  // outro, para os testes
```

Vale a pena com muita regra ou várias integrações. Em um cadastro simples, são três arquivos onde bastava um: fique com camadas.

## Monólito e microsserviços

| Opção | Quando usar | Prós | Contras |
| --- | --- | --- | --- |
| Monólito | Começo de quase todo projeto. | Um deploy, uma transação, fácil de depurar. | Sem cuidado, tudo passa a depender de tudo. |
| Monólito modular | O sistema cresceu, o time ainda é um. | Fronteiras claras sem rede no meio. | Exige disciplina para respeitar os módulos. |
| Microsserviços | Vários times que precisam publicar sem esperar uns aos outros. | Cada parte escala e sobe sozinha. | Rede falha, dados espalhados, muito mais operação. |

Microsserviço resolve um problema de **organização**. Se um time só cuida de tudo, sobra apenas o custo.

## Cache

Guardar por perto uma cópia do que é caro de buscar. Antes, veja se um [índice](/anotacoes/construcao/banco-de-dados/#índices) não resolve: cache esconde a lentidão e cria outro problema, o dado velho.

| Onde | O que é | Quando usar |
| --- | --- | --- |
| Navegador | `Cache-Control` na resposta. | Imagens, CSS e JS com hash no nome. |
| CDN | Cópias em servidores perto do usuário. | Arquivos públicos, iguais para todos. |
| Memória da aplicação | Um mapa no próprio processo. | Dado pequeno que quase não muda. Cada servidor tem o seu. |
| Redis | Cache separado, comum a todos os servidores. | Vários servidores, sessões, contadores. |

O jeito mais comum: procurar no cache; se não estiver, buscar no banco e guardar com prazo.

| Problema | O que é | O que fazer |
| --- | --- | --- |
| Dado velho | O banco mudou, a cópia não. | Prazo curto, e apagar a chave ao gravar. |
| Avalanche | A chave vence e mil requisições vão ao banco juntas. | Só uma recalcula; as outras esperam. Varie os prazos. |
| Vazamento entre usuários | A resposta de um aparece para outro. | Ponha o usuário na chave; `private` ou `no-store` no HTTP. |

## Filas

<figura nome="fila" />

Para o que é demorado ou pode ser feito depois: e-mail, relatório, processar vídeo. Quem pediu recebe um "ok, vou fazer" e segue.

| Cuidado | O que é | O que fazer |
| --- | --- | --- |
| Mensagem repetida | A maioria das filas entrega **pelo menos** uma vez. | Consumidor idempotente: guarde o id do que já processou. |
| Falha passageira | O serviço de e-mail caiu por um minuto. | Tente de novo com espera crescente: 1 s, 2 s, 4 s. |
| Mensagem que sempre falha | Trava as outras ou volta para sempre. | Após algumas tentativas, mande para uma fila de mortas (DLQ) e avise. |
| Gravar e publicar | O banco grava, e a fila cai antes do envio. | Grave a mensagem em uma tabela, na mesma transação, e envie depois (*outbox*). |

Para começar, uma tabela no PostgreSQL com [`SKIP LOCKED`](/anotacoes/construcao/postgresql/#próprio-do-postgresql) já é uma fila. RabbitMQ e Kafka entram quando ela não bastar.

## Registrar decisões

Daqui a seis meses ninguém lembra o motivo. Um arquivo curto por decisão, no próprio repositório:

```md
# 3. Fila no PostgreSQL

Contexto: enviamos uns 200 e-mails por dia e já temos o banco.
Decisão: tabela `tarefa` com SKIP LOCKED, sem RabbitMQ.
Consequências: nada novo para manter. Rever acima de 50 por segundo.
```
