---
title: Kotlin
description: Null safety, data classes, funções de extensão, coleções, coroutines.
---

Kotlin roda na JVM e usa qualquer biblioteca Java, com menos código e mais segurança: o compilador obriga a tratar o que pode ser nulo. É a linguagem recomendada pelo Google para Android e funciona bem com Spring.

Dá para adotar aos poucos, arquivo por arquivo, em um projeto Java. O que mais muda no dia a dia é lidar com nulos sem susto e escrever código assíncrono que se lê como se fosse comum, com as corrotinas.

## Sintaxe

| Sintaxe | O que faz | Quando usar |
| --- | --- | --- |
| `val` | Referência que não muda. | Padrão. |
| `var` | Referência que pode mudar. | Só quando precisar mesmo. |
| `data class` | Gera `equals`, `hashCode`, `toString` e `copy`. | Dados. Evite em entidade JPA. |
| `sealed interface` | Conjunto fechado de tipos. | Estados de tela: carregando, sucesso, erro. |
| `object` | Instância única. | Singleton ou caso sem dados de uma `sealed`. |
| `companion object` | Membros ligados à classe, como o `static`. | Constantes e funções de criação. |
| `when` | `switch` que devolve valor. | Com `sealed` ou `enum`, o compilador cobra todos os casos. |
| `by lazy` | Calcula no primeiro uso e guarda. | Valor caro que talvez nem seja usado. |
| `lateinit` | Promete iniciar depois; usar antes lança exceção. | Injeção e testes. Não aceita `Int` nem tipos nulos. |

## Nulos

| Operador | O que faz | Quando usar |
| --- | --- | --- |
| `?` | Marca o tipo que aceita nulo: `String?`. | A ausência é um caso real. |
| `?.` | Só chama se não for nulo; senão, dá nulo. | Encadear: `usuario?.endereco?.rua`. |
| `?:` | Dá um valor alternativo ao nulo. | `nome ?: "Sem nome"` ou `?: return`. |
| `!!` | Força e lança exceção se for nulo. | Quase nunca: indica que falta tratar o caso. |
| `as?` | Converte ou devolve nulo. | Conversão que pode falhar. |

## Funções de escopo

| Função | Quando usar | Prós | Contras |
| --- | --- | --- | --- |
| `let` | Agir só se não for nulo: `x?.let { }`. | Usa `it` e devolve o resultado do bloco. | Aninhado, fica confuso. |
| `run` | Calcular algo a partir do objeto. | Usa `this` e devolve o resultado. | O `this` pode confundir com o da classe. |
| `with` | Várias chamadas no mesmo objeto. | Lê bem: "com isto, faça". | Não trata nulo. |
| `apply` | Configurar um objeto recém-criado. | Usa `this` e devolve o próprio objeto. | Ruim para calcular outro valor. |
| `also` | Efeito extra, como um log. | Usa `it` e devolve o próprio objeto. | Fácil esconder efeito importante. |

## Funções de extensão

Acrescentam uma função a um tipo que não é seu, sem herdar. Por dentro é uma função comum: não enxerga o que é `private`.

```kotlin
fun Int.emReais() = "R$ %.2f".format(this / 100.0)

1990.emReais()   // R$ 19,90, conforme o idioma do sistema
```

## Coleções

| Função | O que faz | Quando usar |
| --- | --- | --- |
| `map` | Transforma cada item. | Entidade para DTO; `mapNotNull` descarta os nulos. |
| `filter` | Mantém os que passam na condição. | Antes do `map`. |
| `associateBy` | Cria um mapa a partir de uma chave única. | Buscar por `id`; chave repetida fica com o último. |
| `groupBy` | Agrupa em um mapa de listas. | Itens por categoria. |
| `fold` | Combina tudo a partir de um valor inicial. | Acumular; para somas, `sumOf`. |
| `firstOrNull` | Primeiro que passa, ou nulo. | Buscar sem risco de exceção. |
| `asSequence` | Processa item a item, sem listas no meio. | Lista grande com várias etapas. |

## Corrotinas

| Recurso | O que faz | Quando usar |
| --- | --- | --- |
| `suspend` | Função que pode pausar sem travar a thread. | Rede, banco e disco. |
| `launch` | Inicia uma corrotina sem resultado. | Disparar uma ação: `viewModelScope.launch`. |
| `async` | Inicia uma corrotina com resultado (`await`). | Duas buscas ao mesmo tempo. |
| `withContext` | Troca de dispatcher e devolve o resultado. | Levar trabalho pesado para fora da thread principal. |
| `runBlocking` | Trava a thread até terminar. | `main` e pontes com código comum; em testes, `runTest`. |
| `Flow` | Sequência de valores ao longo do tempo; só roda ao ser coletada. | Dados que mudam, como uma consulta observada. |
| `StateFlow` | Guarda o valor atual e avisa mudanças. | Estado de tela no `ViewModel`. |

## Dispatchers

| Dispatcher | Quando usar | Prós | Contras |
| --- | --- | --- | --- |
| `Dispatchers.Main` | Atualizar a tela no Android. | É a única que pode mexer na interface. | Trabalho longo trava o aplicativo. |
| `Dispatchers.IO` | Chamadas bloqueantes de rede, banco e arquivo. | Muitas threads para esperar. | Não acelera cálculo. |
| `Dispatchers.Default` | Cálculo pesado. | Uma thread por núcleo. | Esperas bloqueantes desperdiçam os núcleos. |

## Conceitos

| Conceito | O que é | Quando usar |
| --- | --- | --- |
| Null safety | Nulo faz parte do tipo e é conferido na compilação. | Cuidado com o que vem do Java: o compilador não garante. |
| Concorrência estruturada | Corrotinas vivem dentro de um escopo; cancelou, todas param. | Evite `GlobalScope`: nada a cancela. |
| Interoperabilidade com Java | Um chama o outro no mesmo projeto. | `@JvmStatic` e `@JvmOverloads` facilitam o uso pelo Java. |
