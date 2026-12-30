---
title: Maven
---

Maven é a ferramenta de build tradicional do Java. O `pom.xml` diz o nome do projeto e de quais bibliotecas ele depende; o Maven baixa tudo, compila, testa e gera o `.jar`.

Ele aposta na convenção: o código fica sempre em `src/main/java` e as etapas têm sempre a mesma ordem. Por isso, quem conhece um projeto Maven sabe mexer em qualquer outro. Entender as fases é o que mais ajuda no dia a dia.

## Ciclos de vida

| Ciclo | O que é | Quando usar |
| --- | --- | --- |
| `clean` | Apaga a pasta `target/`. | Sobrou classe antiga ou o build se comporta de forma estranha. |
| `default` | Do código ao artefato: compila, testa, empacota e publica. | Quase sempre: é o ciclo de `compile`, `test`, `package` e `install`. |
| `site` | Gera um site com a documentação e os relatórios do projeto. | Publicar relatórios; pouco comum hoje. |

Chamar uma fase executa todas as anteriores **do mesmo ciclo**. `mvn package` já compila e testa, mas não limpa.

## Fases do ciclo default

| Fase | O que faz | Quando usar |
| --- | --- | --- |
| `validate` | Confere se o `pom.xml` e o projeto estão corretos. | Testar uma mudança no `pom.xml`. |
| `compile` | Compila `src/main/java` para `target/classes`. | Ver rápido se o código compila. |
| `test` | Compila e roda os testes unitários (Surefire). | Durante o desenvolvimento. |
| `package` | Gera o `.jar` ou `.war` em `target/`. | Precisa do arquivo para rodar ou pôr na imagem Docker. |
| `verify` | Roda as verificações finais, como testes de integração (Failsafe), se configurados. | Antes do PR e na CI: é a checagem completa. |
| `install` | Copia o artefato para `~/.m2`. | Outro projeto **desta máquina** depende dele. |
| `deploy` | Envia o artefato para um repositório remoto. | Publicar uma biblioteca, em geral pela CI. Não é deploy de aplicação. |

## Fases do clean e do site

| Fase | O que faz | Quando usar |
| --- | --- | --- |
| `pre-clean` | Ponto para rodar algo antes da limpeza. | Raro: parar um serviço que usa `target/`. |
| `clean` | Apaga `target/`. | Junto de outra fase: `mvn clean verify`. |
| `post-clean` | Ponto para rodar algo depois da limpeza. | Raro: apagar arquivos gerados fora de `target/`. |
| `pre-site` | Ponto para preparar o conteúdo do site. | Raro: gerar dados para os relatórios. |
| `site` | Gera o site em `target/site`. | Ver a documentação localmente. |
| `post-site` | Ponto para ajustar o site gerado. | Raro: preparar arquivos para o envio. |
| `site-deploy` | Envia o site para o servidor configurado. | Publicar a documentação. |

## Comandos

| Comando | O que faz | Quando usar |
| --- | --- | --- |
| `mvn clean package` | Limpa, testa e gera o artefato. | Gerar um `.jar` do zero. |
| `mvn clean verify` | Limpa e roda tudo, inclusive as verificações. | Conferir antes do PR, sem mexer em `~/.m2`. |
| `mvn clean install` | O mesmo, e instala em `~/.m2`. | Só se outro projeto local usa este; senão, `verify` basta. |
| `mvn test -Dtest=<Classe>` | Roda uma classe de teste; `Classe#metodo` roda um só. | Focar no teste que está falhando. |
| `mvn package -DskipTests` | Compila os testes, mas não os executa. | Gerar o `.jar` rápido, com testes já conferidos. |
| `mvn package -Dmaven.test.skip=true` | Nem compila os testes. | Os testes não compilam e você precisa do artefato mesmo assim. |
| `mvn -pl <modulo> -am verify` | Processa um módulo e os que ele precisa (`-am`). | Projeto com vários módulos, para não rodar tudo. |
| `mvn dependency:tree` | Mostra a árvore de dependências. | Conflito de versão ou descobrir quem trouxe uma biblioteca. |
| `mvn help:effective-pom` | Mostra o `pom.xml` final, com heranças aplicadas. | Descobrir de onde vem uma versão ou configuração. |
| `./mvnw` | Roda o Maven na versão fixada no projeto (wrapper). | Sempre que existir: não exige Maven instalado e iguala as máquinas. |

