---
title: Maven
---

## Ciclos de vida

| Ciclo     | O que é | Quando usar |
| --------- | ------- | ----------- |
| `clean`   |         |             |
| `default` |         |             |
| `site`    |         |             |

## Fases do ciclo default

| Fase       | O que faz | Quando usar |
| ---------- | --------- | ----------- |
| `validate` |           |             |
| `compile`  |           |             |
| `test`     |           |             |
| `package`  |           |             |
| `verify`   |           |             |
| `install`  |           |             |
| `deploy`   |           |             |

## Fases do clean e do site

| Fase          | O que faz | Quando usar |
| ------------- | --------- | ----------- |
| `pre-clean`   |           |             |
| `clean`       |           |             |
| `post-clean`  |           |             |
| `pre-site`    |           |             |
| `site`        |           |             |
| `post-site`   |           |             |
| `site-deploy` |           |             |

## Comandos

| Comando                              | O que faz | Quando usar |
| ------------------------------------ | --------- | ----------- |
| `mvn clean package`                  |           |             |
| `mvn clean verify`                   |           |             |
| `mvn clean install`                  |           |             |
| `mvn test -Dtest=<Classe>`           |           |             |
| `mvn package -DskipTests`            |           |             |
| `mvn package -Dmaven.test.skip=true` |           |             |
| `mvn -pl <modulo> -am verify`        |           |             |
| `mvn dependency:tree`                |           |             |
| `mvn help:effective-pom`             |           |             |
| `./mvnw`                             |           |             |

## Plugins e goals

| Goal                        | O que faz | Quando usar |
| --------------------------- | --------- | ----------- |
| `compiler:compile`          |           |             |
| `resources:resources`       |           |             |
| `surefire:test`             |           |             |
| `failsafe:integration-test` |           |             |
| `jar:jar`                   |           |             |
| `spring-boot:run`           |           |             |
| `spring-boot:repackage`     |           |             |

## Escopos de dependência

| Escopo     | O que é | Quando usar |
| ---------- | ------- | ----------- |
| `compile`  |         |             |
| `provided` |         |             |
| `runtime`  |         |             |
| `test`     |         |             |
| `system`   |         |             |
| `import`   |         |             |

## Partes do pom.xml

| Elemento                 | O que faz | Quando usar |
| ------------------------ | --------- | ----------- |
| `<parent>`               |           |             |
| `<properties>`           |           |             |
| `<dependencies>`         |           |             |
| `<dependencyManagement>` |           |             |
| `<build>`                |           |             |
| `<pluginManagement>`     |           |             |
| `<profiles>`             |           |             |
| `<modules>`              |           |             |

## Escolhas

| Opção  | Quando usar | Prós | Contras |
| ------ | ----------- | ---- | ------- |
| Maven  |             |      |         |
| Gradle |             |      |         |

## Conceitos

| Conceito                                   | O que é | Quando usar |
| ------------------------------------------ | ------- | ----------- |
| Fase                                       |         |             |
| Goal                                       |         |             |
| Coordenadas (groupId, artifactId, version) |         |             |
| SNAPSHOT                                   |         |             |
| Repositório local (`~/.m2`)                |         |             |
| BOM                                        |         |             |
