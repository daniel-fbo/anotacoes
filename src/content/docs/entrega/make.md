---
title: Make
---

Make executa comandos a partir de um arquivo, o `Makefile`, que diz o que depende do quê. Ele compara as datas dos arquivos e refaz só o que mudou, o que poupa muito tempo em projetos C e C++.

Também serve como lista de atalhos em qualquer linguagem: `make testes`, `make subir`. Já vem em quase todo Linux. O tropeço clássico é que as receitas começam com **tab**, e não com espaços.

## Comandos

| Comando | O que faz | Quando usar |
| --- | --- | --- |
| `make` | Executa o primeiro alvo do `Makefile`. | Por convenção, o primeiro é `all`. |
| `make <alvo>` | Executa um alvo e o que ele precisa. | `make test`, `make clean`. |
| `make -j<n>` | Roda até `n` receitas ao mesmo tempo. | Projeto grande: `make -j$(nproc)`. |
| `make -n` | Mostra os comandos sem executar. | Entender ou depurar um `Makefile`. |
| `make -B` | Refaz tudo, ignorando datas. | Mudou uma flag, que o Make não percebe. |
| `make -C <pasta>` | Roda o `Makefile` de outra pasta. | Projeto com subpastas. |
| `make VAR=<valor>` | Troca uma variável só nesta execução. | `make CFLAGS="-g -O0"`. |

## Variáveis automáticas

| Variável | O que faz | Quando usar |
| --- | --- | --- |
| `$@` | Nome do alvo. | `-o $@`. |
| `$<` | Primeiro pré-requisito. | Compilar um `.c`: `$(CC) -c $< -o $@`. |
| `$^` | Todos os pré-requisitos, sem repetição. | Ligar os objetos: `$(CC) $^ -o $@`. |
| `$?` | Pré-requisitos mais novos que o alvo. | Atualizar só o que mudou em um arquivo `.a`. |
| `$*` | Trecho que casou com `%`. | Montar outro nome a partir do mesmo radical. |

## Atribuição

| Operador | O que faz | Quando usar |
| --- | --- | --- |
| `=` | Calcula o valor a cada uso. | O valor depende de algo definido depois. |
| `:=` | Calcula uma vez, na hora. | Padrão mais seguro, sobretudo com `$(shell ...)`. |
| `?=` | Define só se ainda não existir. | Valor padrão que o usuário pode trocar pelo ambiente. |
| `+=` | Acrescenta ao valor atual. | `CFLAGS += -g`. |

## Sintaxe

| Sintaxe | O que faz | Quando usar |
| --- | --- | --- |
| `.PHONY` | Marca alvos que não são arquivos. | `clean`, `test`, `run`: sem isso, um arquivo com esse nome os bloqueia. |
| `%.o: %.c` | Regra para qualquer arquivo que case com o padrão. | Compilar todos os `.c` com uma regra só. |
| `$(wildcard <padrao>)` | Lista arquivos que existem. | `SRC := $(wildcard src/*.c)`. |
| `$(patsubst <de>,<para>,<texto>)` | Troca um padrão em uma lista. | `OBJ := $(patsubst src/%.c,build/%.o,$(SRC))`. |
| `include` | Inclui outro `Makefile`; falha se não existir. | Dividir configuração comum. |
| `-include $(DEPS)` | Inclui se existir, sem erro. | Dependências de `.h` geradas por `gcc -MMD`. |

## Conceitos

| Conceito | O que é | Quando usar |
| --- | --- | --- |
| Alvo | O arquivo a gerar, ou o nome de uma ação. | Refeito se faltar ou for mais antigo que um pré-requisito. |
| Pré-requisito | Aquilo de que o alvo depende. | Liste os `.h` também, senão mudanças neles passam batido. |
| Receita | Comandos do alvo, cada um em um shell próprio. | Comece com **tab**, não espaços; junte com `&&` se precisar de `cd`. |
| Regra implícita | Regra pronta do Make, como de `.c` para `.o`. | Em projeto pequeno basta definir `CC` e `CFLAGS`. |
