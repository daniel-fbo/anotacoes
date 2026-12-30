---
title: UX e interfaces
description: Fluxos, wireframes, heurísticas de Nielsen, acessibilidade.
---

UX é a experiência de quem usa o sistema; a interface é a parte que se vê e toca. O propósito das duas é a pessoa conseguir o que veio fazer sem precisar pensar na tela. Uma tela bonita que ninguém entende tem boa aparência e UX ruim.

Isso não é só trabalho de designer. É quem programa que decide o que aparece enquanto carrega, o texto do erro e se dá para usar o teclado. Algumas regras simples já evitam a maioria dos problemas, e testar no papel custa muito menos que refazer a tela.

## Fluxos

Antes das telas, desenhe o caminho da pessoa até o objetivo. Cada passo é uma chance de desistir: corte o que puder.

```text
Produto → Carrinho → Endereço → Pagamento → Confirmação
                        │           │
                        │           └─ recusado: tenta outro cartão, sem perder o carrinho
                        └─ sem cadastro: compra como visitante
```

Toda tela com dados tem cinco estados. O protótipo costuma mostrar só o último:

| Estado | O que é | O que fazer |
| --- | --- | --- |
| Vazio | Ainda não há nada. | Diga o que é e o próximo passo: "Nenhum pedido. Ver produtos". |
| Carregando | A resposta não chegou. | Até 1 s, nada; depois, um esqueleto da tela. |
| Erro | Falhou. | O que houve e como sair, sem apagar o que foi digitado. |
| Parcial | Muito mais ou menos dados que o esperado. | Teste com nome de 80 letras, zero e mil itens. |
| Ideal | Tudo certo. | O que você já desenhou. |

## Wireframes

<figura nome="wireframe" />

| Opção | Quando usar | Prós | Contras |
| --- | --- | --- | --- |
| Wireframe | Decidir o que aparece e em que ordem. | Minutos no papel; ninguém tem pena de jogar fora. | Não mostra se é agradável. |
| Mockup | Definir cores, letras e espaços. | É o que será construído. | Caro de mudar; a conversa vira gosto. |
| Protótipo clicável | Testar o fluxo com alguém. | Acha problemas antes do código. | Parece pronto e cria expectativa. |

Teste com cinco pessoas, sem explicar nada: peça "compre uma caneca" e observe onde elas travam.

## Heurísticas de Nielsen

Dez perguntas para revisar qualquer tela sozinho.

| Heurística | O que é | Exemplo |
| --- | --- | --- |
| Visibilidade do estado | O sistema diz o que está acontecendo. | "Enviando 3 de 10"; botão que muda ao clicar. |
| Linguagem do usuário | Palavras de quem usa, não do banco. | "Pedido não encontrado", não "null reference". |
| Controle e liberdade | Dá para desfazer e sair. | "E-mail apagado. Desfazer". |
| Consistência | A mesma coisa tem o mesmo nome e lugar. | Não alternar entre "Salvar" e "Gravar". |
| Prevenção de erros | Impedir é melhor que avisar. | Calendário que não deixa escolher data passada. |
| Reconhecer, não lembrar | Mostrar as opções em vez de exigir memória. | Buscas recentes; resumo do pedido ao pagar. |
| Flexibilidade | Atalhos para quem já conhece. | `Ctrl K` abre a busca. |
| Estética enxuta | O que não ajuda atrapalha. | Uma ação principal por tela. |
| Ajuda com erros | Dizer o que houve e como resolver. | "A senha precisa de 8 caracteres; faltam 2". |
| Documentação | Ajuda curta, no lugar da dúvida. | Texto embaixo do campo, não um manual. |

## Acessibilidade

Serve a quem não enxerga ou não usa mouse, e também a quem está no sol ou com uma mão só. HTML correto já resolve a maior parte.

| Item | O que fazer | Por quê |
| --- | --- | --- |
| Teclado | Percorra a tela só com `Tab`, `Enter` e `Esc`. | Muita gente não usa mouse. `<div>` com clique não recebe foco. |
| Foco visível | Nunca `outline: none` sem algo no lugar. | Sem ele, não se sabe onde está. |
| Contraste | 4,5:1 no texto comum; 3:1 no grande. | Cinza-claro no branco some no sol. |
| Campos | Todo campo com `<label>`; `placeholder` não conta. | O leitor de tela lê o rótulo; o `placeholder` some ao digitar. |
| Imagens | `alt` com o que a imagem diz; `alt=""` se for enfeite. | Sem `alt`, o leitor pode ler o nome do arquivo. |
| Cor | Nunca como única pista. | Erro só em vermelho não existe para daltônicos: ponha ícone ou texto. |
| Área de toque | 24 px no mínimo; 44 px é confortável. | Dedo não é ponteiro. |
| Movimento | Respeite `prefers-reduced-motion`. | Animação pode causar enjoo. |

Para conferir: Lighthouse no navegador e, depois, a tela só com o teclado.