## Plugins e goals

| Goal | O que faz | Quando usar |
| --- | --- | --- |
| `compiler:compile` | Compila o código principal. | Roda sozinho na fase `compile`. |
| `resources:resources` | Copia `src/main/resources` para `target/classes`. | Roda sozinho em `process-resources`. |
| `surefire:test` | Roda os testes unitários (`*Test`). | Roda sozinho na fase `test`. |
| `failsafe:integration-test` | Roda os testes de integração (`*IT`). | Precisa ser configurado, junto do goal `verify`, que acusa a falha. |
| `jar:jar` | Empacota as classes, sem as dependências. | Roda sozinho na fase `package`. |
| `spring-boot:run` | Sobe a aplicação sem gerar o `.jar`. | Desenvolvimento local. |
| `spring-boot:repackage` | Transforma o `.jar` em executável, com as dependências. | Roda no `package` com o parent do Spring Boot e o plugin declarado. |

## Escopos de dependência

| Escopo | O que é | Quando usar |
| --- | --- | --- |
| `compile` | Disponível em tudo e repassada a quem depende de você. É o padrão. | Bibliotecas que o código usa diretamente. |
| `provided` | Usada para compilar, mas fornecida pelo ambiente. | API de servlet em um `.war`. |
| `runtime` | Só na execução e nos testes. | Driver JDBC: o código usa a interface, não o driver. |
| `test` | Só nos testes; não vai no artefato. | JUnit, Mockito, Testcontainers. |
| `system` | Aponta para um `.jar` no disco. Obsoleto. | Evite: quebra em outra máquina. |
| `import` | Importa as versões de um BOM; só em `<dependencyManagement>`. | Alinhar versões de uma família, como Testcontainers. |

## Partes do pom.xml

| Elemento | O que faz | Quando usar |
| --- | --- | --- |
| `<parent>` | Herda configuração e versões de outro POM. | Projeto Spring Boot ou módulo de um projeto maior. |
| `<properties>` | Define valores reutilizáveis. | Versão do Java e de bibliotecas em um só lugar. |
| `<dependencies>` | Lista o que o projeto usa. | Adicionar uma biblioteca. |
| `<dependencyManagement>` | Fixa versões, sem adicionar a dependência. | POM pai com vários módulos ou importação de BOM. |
| `<build>` | Configura plugins e recursos do build. | Mudar compilação, testes ou empacotamento. |
| `<pluginManagement>` | Fixa versão e configuração de plugins, sem ativá-los. | POM pai, para os módulos herdarem. |
| `<profiles>` | Conjuntos de configuração ativados com `-P`. | Etapa opcional, como testes lentos só na CI. |
| `<modules>` | Lista os subprojetos. | Projeto com vários módulos. |

## Conceitos

| Conceito | O que é | Quando usar |
| --- | --- | --- |
| Fase | Etapa de um ciclo. Sozinha não faz nada: executa os goals ligados a ela. | `mvn <fase>`, como `mvn verify`. |
| Goal | Tarefa de um plugin. | `mvn <plugin>:<goal>`: roda só ela, sem as fases anteriores. |
| Coordenadas (groupId, artifactId, version) | Endereço único de um artefato. | Declarar dependências e publicar bibliotecas. |
| SNAPSHOT | Versão em desenvolvimento, que pode mudar sem trocar de número. | Durante o trabalho; nunca em uma versão publicada. |
| Repositório local (`~/.m2`) | Cache das dependências e do que você instalou. | Dependência corrompida: apague a pasta dela e rode de novo. |
| BOM | POM que só lista versões compatíveis entre si. | Usar várias bibliotecas de uma família sem escolher cada versão. |
