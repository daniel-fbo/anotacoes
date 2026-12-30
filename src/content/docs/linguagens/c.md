---
title: C
---

## Compilar

| Comando                            | O que faz | Quando usar |
| ---------------------------------- | --------- | ----------- |
| `gcc -Wall -Wextra -std=c17`       |           |             |
| `gcc -g`                           |           |             |
| `gcc -O2`                          |           |             |
| `gcc -c`                           |           |             |
| `gcc -l<biblioteca>`               |           |             |
| `gcc -fsanitize=address,undefined` |           |             |

## Depurar

| Comando                                 | O que faz | Quando usar |
| --------------------------------------- | --------- | ----------- |
| `gdb <programa>`                        |           |             |
| `valgrind --leak-check=full <programa>` |           |             |

## Memória

| Função    | O que faz | Quando usar |
| --------- | --------- | ----------- |
| `malloc`  |           |             |
| `calloc`  |           |             |
| `realloc` |           |             |
| `free`    |           |             |
| `memcpy`  |           |             |
| `memmove` |           |             |
| `memset`  |           |             |

## Texto e entrada

| Função     | O que faz | Quando usar |
| ---------- | --------- | ----------- |
| `printf`   |           |             |
| `scanf`    |           |             |
| `fgets`    |           |             |
| `snprintf` |           |             |
| `strlen`   |           |             |
| `strcmp`   |           |             |
| `strtol`   |           |             |

## Arquivos

| Função    | O que faz | Quando usar |
| --------- | --------- | ----------- |
| `fopen`   |           |             |
| `fclose`  |           |             |
| `fread`   |           |             |
| `fwrite`  |           |             |
| `fprintf` |           |             |
| `fseek`   |           |             |

## Sintaxe

| Sintaxe   | O que faz | Quando usar |
| --------- | --------- | ----------- |
| `struct`  |           |             |
| `typedef` |           |             |
| `enum`    |           |             |
| `union`   |           |             |
| `static`  |           |             |
| `const`   |           |             |
| `extern`  |           |             |
| `#define` |           |             |
| `#ifndef` |           |             |

## Escolhas

| Opção           | Quando usar | Prós | Contras |
| --------------- | ----------- | ---- | ------- |
| Pilha           |             |      |         |
| Heap            |             |      |         |
| Vetor           |             |      |         |
| Lista encadeada |             |      |         |

## Conceitos

| Conceito                 | O que é | Quando usar |
| ------------------------ | ------- | ----------- |
| Ponteiro                 |         |             |
| Ponteiro para função     |         |             |
| Comportamento indefinido |         |             |
| Vazamento de memória     |         |             |
| Alinhamento              |         |             |
