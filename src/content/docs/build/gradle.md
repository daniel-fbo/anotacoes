---
title: Gradle
---

## Comandos

| Comando                           | O que faz | Quando usar |
| --------------------------------- | --------- | ----------- |
| `./gradlew tasks`                 |           |             |
| `./gradlew build`                 |           |             |
| `./gradlew assemble`              |           |             |
| `./gradlew check`                 |           |             |
| `./gradlew test --tests <Classe>` |           |             |
| `./gradlew clean`                 |           |             |
| `./gradlew :<modulo>:build`       |           |             |
| `./gradlew dependencies`          |           |             |
| `./gradlew build --scan`          |           |             |
| `./gradlew build -x test`         |           |             |

## Fases do build

| Fase          | O que é | Quando usar |
| ------------- | ------- | ----------- |
| Inicialização |         |             |
| Configuração  |         |             |
| Execução      |         |             |

## Configurações de dependência

| Configuração         | O que faz | Quando usar |
| -------------------- | --------- | ----------- |
| `implementation`     |           |             |
| `api`                |           |             |
| `compileOnly`        |           |             |
| `runtimeOnly`        |           |             |
| `testImplementation` |           |             |
| `testRuntimeOnly`    |           |             |

## Arquivos

| Arquivo                                    | O que faz | Quando usar |
| ------------------------------------------ | --------- | ----------- |
| `settings.gradle.kts`                      |           |             |
| `build.gradle.kts`                         |           |             |
| `gradle.properties`                        |           |             |
| `gradle/libs.versions.toml`                |           |             |
| `gradle/wrapper/gradle-wrapper.properties` |           |             |

## Escolhas

| Opção      | Quando usar | Prós | Contras |
| ---------- | ----------- | ---- | ------- |
| Kotlin DSL |             |      |         |
| Groovy DSL |             |      |         |

## Conceitos

| Conceito            | O que é | Quando usar |
| ------------------- | ------- | ----------- |
| Task                |         |             |
| Plugin              |         |             |
| Wrapper             |         |             |
| Daemon              |         |             |
| Build incremental   |         |             |
| Build cache         |         |             |
| Configuration cache |         |             |
