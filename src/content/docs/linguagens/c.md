---
title: C
description: Compilar, ponteiros, memória, strings, structs, arquivos, headers.
---

C serve para quando é preciso controlar a máquina de perto: você decide onde cada dado fica e quando a memória é devolvida. Sistemas operacionais, bancos de dados e as próprias linguagens de mais alto nível são escritos nela.

Vale aprender mesmo sem usar no trabalho, porque mostra o que as outras escondem. O preço da liberdade é que ela não confere nada por você: um acesso fora do vetor pode passar em silêncio, então compile sempre com os avisos ligados.

## Compilar

| Comando | O que faz | Quando usar |
| --- | --- | --- |
| `gcc -Wall -Wextra -std=c17` | Liga os avisos e fixa o padrão da linguagem. | Sempre. Aviso em C costuma ser erro de verdade. |
| `gcc -g` | Inclui informações de depuração. | Antes de usar GDB, Valgrind ou sanitizers. |
| `gcc -O2` | Otimiza. | Versão final ou medição de tempo; atrapalha a depuração. |
| `gcc -c` | Compila sem ligar: gera o `.o`. | Projeto com vários arquivos. |
| `gcc -l<biblioteca>` | Liga uma biblioteca. | `-lm` para `math.h`; ponha no fim do comando. |
| `gcc -fsanitize=address,undefined` | Acusa acesso inválido e comportamento indefinido na execução. | Durante todo o desenvolvimento; deixa mais lento. |

## Depurar

| Comando | O que faz | Quando usar |
| --- | --- | --- |
| `gdb <programa>` | Executa passo a passo: `break`, `run`, `next`, `print`, `bt`. | Falha de segmentação: `run` e depois `bt` mostram onde foi. |
| `valgrind --leak-check=full <programa>` | Mostra vazamentos e leituras inválidas. | Conferir se todo `malloc` tem `free`. Não junte com sanitizers. |

## Ponteiros

Variável que guarda um endereço. Serve para uma função alterar o que é de quem chamou, percorrer vetores e usar memória do heap.

<figura nome="ponteiro" />

| Sintaxe | O que faz | Quando usar |
| --- | --- | --- |
| `&x` | Endereço de `x`. | Passar para quem vai alterar: `scanf("%d", &x)`. |
| `*p` | O valor que está no endereço. | Ler ou alterar. Com `p` nulo, o programa cai. |
| `p->campo` | O mesmo que `(*p).campo`. | Ponteiro para `struct`. |
| `p[i]` | O mesmo que `*(p + i)`. | Vetores: o nome do vetor vira ponteiro para o primeiro item. |
| `const char *s` | Promete não alterar o conteúdo. | Parâmetro só de leitura. |
| `NULL` | "Não aponta para nada". | Valor inicial e depois do `free`. |

## Memória

| Função | O que faz | Quando usar |
| --- | --- | --- |
| `malloc` | Reserva bytes sem inicializar. | Tamanho só conhecido na execução. Confira se veio `NULL`. |
| `calloc` | Reserva e zera; confere o estouro da multiplicação. | Vetores que começam em zero. |
| `realloc` | Muda o tamanho e pode mudar o endereço. | Vetor que cresce. Guarde em outro ponteiro: se falhar, o antigo continua valendo. |
| `free` | Devolve a memória. | Uma vez por alocação; depois, ponha `NULL` no ponteiro. |
| `memcpy` | Copia bytes entre áreas separadas. | Copiar vetor ou `struct`. |
| `memmove` | Copia mesmo se as áreas se sobrepõem. | Deslocar itens dentro do mesmo vetor. |
| `memset` | Preenche com um byte. | Zerar. Não serve para pôr 1 em vetor de `int`. |

## Texto e entrada

