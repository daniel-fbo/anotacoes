---
title: Testcontainers
---

Testcontainers sobe serviços de verdade em containers durante os testes e apaga tudo no fim. O teste fala com um PostgreSQL real, igual ao da produção, sem nada instalado além do Docker.

Resolve o teste que passa no banco em memória e falha no ar, por diferença de SQL ou de tipos. Custa alguns segundos para subir, então fica para os testes de integração. Os exemplos são em Java, com JUnit e Spring.

## Anotações

| Anotação | O que faz | Quando usar |
| --- | --- | --- |
| `@Testcontainers` | Liga o controle automático dos containers no JUnit. | Na classe que tem campos `@Container`. |
| `@Container` | Inicia e para o container do campo. | `static`: um por classe. Sem `static`: um por teste. |
| `@ServiceConnection` | Configura a conexão do Spring Boot a partir do container. | Spring Boot 3.1 ou mais novo: dispensa informar URL e senha. |
| `@DynamicPropertySource` | Define propriedades do Spring em tempo de execução. | O container não tem suporte no `@ServiceConnection`. |

## Containers

| Classe | O que faz | Quando usar |
| --- | --- | --- |
| `PostgreSQLContainer` | Sobe um PostgreSQL já configurado. | Testar repositórios e migrações no banco real. |
| `GenericContainer` | Sobe qualquer imagem. | Não há módulo pronto para o serviço. |
| `Network` | Cria uma rede entre containers. | Um container precisa falar com outro. |

## Configuração

| Método | O que faz | Quando usar |
| --- | --- | --- |
| `withExposedPorts` | Informa as portas de dentro do container a publicar. | Com `GenericContainer`. |
| `withEnv` | Define variáveis de ambiente. | Usuário, senha e modo de execução da imagem. |
| `withInitScript` | Roda um SQL ao iniciar o banco. | Criar extensões; para tabelas, prefira o Flyway. |
| `waitingFor` | Define quando o container está pronto. | Teste falha às vezes porque o serviço ainda não subiu. |
| `withReuse` | Mantém o container vivo entre execuções. | Só no desenvolvimento; exige `testcontainers.reuse.enable=true` na máquina. |
| `getMappedPort` | Devolve a porta sorteada na máquina. | Montar a URL; nunca fixe a porta. |

## Ciclo de vida

| Opção | Quando usar | Prós | Contras |
| --- | --- | --- | --- |
| Um container por teste | O teste estraga o estado do serviço. | Isolamento total. | Muito lento. |
| Um container por classe | Poucas classes de integração. | Simples: campo `static` com `@Container`. | Sobe de novo a cada classe. |
| Container único (singleton) | Muitas classes usam o mesmo banco. | Sobe uma vez só; aproveita o cache de contexto do Spring. | É preciso limpar os dados entre os testes. |

## Escolhas

| Opção | Quando usar | Prós | Contras |
| --- | --- | --- | --- |
| Testcontainers | Testes que dependem de banco ou fila de verdade. | Mesmo serviço da produção; nada para instalar além do Docker. | Exige Docker; primeira execução lenta. |
| H2 em memória | Consultas bem simples. | Muito rápido. | Não é PostgreSQL: SQL próprio e tipos falham ou passam por engano. |
| Docker Compose | Desenvolver com os serviços abertos. | Fácil de inspecionar. | Precisa subir antes; o estado sobra de um teste para outro. |

## Conceitos

| Conceito | O que é | Quando usar |
| --- | --- | --- |
| Ryuk | Container auxiliar que apaga os outros no fim. | Aparece no `docker ps` durante os testes; é normal. |
| Wait strategy | Regra que diz quando o serviço está pronto: porta, log ou HTTP. | Os módulos prontos já trazem uma. |
