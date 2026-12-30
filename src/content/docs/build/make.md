---
title: Make
---

## Comandos

| Comando            | O que faz | Quando usar |
| ------------------ | --------- | ----------- |
| `make`             |           |             |
| `make <alvo>`      |           |             |
| `make -j<n>`       |           |             |
| `make -n`          |           |             |
| `make -B`          |           |             |
| `make -C <pasta>`  |           |             |
| `make VAR=<valor>` |           |             |

## Variáveis automáticas

| Variável | O que faz | Quando usar |
| -------- | --------- | ----------- |
| `$@`     |           |             |
| `$<`     |           |             |
| `$^`     |           |             |
| `$?`     |           |             |
| `$*`     |           |             |

## Atribuição

| Operador | O que faz | Quando usar |
| -------- | --------- | ----------- |
| `=`      |           |             |
| `:=`     |           |             |
| `?=`     |           |             |
| `+=`     |           |             |

## Sintaxe

| Sintaxe                           | O que faz | Quando usar |
| --------------------------------- | --------- | ----------- |
| `.PHONY`                          |           |             |
| `%.o: %.c`                        |           |             |
| `$(wildcard <padrao>)`            |           |             |
| `$(patsubst <de>,<para>,<texto>)` |           |             |
| `include`                         |           |             |
| `-include $(DEPS)`                |           |             |

## Conceitos

| Conceito        | O que é | Quando usar |
| --------------- | ------- | ----------- |
| Alvo            |         |             |
| Pré-requisito   |         |             |
| Receita         |         |             |
| Regra implícita |         |             |
