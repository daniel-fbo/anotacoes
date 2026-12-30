---
title: Front-end
description: HTML, CSS, flexbox e grid, responsividade, DOM, fetch, componentes, estado.
---

Front-end é a parte que roda no navegador de quem usa. São três linguagens com papéis separados: HTML diz **o que é**, CSS diz **como aparece** e JavaScript diz **o que acontece**.

Você não controla o ambiente: a tela pode ter 360 ou 2.560 pixels, a rede pode cair e a pessoa pode não usar mouse. Quanto mais se resolve nas primeiras camadas, menos quebra. Um `<button>` já traz foco e teclado, que uma `<div>` precisaria imitar.

## HTML

A tag certa já vem com teclado, leitor de tela e celular funcionando.

| Tag | O que é | Quando usar |
| --- | --- | --- |
| `<button>` | Ação na página. | Tudo que se clica e não muda de endereço. Em formulário, ponha `type="button"` se não for enviar. |
| `<a href>` | Ida a outro endereço. | Navegar. Permite abrir em outra aba. |
| `<main>`, `<nav>`, `<header>`, `<footer>` | Regiões da página. | Uma `<main>` por página. |
| `<h1>` a `<h6>` | Títulos, em ordem. | Pela hierarquia, não pelo tamanho da letra. |
| `<label>` | Nome de um campo. | Todo campo: `<label>E-mail <input type="email"></label>`. |
| `<input type>` | `email`, `number`, `date`, `tel`, `search`. | O celular abre o teclado certo. |
| `<form>` | Grupo de campos com envio. | O `Enter` funciona sozinho; valide com `required`, `min`, `pattern`. |
| `<dialog>` | Janela por cima da página. | `showModal()` já prende o foco e fecha com `Esc`. |
| `<details>` | Trecho que abre e fecha. | Perguntas frequentes, sem JavaScript. |
| `<div>`, `<span>` | Nada: só agrupam. | Quando nenhuma outra serve. |

## CSS

| Conceito | O que é | Quando usar |
| --- | --- | --- |
| Caixa | Conteúdo, `padding`, `border`, `margin`, de dentro para fora. | Ponha `box-sizing: border-box` em tudo: a largura passa a incluir a borda. |
| Especificidade | Id vence classe, que vence tag. Empate: vale a última regra. | Use só classes e quase nunca haverá briga. |
| Herança | Cor e letra passam para os filhos; margem e borda, não. | Defina a fonte uma vez, no `body`. |
| `rem` | Tamanho relativo à letra da página. | Letras e espaços: respeita o zoom do usuário. |
| `--cor: #1f5a78` | Variável; usa-se com `var(--cor)`. | Paleta e tema escuro: troque a variável, não cem regras. |
| `position: sticky` | Rola até encostar e fica. | Cabeçalho de tabela. Não funciona se um pai tiver `overflow: hidden`. |
| `position: absolute` | Sai do fluxo; mede-se pelo pai com `position`. | Selo no canto de um cartão. |
| `z-index` | Quem fica por cima. | Só vale para itens posicionados, flex ou grid. |

## Flexbox e grid

<figura nome="flex" />

| Opção | Quando usar | Prós | Contras |
| --- | --- | --- | --- |
| Flexbox | Uma direção: barra de botões, menu, ícone com texto. | O conteúdo decide o tamanho. | Alinhar linhas **e** colunas vira remendo. |
| Grid | Duas direções: página inteira, galeria, formulário. | Colunas alinhadas de verdade. | Mais coisa para lembrar. |

```css
.centro  { display: grid; place-items: center; }
.barra   { display: flex; gap: 1rem; align-items: center; }
.barra .fim { margin-left: auto; }               /* empurra para a direita */
.galeria {
  display: grid;                                 /* colunas sem media query */
  grid-template-columns: repeat(auto-fit, minmax(16rem, 1fr));
  gap: 1rem;
}
```

Espaço entre itens é com `gap`, não com `margin`.

## Responsividade

Escreva primeiro para o celular e acrescente colunas quando houver espaço. O contrário obriga a desfazer regras.

