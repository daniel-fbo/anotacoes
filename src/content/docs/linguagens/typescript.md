---
title: TypeScript
description: Tipos e interfaces, generics, narrowing, promises, módulos, array methods.
---

TypeScript é JavaScript com tipos. O propósito é achar erros antes de rodar: os tipos são conferidos no editor e somem na compilação. Serve para o front-end e, com o Node, também para o servidor.

Um campo com nome trocado aparece no editor, e não na tela do usuário. Os tipos só valem dentro do seu código, porém. O que chega de uma API é uma promessa, e precisa ser conferido.

## Comandos

| Comando | O que faz | Quando usar |
| --- | --- | --- |
| `npx tsc --init` | Cria o `tsconfig.json`. | Projeto novo sem modelo pronto. |
| `npx tsc --noEmit` | Só confere os tipos. | CI e antes do commit: Vite e outros não conferem. |
| `npm ci` | Instala exatamente o que está no lockfile. | CI e logo após clonar. Apaga a `node_modules`. |
| `npm install` | Instala e pode atualizar o lockfile. | Adicionar pacote: `npm install -D <pacote>`. |
| `npm run <script>` | Roda um script do `package.json`. | `npm run dev`; argumentos vão depois de `--`. |

## Tipos

| Sintaxe | O que faz | Quando usar |
| --- | --- | --- |
| `interface` | Descreve a forma de um objeto. | Objetos e props. |
| `type` | Dá nome a qualquer tipo. | Uniões e tipos derivados. |
| `\|` | União: um ou outro. | `string \| null`, `"aberto" \| "fechado"`. |
| `&` | Interseção: tudo ao mesmo tempo. | Juntar dois tipos. |
| `unknown` | Qualquer coisa, mas obriga a conferir antes. | Dados de fora e `catch`; no lugar de `any`. |
| `never` | Nunca acontece. | Garantir que o `switch` cobriu todos os casos. |
| `as const` | Mantém os valores literais e somente leitura. | Listas de opções das quais sai um tipo. |
| `satisfies` | Confere o tipo sem perder o detalhe. | Objetos de configuração. |
| `keyof` | União das chaves de um tipo. | `<K extends keyof T>(chave: K)`. |
| `typeof` | Tipo de um valor que já existe. | Tirar o tipo de uma constante. |

## Tipos utilitários

| Tipo | O que faz | Quando usar |
| --- | --- | --- |
| `Partial<T>` | Torna tudo opcional. | Atualização parcial. |
| `Required<T>` | Torna tudo obrigatório. | Depois de aplicar os padrões. |
| `Readonly<T>` | Impede atribuir aos campos; só no primeiro nível. | Estado que não deve mudar. |
| `Pick<T, K>` | Fica só com alguns campos. | Resumo de um objeto. |
| `Omit<T, K>` | Tira alguns campos. | Criação sem o `id`. |
| `Record<K, V>` | Objeto com chaves `K` e valores `V`. | Tabela de opções, cobrando todas as chaves. |
| `ReturnType<T>` | Tipo do retorno de uma função. | A biblioteca não exporta o tipo. |
| `Awaited<T>` | Tipo de dentro da `Promise`. | `Awaited<ReturnType<typeof buscar>>`. |

## Narrowing

Dentro de um `if`, o TypeScript descarta os tipos que não cabem mais. O campo `tipo` em comum é o jeito mais seguro:

```ts
type Resultado =
  | { tipo: "ok"; pedido: Pedido }
  | { tipo: "erro"; mensagem: string };

function mostrar(r: Resultado) {
  if (r.tipo === "erro") return r.mensagem;
  return r.pedido.id; // aqui só pode ser "ok"
}
```

| Sintaxe | O que faz | Quando usar |
| --- | --- | --- |
| `typeof x === "string"` | Separa tipos básicos. | `string \| number`. |
| `"campo" in x` | Separa pelo campo que só um tem. | Objetos sem o campo `tipo`. |
| `x instanceof Erro` | Separa por classe. | No `catch`, onde o erro é `unknown`. |
| `x?.y` e `x ?? padrao` | Param no nulo; dão um valor no lugar dele. | `??` só troca `null` e `undefined`; `\|\|` também troca `0` e `""`. |

