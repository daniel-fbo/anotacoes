---
title: TypeScript
---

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
| Narrowing | O tipo se estreita depois de um teste. | `if (typeof x === "string")`, `"id" in obj`. |
| Generics | Tipo como parâmetro. | A saída depende do tipo da entrada. |
| Tipagem estrutural | Vale a forma, não o nome do tipo. | Dois tipos com os mesmos campos são compatíveis. |
| União discriminada | União com um campo que diz qual caso é. | `{ estado: "erro"; mensagem: string }`: combina com `switch`. |

Tipos somem ao executar: valide o que vem de fora (API, formulário) com código ou uma biblioteca como o Zod.