| Recurso | O que faz | Quando usar |
| --- | --- | --- |
| `<meta name="viewport" content="width=device-width">` | Faz o celular usar a largura real. | Sempre. Sem ela, tudo aparece minúsculo. |
| `@media (min-width: 48rem)` | Aplica só a partir daquela largura. | Passar de uma para duas colunas, quando o **conteúdo** pedir. |
| `max-width: 65ch` | Limita a linha a uns 65 caracteres. | Texto corrido: linha longa cansa. |
| `clamp(1rem, 4vw, 2rem)` | Valor que cresce com a tela, entre dois limites. | Títulos. |
| `img { max-width: 100%; height: auto }` | A imagem encolhe sem distorcer. | Sempre. |
| `@container` | Reage ao tamanho do pai, não da tela. | Cartão que aparece em lugares largos e estreitos. |

Rolando para o lado no celular? Quase sempre é largura fixa, imagem ou palavra comprida.

## DOM

A página como objetos que o JavaScript lê e altera.

| Sintaxe | O que faz | Quando usar |
| --- | --- | --- |
| `document.querySelector('.x')` | Primeiro elemento que casa com o seletor, ou `null`. | Achar um; `querySelectorAll` acha todos. |
| `el.addEventListener('click', f)` | Chama `f` quando acontecer. | Reagir a clique, `input`, `submit`. |
| `evento.preventDefault()` | Cancela o comportamento padrão. | Enviar o formulário com `fetch`. |
| `el.textContent = texto` | Troca o texto, sem interpretar HTML. | Sempre que o texto vier de fora. |
| `el.innerHTML = html` | Interpreta como HTML. | Só com conteúdo seu: com o do usuário, é [XSS](/anotacoes/qualidade/seguranca/#xss). |
| `el.classList.toggle('aberto')` | Põe ou tira uma classe. | Mude a classe e deixe o visual no CSS. |
| `el.closest('li')` | Sobe até o pai que casa. | Um só ouvinte na lista, em vez de um por item. |

## Fetch

O `fetch` só falha se a rede falhar. Um 404 ou 500 **não** dá erro: confira `ok`.

```ts
async function buscarPedidos(): Promise<Pedido[]> {
  const resposta = await fetch("/api/pedidos", {
    signal: AbortSignal.timeout(8000),
  });
  if (!resposta.ok) throw new Error(`HTTP ${resposta.status}`);
  return resposta.json();
}
```

Para enviar: `method: "POST"`, cabeçalho `Content-Type: application/json` e `body: JSON.stringify(dados)`. Desative o botão até a resposta, ou o clique duplo cria dois pedidos.

## Componentes

Um pedaço da tela com nome, que recebe dados e avisa o que aconteceu. Dados descem, eventos sobem.

```tsx
type Props = { produto: Produto; aoAdicionar: (id: number) => void };

function Cartao({ produto, aoAdicionar }: Props) {
  return (
    <article>
      <h3>{produto.nome}</h3>
      <button onClick={() => aoAdicionar(produto.id)}>Adicionar</button>
    </article>
  );
}
```

O exemplo é React; em Vue e Svelte a ideia é a mesma. Separe em componente quando algo se repete ou quando dá para explicar com um nome.

## Estado

O que a tela lembra. Quanto menos, melhor: a maioria dos erros de interface é a mesma informação guardada em dois lugares.

| Tipo | O que é | Exemplo |
| --- | --- | --- |
| Local | Só um componente usa. | Menu aberto, texto do campo. |
| No pai comum | Dois componentes precisam. | Filtro e lista: o estado sobe para o pai. |
| Na URL | A pessoa espera poder voltar ou compartilhar. | Busca, página, aba. |
| Do servidor | Cópia do que está no banco; envelhece. | Pedidos. TanStack Query cuida de cache e nova tentativa. |
| Global | Quase toda a tela usa. | Usuário logado, tema. |
| Derivado | Dá para calcular do resto. **Não guarde.** | Total do carrinho: some os itens ao desenhar. |
