---
title: Processos
description: Scrum, Kanban, XP, estimativas, definição de pronto.
---

Processo é o combinado sobre como o trabalho anda: quem decide a prioridade, em que tamanho as tarefas são cortadas, quando se mostra o resultado. Scrum, Kanban e XP são três combinados conhecidos.

Todos existem pelo mesmo motivo, que é descobrir cedo que algo está errado, enquanto ainda é barato mudar. Se uma reunião ou um quadro não ajuda nisso, corte.

| Opção | Quando usar | Prós | Contras |
| --- | --- | --- | --- |
| Scrum | Produto em construção, com time fixo. | Ritmo e entrega a cada sprint. | Reuniões; mudança no meio da sprint atrapalha. |
| Kanban | Trabalho que chega a qualquer hora: suporte, manutenção, projeto solo. | Leve; mostra onde o trabalho para. | Sem prazo natural, é fácil se perder. |
| XP | O problema é a qualidade do código. | Práticas técnicas que os outros não têm. | Exige disciplina e o time todo dentro. |

Dá para misturar: sprints do Scrum, limite do Kanban e testes do XP é uma combinação comum.

## Scrum

<figura nome="scrum" />

| Evento | O que é | Por quê |
| --- | --- | --- |
| *Planning* | O time escolhe o objetivo e o que cabe na sprint. | Todos sabem o que é prioridade. |
| *Daily* | 15 minutos por dia, entre quem faz. | Achar bloqueio, não prestar contas ao chefe. |
| *Review* | Mostrar o que funciona a quem pediu. | Corrigir o rumo cedo. |
| *Retrospectiva* | Conversar sobre como o time trabalha. | Saia com uma ou duas mudanças, não com dez. |

| Papel | O que faz | Exemplo |
| --- | --- | --- |
| *Product Owner* | Decide a ordem do backlog. | "Pix antes de cartão." |
| *Scrum Master* | Tira obstáculos e cuida do processo. | Consegue o acesso que está travando o time. |
| Desenvolvedores | Decidem como fazer e quanto cabe. | "Cabem cinco histórias, não oito." |

## Kanban

<figura nome="kanban" />

| Conceito | O que é | Quando usar |
| --- | --- | --- |
| Limite de WIP | Máximo de cartões em cada coluna. | Comece com um ou dois por pessoa. Trabalho pela metade não vale nada. |
| Puxar | Pega-se algo novo só quando abre vaga. | Coluna cheia: ajude a revisar em vez de começar. |
| *Lead time* | Tempo do pedido até a entrega. | O que interessa a quem pediu. |
| *Cycle time* | Tempo do início do trabalho até a entrega. | Prever: "85% saem em até quatro dias". |

## XP

| Prática | O que é | Quando usar |
| --- | --- | --- |
| [TDD](/anotacoes/qualidade/testes/#tdd) | Escrever o teste antes do código. | Regra de negócio com muitos casos. |
| Programação em par | Duas pessoas na mesma tarefa. | Parte difícil, ou alguém chegando no time. |
| [Integração contínua](/anotacoes/entrega/ci-cd/) | Juntar o código todo dia, com testes. | Sempre: branch longa vira conflito. |
| [Refatoração](/anotacoes/construcao/codigo-limpo/#refatoração) | Arrumar um pouco a cada mudança. | Em vez de parar um mês para "limpar tudo". |
| Entregas pequenas | Publicar pouco e com frequência. | Fica fácil achar o que quebrou. |
| Código de todos | Qualquer um pode mudar qualquer parte. | Evita que só uma pessoa entenda um módulo. |

## Estimativas

Estimativa é uma faixa, não uma promessa. "De três a cinco dias" é mais honesto que "quatro".

| Opção | Quando usar | Prós | Contras |
| --- | --- | --- | --- |
| Pontos | Time estável, que mede quanto entrega por sprint. | Compara tarefas em vez de adivinhar horas. | Não servem para comparar times. |
| P, M, G | Visão geral de muitas ideias. | Minutos para dezenas de itens. | Pouca precisão. |
| Horas ou dias | Tarefa pequena e conhecida. | Todos entendem. | Quase sempre otimista: esquece revisão e testes. |
| Contar itens | Histórias já de tamanho parecido. | Sem reunião de estimativa. | Exige histórico. |

- Passou de dois dias? Quebre em partes.
- Nunca fez aquilo? Reserve um tempo fechado para pesquisar e só depois estime.
- Números muito diferentes no time? Os extremos explicam: alguém sabe algo que os outros não sabem.

## Definição de pronto

Lista única para toda tarefa. Evita o "está pronto, só falta testar". Uma boa para começar:

- Atende aos critérios de aceitação.
- Tem testes, e a CI passou.
- Outra pessoa revisou.
- Erros são tratados e aparecem no log.
- README, migração e `.env.example` estão atualizados.
- Está na `main` e funcionando em homologação.
