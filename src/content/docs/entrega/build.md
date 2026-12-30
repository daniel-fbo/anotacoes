---
title: Build
description: Escolha da ferramenta, do código ao artefato, dependências, versões.
---

Build é transformar o código em algo que roda: baixar as dependências, compilar, testar e empacotar. A ferramenta de build faz isso com um comando só, sem passos que dependem da memória de alguém.

O objetivo é dar o mesmo resultado em qualquer máquina: a sua, a do colega e a da CI. Quando cada um monta o projeto do seu jeito, surge o "aqui funciona". Cada linguagem tem as suas ferramentas:

| Opção | Quando usar | Prós | Contras |
| --- | --- | --- | --- |
| [Make](/anotacoes/entrega/make/) | C e C++, ou atalhos em qualquer projeto. | Já vem no Linux; só refaz o que mudou. | Não baixa dependências; sintaxe antiga. |
| [Maven](/anotacoes/entrega/maven/) | Java, com projeto comum. | Todo projeto tem a mesma cara. | XML longo; sair do padrão é difícil. |
| [Gradle](/anotacoes/entrega/gradle/) | Android, Kotlin, build grande ou fora do comum. | Rápido, com cache; é programável. | Cada projeto pode ser de um jeito. |
| npm, pnpm | JavaScript e TypeScript. | Scripts e dependências em um arquivo. | Muitas dependências pequenas. |

## Do código ao artefato

| Linguagem | O que faz | Exemplo |
| --- | --- | --- |
| C, C++ | Pré-processa, compila cada arquivo e liga tudo. | `make` gera um executável só para aquele sistema. |
| Java, Kotlin | Compila para bytecode e empacota. | `./mvnw package` gera um `.jar`, que roda onde houver Java. |
| Python | Não compila: instala as dependências e copia. | `pip install .` |
| TypeScript | Tira os tipos, junta e comprime. | `npm run build` gera a pasta `dist/`. |

Na CI e na produção, o ideal é o mesmo artefato nos dois: gere uma vez e só troque as [variáveis de ambiente](/anotacoes/fundamentos/sistemas-operacionais/#variáveis-de-ambiente).

## Dependências

Cada uma é código de outra pessoa rodando no seu sistema. Antes de adicionar: ainda é mantida? Quantas outras ela traz? Dez linhas suas resolvem?

| Conceito | O que é | Quando usar |
| --- | --- | --- |
| Transitiva | Dependência da sua dependência. | Costuma ser a maior parte: veja com `dependency:tree`, `npm ls`. |
| *Lockfile* | As versões exatas que foram instaladas. | Vai para o Git. Na CI, `npm ci`, que não o altera. |
| Só de desenvolvimento | Testes, lint. Não vão para produção. | `devDependencies`, escopo `test`. |
| Conflito | Duas pedem versões diferentes da mesma. | O Maven usa a mais próxima da raiz; o Gradle, a mais nova. |

## Versões

`MAIOR.MENOR.CORREÇÃO`: a primeira quebra algo, a segunda acrescenta, a terceira conserta. É uma promessa de quem publica, não uma garantia: atualize com os testes passando.

| No `package.json` | O que é | Exemplo |
| --- | --- | --- |
| `^1.4.2` | Aceita até antes da próxima MAIOR. | 1.9.0 sim, 2.0.0 não |
| `~1.4.2` | Aceita só correções. | 1.4.9 sim, 1.5.0 não |
| `1.4.2` | Exatamente esta. | Projeto que não quer surpresa. |

Atualize pouco e sempre. Quem deixa para depois troca um dia por mês por duas semanas por ano. O Dependabot abre os PRs sozinho.
