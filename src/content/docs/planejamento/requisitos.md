---
title: Requisitos
description: Funcionais e não funcionais, histórias de usuário, critérios de aceitação, casos de uso, priorização.
---

Requisitos dizem o que o sistema precisa fazer e em que condições, combinado com quem vai usar ou pagar. São a ponte entre "preciso vender pela internet" e uma lista do que construir.

É onde o erro sai mais caro: o código pode ficar ótimo e não servir para ninguém. Não precisa virar um documento de cem páginas. Precisa responder a estas perguntas antes do primeiro commit:

| Pergunta | Por quê |
| --- | --- |
| Quem usa, e o que faz hoje sem isso? | O problema real costuma ser diferente do pedido. |
| O que acontece quando dá errado? | Metade do trabalho está nos casos que ninguém citou. |
| Quantos usuários, registros, acessos? | Dez e dez mil pedem projetos diferentes. |
| O que fica de fora? | O que não foi dito será cobrado. |
| Como saber que ficou pronto? | Sem isso, não termina. |

## Funcionais e não funcionais

Funcional é **o que** o sistema faz. Não funcional é **como**: rápido, seguro, no ar. Os segundos são esquecidos, e são os que mais pesam na arquitetura.

| Tipo | O que é | Exemplo |
| --- | --- | --- |
| Funcional | Uma ação que alguém consegue fazer. | O cliente cancela um pedido ainda não enviado. |
| Desempenho | Tempo e volume. | 95% das buscas respondem em até 500 ms. |
| Disponibilidade | Quanto pode ficar fora do ar. | 99,9% ao mês: cerca de 43 minutos. |
| Segurança | Quem acessa o quê. | Só o dono vê o próprio pedido. |
| Usabilidade | Facilidade para quem usa. | Comprar sem mouse, só com o teclado. |
| Restrição | Limite que já vem decidido. | Usar o PostgreSQL da empresa; seguir a LGPD. |

Todo requisito não funcional precisa de um número. "Ser rápido" não dá para testar.

## Histórias de usuário

Um pedido do ponto de vista de quem usa. O "para" é a parte que importa: às vezes há um jeito mais simples de chegar lá.

```text
Como cliente,
quero cancelar um pedido que ainda não foi enviado,
para não ter de devolver depois.
```

| Uma boa história é | O que é | O que fazer |
| --- | --- | --- |
| Independente | Dá para entregar sem esperar outra. | Junte ou reordene as que se travam. |
| Negociável | Diz o problema, não a tela. | Tire "botão azul no canto". |
| Valiosa | Alguém percebe a diferença. | "Criar a tabela" é tarefa, não história. |
| Estimável | O time entende o bastante para medir. | Falta saber algo? Pesquise antes, com prazo. |
| Pequena | Cabe em poucos dias. | Corte por caminho: primeiro pagar com Pix, depois com cartão. |
| Testável | Há como dizer se está pronta. | Escreva os critérios de aceitação. |

## Critérios de aceitação

As condições para a história estar pronta. Escreva antes do código: cada um vira um teste.

```gherkin
# language: pt
Funcionalidade: Cancelar pedido

  Cenário: pedido ainda não enviado
    Dado um pedido pago e não enviado
    Quando o cliente cancela
    Então o pedido fica "cancelado"
    E o valor é estornado

  Cenário: pedido já enviado
    Dado um pedido enviado
    Quando o cliente tenta cancelar
    Então ele vê "Pedido já enviado" e o caminho para devolver
```

Passe sempre por: vazio, limite, repetido, sem permissão e serviço externo fora do ar.

## Casos de uso

Mais detalhado que a história: descreve a conversa entre a pessoa e o sistema, com os desvios.

```text
Caso de uso: Finalizar compra
Ator: cliente com itens no carrinho

1. O cliente confirma o endereço.
2. O sistema calcula o frete.
3. O cliente escolhe a forma de pagamento.
4. O sistema cobra e cria o pedido.

2a. Endereço fora da área: avisa e volta ao passo 1.
4a. Pagamento recusado: mantém o carrinho e volta ao passo 3.
```

| Opção | Quando usar | Prós | Contras |
| --- | --- | --- | --- |
| História com critérios | A maioria das funcionalidades. | Curta; puxa conversa. | Fluxo longo se perde em pedaços. |
| Caso de uso | Fluxo com muitos desvios: pagamento, cadastro com aprovação. | Mostra o que pode dar errado em cada passo. | Demora a escrever e a manter. |

## Priorização

| Opção | Quando usar | Prós | Contras |
| --- | --- | --- | --- |
| MoSCoW | Fechar o que entra em uma versão. | Rápido; todos entendem. | Tudo tende a virar "obrigatório". |
| Valor × esforço | Escolher entre muitas ideias. | Mostra o que é barato e vale muito. | Os dois números são palpites. |
| Risco primeiro | Há algo que talvez nem funcione. | Descobre cedo, quando mudar é barato. | O começo tem pouco para mostrar. |

| MoSCoW | O que é | Exemplo |
| --- | --- | --- |
| *Must* | Sem isso não dá para lançar. | Pagar o pedido. |
| *Should* | Importante, mas há como contornar. | Receber o e-mail de confirmação. |
| *Could* | Bom de ter, se sobrar tempo. | Lista de desejos. |
| *Won't* | Fora desta versão, por escrito. | Programa de pontos. |

O conjunto dos *Must* é o MVP: a menor versão que já resolve o problema de alguém.
