---
title: Testes
description: Unitários, integração, ponta a ponta, mocks, cobertura, o que testar, TDD.
---

Teste automatizado é código que usa o seu código e confere o resultado. Escreve-se uma vez e roda a cada mudança, em segundos, sem ninguém clicar em nada.

O maior ganho não é achar erro novo, é poder mudar o que já existe sem medo de quebrar. Para isso, ele deve conferir **o que** o código faz, e não **como**: teste que falha a cada refatoração só atrapalha. Há três alturas, e a base é a mais larga:

<figura nome="piramide" />

## Unitários

Uma regra, sem banco nem rede. Três partes: prepara, executa, confere.

```python
def test_frete_gratis_acima_de_200():
    pedido = Pedido(itens=[Item(preco=250)])

    frete = calcular_frete(pedido)

    assert frete == 0
```

- O nome diz a situação e o resultado: ao falhar, já se sabe o que quebrou.
- Um motivo para falhar por teste.
- Nada de hora atual, sorteio ou ordem: receba a data por parâmetro.

## Integração

Partes reais juntas: a consulta no banco de verdade, a rota com validação e JSON. É onde aparecem os erros que o unitário não vê.

| O que testar | Prefira | Por quê |
| --- | --- | --- |
| Repositório e migrações | O mesmo banco da produção, com [Testcontainers](/anotacoes/qualidade/testcontainers/) | H2 e SQLite aceitam coisas que o PostgreSQL recusa. |
| Rota da API | Cliente de teste do framework | Pega validação, status e formato do JSON sem abrir porta. |
| Serviço de terceiros | Servidor falso, como o WireMock | O real cobra, limita e cai. |

Cada teste cria os próprios dados. Depender do que outro deixou gera o teste que falha às vezes.

## Ponta a ponta

Abre o navegador e usa o sistema como uma pessoa. Só para o que não pode quebrar: entrar, comprar, pagar.

```ts
test("compra um produto", async ({ page }) => {
  await page.goto("/produtos/caneca");
  await page.getByRole("button", { name: "Adicionar" }).click();
  await page.getByRole("link", { name: "Carrinho" }).click();
  await expect(page.getByText("Caneca")).toBeVisible();
});
```

O exemplo é Playwright. Busque pelo que a pessoa vê (texto e papel), não por classe do CSS. Nunca use `sleep`: espere o elemento.

## Mocks

Objetos falsos no lugar dos de verdade. Bons para o que é lento, custa dinheiro ou é difícil de provocar, como um cartão recusado.

| Tipo | O que é | Exemplo |
| --- | --- | --- |
| *Stub* | Devolve uma resposta combinada. | "O pagamento foi recusado". |
| *Mock* | Registra como foi chamado, e o teste confere. | "O e-mail foi enviado uma vez". |
| *Fake* | Funciona de verdade, mais simples. | Repositório em memória. |
| *Spy* | O objeto real, com registro das chamadas. | Contar quantas vezes consultou. |

Falsifique o que é **seu** e fica na borda: a interface `Pagamento`, não a biblioteca do banco. Se o teste tem mais mock que verificação, ele testa os mocks.

## Cobertura

Porcentagem do código que os testes executam. Mostra o que **não** foi testado; não prova que o resto está certo.

| Situação | O que é | O que fazer |
| --- | --- | --- |
| Regra de negócio sem cobertura | Risco de verdade. | Comece por aqui. |
| 100% sem nenhum `assert` | O número engana. | Troque um sinal no código: se nada falhar, o teste não vale. |
| Meta fixa de 90% | Gera teste de getter. | Exija que a cobertura não caia em código novo. |

## O que testar

| Caso | O que é | Exemplo |
| --- | --- | --- |
| Caminho feliz | O uso normal. | Compra com um item. |
| Limites | Antes, no e depois do ponto em que muda. | Frete grátis: 199,99, 200 e 200,01. |
| Vazio e repetido | Nada, um, muitos, duplicado. | Carrinho vazio; o mesmo item duas vezes. |
| Entrada inválida | O que deve ser recusado. | Quantidade negativa. |
| Permissão | Quem não pode. | Ver o pedido de outra pessoa dá 404. |
| Erro já corrigido | Todo `fix` traz um teste. | Falha antes da correção e passa depois. |

## TDD

Escreva um teste que falha, faça passar do jeito mais simples, arrume o código. Repita em passos de minutos.

Ajuda em regra com muitos casos e em correção de erro. Atrapalha quando você ainda não sabe o que quer: explore primeiro, jogue fora e então faça com testes.
