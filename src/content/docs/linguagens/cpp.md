---
title: C++
description: STL, referências, classes, RAII, smart pointers, templates.
---

C++ parte do C e acrescenta classes, tipos genéricos e uma biblioteca com estruturas e algoritmos prontos, sem perder velocidade. Serve para o que precisa de desempenho: jogos, navegadores, sistemas embarcados e programação competitiva.

A linguagem é enorme e guarda décadas de jeitos antigos de fazer cada coisa. A parte moderna é bem mais segura: `vector` no lugar de `malloc`, ponteiros inteligentes no lugar de `delete`.

## Compilar

| Comando | O que faz | Quando usar |
| --- | --- | --- |
| `g++ -std=c++20 -O2 -Wall -Wextra` | Compila com otimização e avisos. | Padrão, próximo do que os juízes usam. |
| `g++ -g -fsanitize=address,undefined` | Acusa acesso inválido e estouro de inteiro com sinal. | Runtime error ou resposta estranha. |
| `g++ -D_GLIBCXX_DEBUG` | Confere índices e iteradores da STL. | `v[i]` fora do limite; deixa bem mais lento. |

## Containers

| Container | Quando usar | Prós | Contras |
| --- | --- | --- | --- |
| `vector` | Escolha padrão. | Acesso O(1), ótimo para o cache. | Inserir no meio é O(n); crescer invalida iteradores. |
| `array` | Tamanho fixo na compilação. | Sem alocação. | Não cresce. |
| `deque` | Pôr e tirar nas duas pontas. | O(1) nas pontas e acesso por índice. | Mais lento que `vector` para percorrer. |
| `string` | Texto. | Cresce sozinha; `+`, `substr`, `find`. | `substr` copia; `s = s + c` em laço é O(n²): use `+=`. |
| `set` | Únicos e em ordem. | O(log n), com `lower_bound`. | Lento no cache. |
| `map` | Chave e valor em ordem de chave. | O(log n) garantido. | `m[k]` cria a chave se não existir. |
| `unordered_set` | Só saber se existe. | O(1) em média. | O(n) no pior caso; há testes feitos para isso em juízes. |
| `unordered_map` | Contar ou indexar sem ordem. | O(1) em média. | O(n) no pior caso; não aceita `pair` sem hash próprio. |
| `multiset` | Repetidos em ordem. | Menor e maior sempre à mão. | `erase(valor)` apaga todos; use `erase(find(valor))`. |
| `stack` | Último a entrar, primeiro a sair. | Intenção clara. | Só vê o topo. |
| `queue` | Primeiro a entrar, primeiro a sair: BFS. | Intenção clara. | Só vê as pontas. |
| `priority_queue` | Sempre o maior: Dijkstra, k maiores. | O(log n) para inserir e tirar. | Máximo por padrão; mínimo exige `greater<>`. |
| `bitset` | Conjunto de bits de tamanho fixo. | Operações cerca de 64 vezes mais rápidas. | Tamanho definido na compilação. |

## Algoritmos

| Função | O que faz | Quando usar |
| --- | --- | --- |
| `sort` | Ordena em O(n log n). | Comparador deve usar `<`, nunca `<=`. |
| `stable_sort` | Ordena e mantém a ordem dos empates. | Ordenar por um segundo critério depois. |
| `nth_element` | Põe o n-ésimo no lugar em O(n), na média. | Mediana ou k menores, sem ordenar tudo. |
| `lower_bound` | Primeiro elemento maior ou igual a `x`. | Vetor ordenado. Em `set` e `map`, use o método: o outro é O(n). |
| `upper_bound` | Primeiro elemento maior que `x`. | Contar iguais: `upper - lower`. |
| `binary_search` | Diz se existe, em vetor ordenado. | Só importa o sim ou não. |
| `next_permutation` | Gera a próxima permutação. | Força bruta com n até uns 10; comece ordenado. |
| `accumulate` | Soma um intervalo. | Passe `0LL`: com `0`, soma em `int` e estoura. |
| `unique` | Junta repetidos vizinhos e devolve o novo fim. | Depois do `sort`, com `erase`. |
| `reverse` | Inverte o intervalo. | Reconstruir um caminho de trás para frente. |
| `gcd` | Máximo divisor comum, de `<numeric>`. | Frações e ciclos; `lcm` pode estourar. |

