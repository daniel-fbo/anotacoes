---
title: Testcontainers
---

## Anotações

| Anotação                 | O que faz | Quando usar |
| ------------------------ | --------- | ----------- |
| `@Testcontainers`        |           |             |
| `@Container`             |           |             |
| `@ServiceConnection`     |           |             |
| `@DynamicPropertySource` |           |             |

## Containers

| Classe                | O que faz | Quando usar |
| --------------------- | --------- | ----------- |
| `PostgreSQLContainer` |           |             |
| `GenericContainer`    |           |             |
| `Network`             |           |             |

## Configuração

| Método             | O que faz | Quando usar |
| ------------------ | --------- | ----------- |
| `withExposedPorts` |           |             |
| `withEnv`          |           |             |
| `withInitScript`   |           |             |
| `waitingFor`       |           |             |
| `withReuse`        |           |             |
| `getMappedPort`    |           |             |

## Ciclo de vida

| Opção                       | Quando usar | Prós | Contras |
| --------------------------- | ----------- | ---- | ------- |
| Um container por teste      |             |      |         |
| Um container por classe     |             |      |         |
| Container único (singleton) |             |      |         |

## Escolhas

| Opção          | Quando usar | Prós | Contras |
| -------------- | ----------- | ---- | ------- |
| Testcontainers |             |      |         |
| H2 em memória  |             |      |         |
| Docker Compose |             |      |         |

## Conceitos

| Conceito      | O que é | Quando usar |
| ------------- | ------- | ----------- |
| Ryuk          |         |             |
| Wait strategy |         |             |