## Generics

```ts
function primeiro<T>(itens: T[]): T | undefined {
  return itens[0];
}
function campo<T, K extends keyof T>(obj: T, chave: K): T[K] {
  return obj[chave]; // só aceita chaves que existem em obj
}
```

Use quando o tipo de saída depende do de entrada. Se o `T` aparece uma vez só, ele não serve para nada.

## Métodos de array

| Método | O que faz | Quando usar |
| --- | --- | --- |
| `map` | Transforma cada item em outro. | Produtos em nomes. |
| `filter` | Fica com os que passam no teste. | Só os pagos. |
| `find` | Primeiro que passa, ou `undefined`. | Buscar por id. |
| `some`, `every` | Algum passa? Todos passam? | `itens.some((i) => i.esgotado)`. |
| `reduce` | Junta tudo em um valor. | Soma. Se ficou difícil de ler, use `for`. |
| `includes` | Diz se o valor está na lista. | Lista de textos ou números. |
| `toSorted` | Devolve uma cópia em ordem. | `sort` altera o original. Números: `toSorted((a, b) => a - b)`. |
| `flatMap` | `map` que junta as listas. | Todos os itens de todos os pedidos. |
| `Object.groupBy` | Agrupa por uma chave. | Pedidos por status. |

`map` com `async` devolve promessas: `await Promise.all(ids.map(buscar))`. O `forEach` não espera.

## Módulos

| Sintaxe | O que faz | Quando usar |
| --- | --- | --- |
| `export function f` | Exporta com nome. | Padrão: a IDE acha e renomeia. |
| `export default` | Exporta um só, sem nome fixo. | Quando a ferramenta exige, como páginas do Next. |
| `import { f } from "./x"` | Traz pelo nome. | Uso comum. |
| `import type { T }` | Traz só o tipo; some ao compilar. | Evita carregar um arquivo à toa. |
| `await import("./x")` | Carrega na hora. | Parte pesada que nem todos abrem. |

## Assíncrono

| Sintaxe | O que faz | Quando usar |
| --- | --- | --- |
| `async` e `await` | Espera uma `Promise` sem travar. | Em laço, espera um por vez: veja `Promise.all`. |
| `Promise.all` | Espera todas; falha se uma falhar. | Buscas independentes ao mesmo tempo. |
| `Promise.allSettled` | Espera todas e diz o resultado de cada. | Uma falha não pode derrubar o resto. |
| `AbortController` | Cancela um `fetch`. | Usuário saiu da tela ou digitou outra busca. |

## tsconfig.json

| Opção | O que faz | Quando usar |
| --- | --- | --- |
| `strict` | Liga o conjunto de checagens rigorosas. | Sempre. |
| `target` | Versão do JavaScript gerado. | Conforme o navegador ou Node mais antigo aceito. |
| `module` | Formato dos módulos. | `nodenext` no Node; `esnext` ou `preserve` com bundler. |
| `moduleResolution` | Como achar os arquivos importados. | `bundler` com Vite; `nodenext` no Node. |
| `noUncheckedIndexedAccess` | `lista[i]` passa a incluir `undefined`. | Projeto novo: pega erros que o `strict` não vê. |

## Escolhas

| Opção | Quando usar | Prós | Contras |
| --- | --- | --- | --- |
| `interface` | Objetos, sobretudo se outros vão estender. | `extends` claro e erros mais legíveis. | Não faz união; duas com o mesmo nome se fundem. |
| `type` | Uniões, tuplas e tipos calculados. | Expressa qualquer tipo. | Não pode ser reaberto. |
| `enum` | Projeto que já usa. | Nome e valor em um lugar. | Gera código; não funciona onde só se apagam os tipos. |
| União de literais | Opções fixas. Escolha padrão. | Some na compilação; autocompleta. | Para listar os valores, precisa de um array `as const`. |

## Conceitos

| Conceito | O que é | Quando usar |
| --- | --- | --- |
| Tipagem estrutural | Vale a forma, não o nome do tipo. | Dois tipos com os mesmos campos são compatíveis. |

Tipos somem ao executar: valide o que vem de fora (API, formulário) com código ou uma biblioteca como o Zod.