## Competitiva

| Recurso | O que faz | Quando usar |
| --- | --- | --- |
| `ios::sync_with_stdio(false)` | Desliga a sincronia com `printf` e `scanf`. | Entrada grande. Não misture os dois estilos. |
| `cin.tie(nullptr)` | Não esvazia a saída antes de cada leitura. | Junto do anterior; não use em problema interativo. |
| `long long` | Inteiro de 64 bits, até cerca de 9,2 × 10¹⁸. | Somas e produtos acima de 2 × 10⁹. |
| `__builtin_popcountll` | Conta os bits ligados. | Máscaras. No C++20 há `popcount`, em `<bit>`. |
| `numeric_limits` | Dá o maior e o menor valor de um tipo. | Infinito em distâncias; cuidado ao somar nele. |

## Sintaxe

| Sintaxe | O que faz | Quando usar |
| --- | --- | --- |
| `auto` | Deduz o tipo. Copia o valor. | Iteradores e tipos longos. |
| `const auto&` | Deduz sem copiar nem alterar. | Percorrer `vector<string>` e outros objetos grandes. |
| `auto [a, b]` | Separa um par ou `struct`. | `for (auto& [chave, valor] : mapa)`. |
| `[&](int x) { }` | Função no próprio lugar; `&` captura por referência. | Comparadores. Não guarde se as variáveis vão sumir. |
| `template` | Código que serve para vários tipos. | Estrutura de dados genérica. |
| `constexpr` | Permite calcular na compilação. | Constantes e tabelas. |
| `using` | Dá outro nome a um tipo. | `using ll = long long;`. |

## Classes

```cpp
class Conta {
 public:
  explicit Conta(int saldo) : saldo_{saldo} {}
  int saldo() const { return saldo_; }
  void deposita(int valor) { saldo_ += valor; }

 private:
  int saldo_;
};
```

| Sintaxe | O que faz | Quando usar |
| --- | --- | --- |
| `: saldo_{saldo}` | Inicializa o campo antes do corpo do construtor. | Sempre; é obrigatório para referência e `const`. |
| `const` depois do método | Promete não alterar o objeto. | Todo método que só lê: sem ele, não dá para chamar por `const&`. |
| `explicit` | Impede conversão automática. | Construtor de um argumento. |
| `virtual` e `override` | Permite que a filha troque o método. | Herança. A classe-mãe precisa de destrutor `virtual`. |
| `= default`, `= delete` | Pede a versão automática, ou proíbe. | `Conta(const Conta&) = delete` impede cópia. |

## Ponteiros inteligentes

| Tipo | Quando usar | Prós | Contras |
| --- | --- | --- | --- |
| `unique_ptr` | Um só dono. Escolha padrão. | Sem custo extra; libera sozinho. | Não copia, só move. |
| `shared_ptr` | Vários donos de verdade. | Libera quando o último some. | Contagem tem custo; ciclo vaza memória. |
| `weak_ptr` | Observar um `shared_ptr` sem ser dono. | Quebra ciclos. | Precisa de `lock()` para usar. |

## Conceitos

| Conceito | O que é | Quando usar |
| --- | --- | --- |
| RAII | O objeto adquire no construtor e libera no destrutor. | Memória, arquivo, trava: nada fica aberto, nem com exceção. |
| Referência | Outro nome para um objeto que já existe. | Passar sem copiar: `const T&`. |
| Semântica de movimento | Transferir o conteúdo em vez de copiar. | `std::move(v)` quando não vai mais usar `v`. |
| Iterador | Objeto que aponta para uma posição. | Interface entre containers e algoritmos: `begin()`, `end()`. |
| Regra dos cinco | Se definiu destrutor, cópia ou movimento, defina os cinco. | Classe que gerencia recurso; senão, não defina nenhum. |
