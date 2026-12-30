---
title: Java
description: POO, coleções, generics, exceções, streams, Optional, threads.
---

Java foi feita para o mesmo programa rodar em qualquer sistema. É orientada a objetos, com tipos verificados na compilação, e roda sobre a JVM: o `.jar` funciona onde houver Java instalado. A memória é liberada sozinha, pelo coletor de lixo.

É muito usada em sistemas de empresas, que são grandes e vivem muitos anos. Os tipos e as ferramentas ajudam a mudar código escrito por outra pessoa sem medo. As versões recentes, com `record`, `switch` e streams, cortaram boa parte do texto repetitivo.

## Comandos

| Comando | O que faz | Quando usar |
| --- | --- | --- |
| `javac <Arquivo.java>` | Compila para `.class`. | Exercício sem Maven nem Gradle. |
| `java <Classe>` | Executa a classe; também aceita `java Arquivo.java` direto. | Testar algo rápido. |
| `java -jar <arquivo.jar>` | Executa um `.jar`. | Rodar a aplicação empacotada. |
| `jshell` | Terminal interativo. | Experimentar uma API. |
| `jar tf <arquivo.jar>` | Lista o conteúdo do `.jar`. | Conferir se um arquivo entrou no pacote. |

## POO

| Ideia | O que é | Exemplo |
| --- | --- | --- |
| Encapsulamento | O objeto cuida do próprio estado. | `conta.sacar(50)` confere o saldo; não há `setSaldo`. |
| Herança | A filha recebe tudo da mãe: "é um". | `class Poupanca extends Conta`. Use pouco: amarra as duas. |
| Composição | O objeto tem outros: "tem um". | `Pedido` tem uma lista de `Item`. É a escolha comum. |
| Polimorfismo | A mesma chamada, um comportamento por classe. | `frete.calcular(p)` vale para qualquer `Frete`. |
| Abstração | Mostrar o quê, esconder o como. | Quem usa `List` não sabe se é `ArrayList`. |

## Coleções

| Classe | Quando usar | Prós | Contras |
| --- | --- | --- | --- |
| `ArrayList` | Lista padrão. | Acesso O(1); compacta. | Inserir no começo é O(n). |
| `LinkedList` | Quase nunca. | Insere nas pontas em O(1). | Acesso O(n); `ArrayDeque` é melhor. |
| `ArrayDeque` | Pilha ou fila. | Mais rápida que `Stack` e `LinkedList`. | Não aceita `null`. |
| `HashMap` | Chave e valor. | O(1) em média. | Sem ordem; exige `equals` e `hashCode` corretos. |
| `LinkedHashMap` | Manter a ordem de inserção. | Ordem previsível; serve de cache LRU. | Um pouco mais de memória. |
| `TreeMap` | Chaves em ordem ou busca por vizinho. | `floorKey`, `ceilingKey`, `subMap`. | O(log n). |
| `HashSet` | Únicos, sem ordem. | O(1) em média. | Mesma exigência de `equals` e `hashCode`. |
| `TreeSet` | Únicos, em ordem. | `first`, `floor`, `ceiling`. | O(log n). |
| `PriorityQueue` | Sempre o menor. | O(log n) para inserir e tirar. | Percorrer não sai em ordem. |

## Streams

| Operação | O que faz | Quando usar |
| --- | --- | --- |
| `filter` | Mantém os que passam na condição. | Cedo na cadeia, para reduzir o trabalho. |
| `map` | Transforma cada item. | Entidade para DTO. |
| `flatMap` | Transforma cada item em vários e junta tudo. | Lista de listas em uma só. |
| `reduce` | Combina tudo em um valor. | Sem função pronta; para somas, `mapToInt(...).sum()`. |
| `collect` | Junta em uma coleção ou texto. | `Collectors.toMap`, `Collectors.joining(", ")`. |
| `toList` | Junta em uma lista que não pode ser alterada. | Fim comum da cadeia (Java 16 ou mais novo). |
| `groupingBy` | Agrupa em um `Map`, dentro do `collect`. | Contar por categoria: `groupingBy(f, counting())`. |
| `sorted` | Ordena. | `sorted(Comparator.comparing(Pessoa::nome))`. |

## Sintaxe

