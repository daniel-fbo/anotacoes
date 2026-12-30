---
title: Gradle
---

Gradle faz o mesmo que o Maven, mas o arquivo de build é um programa, em Kotlin ou Groovy. É o padrão no Android e comum em projetos Kotlin.

Ganha em velocidade, porque guarda o resultado de cada tarefa e só refaz o que mudou, e em liberdade para builds fora do comum. A mesma liberdade é o risco: um arquivo cheio de lógica vira mais um código para manter.

## Comandos

| Comando | O que faz | Quando usar |
| --- | --- | --- |
| `./gradlew tasks` | Lista as tarefas disponíveis. | Projeto novo, para saber o que dá para rodar. |
| `./gradlew build` | Compila, testa e empacota. | Conferência completa antes do PR. |
| `./gradlew assemble` | Gera os artefatos sem testar. | Só precisa do `.jar` ou do APK. |
| `./gradlew check` | Roda testes e verificações, sem empacotar. | Validar na CI ou antes do commit. |
| `./gradlew test --tests <Classe>` | Roda uma classe; aceita `Classe.metodo` e `*`. | Focar no teste que falha. |
| `./gradlew clean` | Apaga `build/`. | Raro: o build incremental já cuida. Use se houver resultado estranho. |
| `./gradlew :<modulo>:build` | Roda a tarefa em um módulo só. | Projeto com vários módulos. |
| `./gradlew dependencies` | Mostra a árvore de dependências. | Conflito de versão; filtre com `--configuration runtimeClasspath`. |
| `./gradlew build --scan` | Publica um relatório do build em um site da Gradle. | Investigar lentidão. Envia dados do build para fora. |
| `./gradlew build -x test` | Roda o build sem a tarefa `test`. | Empacotar rápido, com testes já conferidos. |

## Fases do build

| Fase | O que é | Quando usar |
| --- | --- | --- |
| Inicialização | Lê o `settings` e descobre os módulos. | Erro aqui costuma ser módulo não incluído. |
| Configuração | Executa os `build.gradle.kts` e monta o grafo de tarefas. | Código pesado aqui atrasa todo comando, até `tasks`. |
| Execução | Roda só as tarefas necessárias. | O que está em `doLast { }` roda aqui. |

## Configurações de dependência

| Configuração | O que faz | Quando usar |
| --- | --- | --- |
| `implementation` | Usa a biblioteca sem expô-la a quem depende de você. | Padrão para quase tudo. |
| `api` | Expõe a biblioteca a quem depende de você. | Tipos dela aparecem na sua API pública; exige `java-library`. |
| `compileOnly` | Só na compilação; não vai no artefato. | Anotações, ou algo que o ambiente fornece. |
| `runtimeOnly` | Só na execução. | Driver JDBC. |
| `testImplementation` | Só nos testes. | JUnit, AssertJ, Testcontainers. |
| `testRuntimeOnly` | Só ao executar os testes. | `junit-platform-launcher`. |

## Arquivos

| Arquivo | O que faz | Quando usar |
| --- | --- | --- |
| `settings.gradle.kts` | Define o nome do projeto e os módulos. | Criar ou renomear um módulo. |
| `build.gradle.kts` | Plugins, dependências e tarefas do módulo. | Quase toda mudança no build. |
| `gradle.properties` | Propriedades e ajustes da JVM do Gradle. | Aumentar memória ou ligar cache. Não guarde segredos aqui. |
| `gradle/libs.versions.toml` | Catálogo de versões, usado como `libs.<nome>`. | Mesma biblioteca em vários módulos. |
| `gradle/wrapper/gradle-wrapper.properties` | Fixa a versão do Gradle. | Atualize com `./gradlew wrapper --gradle-version <versao>`. |

## Escolhas

| Opção | Quando usar | Prós | Contras |
| --- | --- | --- | --- |
| Kotlin DSL | Projeto novo ou Android. | Autocompletar e erros de tipo na IDE. | Primeira configuração mais lenta. |
| Groovy DSL | Projeto antigo que já usa. | Sintaxe curta e muitos exemplos na internet. | Erros só aparecem ao executar. |

## Conceitos

| Conceito | O que é | Quando usar |
| --- | --- | --- |
| Task | Unidade de trabalho, com entradas e saídas. | `./gradlew <task>`; o Gradle roda antes as que ela precisa. |
| Plugin | Pacote que adiciona tarefas e convenções. | `java`, `kotlin("jvm")`, `org.springframework.boot`. |
| Wrapper | Script que baixa e usa a versão certa do Gradle. | Sempre `./gradlew`, nunca `gradle`; versione os arquivos dele. |
| Daemon | Processo que fica vivo entre builds para ganhar tempo. | Memória presa ou comportamento estranho: `./gradlew --stop`. |
| Build incremental | Pula tarefas cujas entradas não mudaram (`UP-TO-DATE`). | Automático, se a tarefa declara entradas e saídas. |
| Build cache | Reaproveita resultados de outros builds e branches (`FROM-CACHE`). | Ligue com `org.gradle.caching=true`. |
| Configuration cache | Guarda o resultado da fase de configuração. | Ligue com `org.gradle.configuration-cache=true`, se os plugins aceitarem. |