| Função | O que faz | Quando usar |
| --- | --- | --- |
| `printf` | Imprime formatado: `%d`, `%zu`, `%s`, `%.2f`, `%p`. | O formato precisa bater com o tipo; `-Wall` confere. |
| `scanf` | Lê formatado e devolve quantos itens leu. | Entrada simples e confiável. Em textos, limite: `%49s`. |
| `fgets` | Lê uma linha sem passar do limite; mantém o `\n`. | Ler texto do usuário. |
| `snprintf` | Formata em um vetor, com limite. | Montar textos; no lugar de `sprintf`. |
| `strlen` | Conta até o `\0`, percorrendo tudo. | Guarde o valor: na condição do laço, o custo vira O(n²). |
| `strcmp` | Compara textos; devolve 0 se iguais. | `strcmp(a, b) == 0`. Com `==`, compararia endereços. |
| `strtol` | Converte texto em número e permite detectar erro. | No lugar de `atoi`, que não avisa se falhou. |

## Arquivos

| Função | O que faz | Quando usar |
| --- | --- | --- |
| `fopen` | Abre: `r` lê, `w` **apaga e escreve**, `a` acrescenta, `b` binário. | Confira `NULL`; `perror` diz o motivo. |
| `fclose` | Grava o que falta e fecha. | Sempre, inclusive nos caminhos de erro. |
| `fread` | Lê blocos binários. | Carregar vetor ou `struct`; confira quantos vieram. |
| `fwrite` | Grava blocos binários. | Mesma máquina e mesmo programa: o formato muda entre sistemas. |
| `fprintf` | Escreve texto formatado. | Arquivo legível, ou erros em `stderr`. |
| `fseek` | Muda a posição de leitura. | Ir direto ao registro `n` ou ao fim. |

## Sintaxe

| Sintaxe | O que faz | Quando usar |
| --- | --- | --- |
| `struct` | Agrupa campos. | Representar um registro, um nó. |
| `typedef` | Dá outro nome a um tipo. | Evitar repetir `struct`; ponteiros para função. |
| `enum` | Constantes inteiras com nome. | Estados e opções. |
| `union` | Campos no mesmo espaço; só um vale por vez. | Economizar memória, com um campo que diz qual vale. |
| `static` | Na função, preserva o valor; fora, esconde do resto do programa. | Funções auxiliares de um `.c`. |
| `const` | Impede alterar por aquele nome. | Parâmetro que só será lido: `const char *s`. |
| `extern` | Declara algo definido em outro arquivo. | Variável global no `.h`, definida em um só `.c`. |
| `#define` | Troca texto antes da compilação. | Constantes e macros; ponha parênteses em tudo. |
| `#ifndef` | Compila só se não estiver definido. | Evitar inclusão dupla de um `.h`. |

## Headers

O `.h` diz o que existe; o `.c` diz como é feito. Quem usa inclui só o `.h`.

```c
// pilha.h
#ifndef PILHA_H
#define PILHA_H

typedef struct { int *itens; size_t n, cap; } Pilha;
int empilha(Pilha *p, int valor);   // 0 se faltou memória

#endif
```

Definir função ou variável global no `.h` dá "multiple definition" ao ligar: ali, só a declaração.

## Escolhas

| Opção | Quando usar | Prós | Contras |
| --- | --- | --- | --- |
| Pilha | Dados pequenos, de tamanho conhecido. | Rápida; some sozinha. | Espaço pequeno; não devolva endereço de variável local. |
| Heap | Dados grandes ou que sobrevivem à função. | Tamanho livre. | Você precisa liberar; mais lenta. |
| Vetor | Acesso por posição, percursos. | O(1) por índice; bom para o cache. | Inserir no meio custa O(n). |
| Lista encadeada | Muitas inserções em posição já conhecida. | O(1) para inserir com o nó em mãos. | Achar custa O(n); ruim para o cache. |

## Conceitos

| Conceito | O que é | Quando usar |
| --- | --- | --- |
| Ponteiro para função | Guarda o endereço de uma função. | Passar comportamento, como o comparador do `qsort`. |
| Comportamento indefinido | Código sem significado no padrão: tudo pode acontecer. | "Funciona aqui, falha ali"? Rode com sanitizers. |
| Vazamento de memória | Memória reservada que ninguém libera. | Grave em programa que fica aberto. |
| Alinhamento | Endereços múltiplos do tamanho do tipo; cria espaços na `struct`. | Ordene os campos do maior ao menor para economizar. |