| Sintaxe | O que faz | Quando usar |
| --- | --- | --- |
| `record` | Classe de dados imutável, já com `equals`, `hashCode` e `toString`. | DTO e valores. Não serve para entidade JPA. |
| `sealed` | Limita quem pode herdar. | Conjunto fechado de casos; o `switch` cobra todos. |
| `switch` com `->` | Devolve valor e não cai no próximo caso. | No lugar de `if` encadeado ou `switch` antigo. |
| `instanceof` com padrão | Testa e já converte: `if (o instanceof Gato g)`. | Evitar a conversão manual. |
| `var` | Deduz o tipo da variável local. | O tipo já está claro à direita. |
| `try-with-resources` | Fecha o recurso no fim, mesmo com erro. | Arquivo, conexão: tudo que é `AutoCloseable`. |
| `final` | Impede reatribuir, sobrescrever ou herdar. | Campos injetados. O objeto apontado ainda pode mudar. |
| `static` | Pertence à classe, não ao objeto. | Constantes e funções sem estado. |

## Generics

| Sintaxe | O que faz | Quando usar |
| --- | --- | --- |
| `class Caixa<T>` | O tipo é escolhido por quem usa. | Estrutura que serve para qualquer tipo, sem `cast`. |
| `<T extends Comparable<T>>` | Só aceita tipos que se comparam. | O método precisa chamar `compareTo`. |
| `List<? extends Number>` | Lista de `Number` ou de um subtipo. | Só vai **ler** dela. |
| `List<? super Integer>` | Lista que aceita `Integer`. | Só vai **gravar** nela. |

O tipo some ao compilar: não existe `new T()` nem `x instanceof List<String>` a partir de um `Object`.

## Exceções

| Sintaxe | O que faz | Quando usar |
| --- | --- | --- |
| `throw new X("...")` | Interrompe e sobe até alguém tratar. | Dado inválido, regra quebrada. Ponha o valor na mensagem. |
| `throws IOException` | Avisa que o método pode lançar uma *checked*. | Quem chama é obrigado a tratar ou repassar. |
| `catch (A \| B e)` | Trata dois tipos do mesmo jeito. | Só o que você sabe resolver ali. |
| `new X("...", causa)` | Embrulha, guardando o erro original. | Trocar por uma exceção sua. Sem a causa, perde-se o `Caused by`. |
| `finally` | Roda sempre. | Raro: para fechar recursos, `try-with-resources`. |

## Optional

| Método | O que faz | Quando usar |
| --- | --- | --- |
| `ofNullable` | Cria a partir de valor que pode ser nulo. | Integrar com código que devolve `null`. |
| `map` | Transforma, se houver valor. | `usuario.map(Usuario::nome)`. |
| `orElse` | Devolve um valor padrão, sempre calculado. | Padrão é uma constante. |
| `orElseGet` | Calcula o padrão só se precisar. | O padrão custa caro, como uma consulta. |
| `orElseThrow` | Lança exceção se vazio. | "Não encontrado" no serviço. |

## Concorrência

| Recurso | O que faz | Quando usar |
| --- | --- | --- |
| `ExecutorService` | Executa tarefas em um grupo de threads. | No lugar de criar `Thread` à mão. |
| `CompletableFuture` | Encadeia e combina resultados assíncronos. | Duas chamadas externas ao mesmo tempo. |
| `synchronized` | Uma thread por vez no bloco. | Proteger estado compartilhado simples. |
| `Thread.ofVirtual()` | Thread leve, gerida pela JVM (Java 21). | Muitas esperas de rede ou banco; não acelera cálculo. |

## Escolhas

| Opção | Quando usar | Prós | Contras |
| --- | --- | --- | --- |
| Interface | Definir um contrato. | A classe pode ter várias. | Sem estado. |
| Classe abstrata | Compartilhar estado e código entre parentes. | Reaproveita campos e construtor. | Só uma por classe; acopla. |
| Exceção checked | Falha que quem chama consegue tratar. | O compilador cobra. | Polui assinaturas; ruim com lambdas. |
| Exceção unchecked | Erro de programação ou regra violada. | Código limpo; padrão no Spring. | Fácil esquecer de tratar. |

## Conceitos

| Conceito | O que é | Quando usar |
| --- | --- | --- |
| JVM, JRE e JDK | A JVM executa; a JRE soma as bibliotecas; o JDK soma o compilador. | Desenvolver exige JDK; a imagem final pode ter só a JRE. |
| Garbage collector | Libera objetos que ninguém alcança. | Ainda há vazamento: uma lista estática que só cresce. |
| Generics | Tipos como parâmetro, conferidos só na compilação. | `List<? extends T>` para ler, `List<? super T>` para escrever. |
| `equals` e `hashCode` | Dizem se dois objetos são iguais e onde ficam no hash. | Defina sempre os dois juntos; `record` já traz. |
| Imutabilidade | O objeto não muda depois de criado. | Seguro entre threads e como chave de `Map`. |
