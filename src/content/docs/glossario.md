---
title: Glossário
---

## APIs e web

| Termo | O que é | Onde aparece |
| --- | --- | --- |
| API | Contrato pelo qual um programa usa outro, sem conhecer o interior. | [FastAPI](/anotacoes/back-end/fastapi/), [Spring](/anotacoes/back-end/spring/) |
| Autenticação | Descobrir quem é o usuário. Falha: 401. | Login, token, sessão |
| Autorização | Decidir o que o usuário pode fazer. Falha: 403. | Papéis e permissões |
| Código de status | Número que resume a resposta: 2xx certo, 4xx erro de quem pediu, 5xx erro do servidor. | [FastAPI](/anotacoes/back-end/fastapi/), [Spring](/anotacoes/back-end/spring/) |
| CORS | Regra do navegador que bloqueia uma página de ler respostas de outra origem sem permissão do servidor. | Front-end e API em endereços diferentes |
| CSRF | Ataque em que outro site usa o cookie do usuário logado para agir por ele. | Login por cookie: [Flask](/anotacoes/back-end/flask/), [Spring](/anotacoes/back-end/spring/) |
| Endpoint | Um método HTTP mais um caminho: `GET /baralhos/{id}`. | [Spring](/anotacoes/back-end/spring/), [Flask](/anotacoes/back-end/flask/) |
| Idempotência | Repetir a operação dá o mesmo efeito que fazê-la uma vez. GET, PUT e DELETE são; POST não. | Novas tentativas, pagamentos, filas |
| JWT | Token assinado que carrega dados do usuário. Assinado não é cifrado: qualquer um lê. | Autenticação sem sessão no servidor |
| Middleware | Código que roda em volta de toda requisição. | [FastAPI](/anotacoes/back-end/fastapi/) |
| OAuth 2.0 | Protocolo para um aplicativo acessar algo em nome do usuário, sem receber a senha. | "Entrar com o Google", com OpenID Connect |
| Paginação | Devolver uma lista em partes. Por cursor é mais estável e rápida que por `OFFSET`. | [SQL](/anotacoes/linguagens/sql/), [Spring](/anotacoes/back-end/spring/) |
| Payload | Os dados úteis de uma mensagem, sem os cabeçalhos. | Corpo de requisição, filas |
| Proxy reverso | Servidor na frente da aplicação: cuida de HTTPS, divide carga e repassa. | Nginx, Caddy |
| Rate limiting | Limitar quantas requisições cada um faz por período. Excedeu: 429. | API pública, login |
| REST | Estilo de API em que a URL é o recurso e o método HTTP é a ação. | [Spring](/anotacoes/back-end/spring/), [FastAPI](/anotacoes/back-end/fastapi/) |
| Serialização | Converter um objeto em texto ou bytes, como JSON. O caminho inverso é a desserialização. | [Spring](/anotacoes/back-end/spring/), [FastAPI](/anotacoes/back-end/fastapi/) |
| Webhook | O outro sistema chama a sua URL quando algo acontece. | Pagamentos, GitHub |
| WebSocket | Conexão que fica aberta e envia nos dois sentidos. | [FastAPI](/anotacoes/back-end/fastapi/) |
| XSS | Ataque que faz a página executar script alheio. Defesa: escapar o que veio do usuário. | Templates do [Flask](/anotacoes/back-end/flask/) |

## Dados

| Termo | O que é | Onde aparece |
| --- | --- | --- |
| Cache | Cópia de algo caro, guardada perto. O difícil é saber quando invalidar. | [Docker](/anotacoes/build/docker/), [Gradle](/anotacoes/build/gradle/), HTTP |
| Consistência eventual | As cópias podem divergir por um tempo e depois se igualam. | Réplicas, filas, caches |
| Injeção de SQL | Entrada do usuário executada como SQL. Defesa: parâmetros, nunca concatenar texto. | [SQL](/anotacoes/linguagens/sql/), [Python](/anotacoes/linguagens/python/), [Java](/anotacoes/linguagens/java/) |
| Lock otimista | Não trava: confere uma versão ao gravar e falha se alguém mudou antes. | `@Version` no JPA |
| Lock pessimista | Trava a linha enquanto trabalha; os outros esperam. | `SELECT ... FOR UPDATE` no [PostgreSQL](/anotacoes/back-end/postgresql/) |
| Migração | Mudança de estrutura do banco em arquivo versionado. | [Flyway](/anotacoes/back-end/flyway/) |
| N+1 | Uma consulta para a lista e mais uma para cada item. Troque por um `JOIN` ou busca em lote. | ORMs: Hibernate no [Spring](/anotacoes/back-end/spring/), SQLAlchemy |
| ORM | Biblioteca que liga classes a tabelas e gera o SQL. | Hibernate no [Spring](/anotacoes/back-end/spring/), SQLAlchemy |
| Pool de conexões | Conexões abertas e reaproveitadas, porque abrir custa caro. | HikariCP no [Spring](/anotacoes/back-end/spring/) |
| Replicação | Manter cópias do banco em outros servidores. | Leitura em escala e recuperação |
| Seletividade | Quanto um filtro reduz as linhas. Quanto menos sobram, mais o índice ajuda. | [PostgreSQL](/anotacoes/back-end/postgresql/) |
| Sharding | Dividir os dados entre servidores por uma chave. | Só quando um servidor não basta |
| Transação | Conjunto de operações que vale inteiro ou não vale. | [SQL](/anotacoes/linguagens/sql/), [Spring](/anotacoes/back-end/spring/) |
| Upsert | Inserir ou, se já existir, atualizar. | `ON CONFLICT` no [PostgreSQL](/anotacoes/back-end/postgresql/) |

## Arquitetura e código

| Termo | O que é | Onde aparece |
| --- | --- | --- |
| Abstração | Expor o que algo faz e esconder como. | Interfaces: [Java](/anotacoes/linguagens/java/), [Kotlin](/anotacoes/linguagens/kotlin/) |
| Acoplamento | Quanto uma parte depende dos detalhes de outra. Quanto menor, mais fácil mudar. | Revisão de código |
| Callback | Função passada para ser chamada depois. | [TypeScript](/anotacoes/linguagens/typescript/), ponteiro para função em [C](/anotacoes/linguagens/c/) |
| Closure | Função que lembra as variáveis de onde foi criada. | [TypeScript](/anotacoes/linguagens/typescript/), [Python](/anotacoes/linguagens/python/), [Kotlin](/anotacoes/linguagens/kotlin/) |
| Coesão | Quanto as partes de um módulo tratam do mesmo assunto. Quanto maior, melhor. | Divisão em classes e pacotes |
| Composição | Montar um objeto com outros, em vez de herdar. Costuma ser mais flexível. | Alternativa à herança |
| Dívida técnica | Atalho de hoje que encarece as mudanças de amanhã. | Backlog |
| DRY | Não repetir a mesma **regra** em dois lugares. Trechos parecidos por acaso podem continuar separados. | Refatoração |
| Efeito colateral | O que a função altera além de devolver um valor. | Testes, código concorrente |
| Encapsulamento | Só o próprio objeto altera o seu estado, por operações que mantêm as regras. | [Java](/anotacoes/linguagens/java/), [C++](/anotacoes/linguagens/cpp/) |
| Função pura | Mesma entrada, mesma saída, sem efeito colateral. | Fácil de testar |
| Microsserviços | Serviços pequenos, publicados separados. Trocam simplicidade por independência entre equipes. | Várias equipes |
| Monólito | Um só sistema, publicado inteiro. Bom ponto de partida. | Maioria dos projetos |
| Padrão de projeto | Solução conhecida para um problema comum: Strategy, Factory, Observer. | Vocabulário em revisão |
| Polimorfismo | A mesma chamada executa código diferente conforme o tipo. | [Java](/anotacoes/linguagens/java/), [C++](/anotacoes/linguagens/cpp/) |
| Refatoração | Melhorar a estrutura sem mudar o comportamento. Exige testes. | Commit `chore`, separado de `feat` |
| SOLID | Cinco princípios de orientação a objetos; o mais útil é uma responsabilidade por classe. | [Java](/anotacoes/linguagens/java/), [Spring](/anotacoes/back-end/spring/) |
| YAGNI | Não construir o que ainda não é necessário. | Planejamento de features |

## Concorrência

| Termo | O que é | Onde aparece |
| --- | --- | --- |
| Assíncrono | Começa a operação e segue sem esperar; o resultado chega depois. | [TypeScript](/anotacoes/linguagens/typescript/), [FastAPI](/anotacoes/back-end/fastapi/) |
| Backpressure | O consumidor lento faz o produtor diminuir o ritmo. | Filas e fluxos |
| Bloqueante | Segura a thread até terminar. | Erro comum dentro de `async def` |
| Concorrência | Lidar com várias tarefas no mesmo período, alternando entre elas. | [Python](/anotacoes/linguagens/python/), [Kotlin](/anotacoes/linguagens/kotlin/) |
| Condição de corrida | O resultado depende da ordem em que as threads chegam. | Contador compartilhado, saldo |
| Corrotina | Função que pausa e retoma sem prender a thread. | [Kotlin](/anotacoes/linguagens/kotlin/), [Python](/anotacoes/linguagens/python/) |
| Fila de mensagens | Guarda tarefas entre quem produz e quem consome. | RabbitMQ, Kafka, tabela no [PostgreSQL](/anotacoes/back-end/postgresql/) |
| Mutex | Trava que deixa entrar uma thread por vez. | `synchronized` em [Java](/anotacoes/linguagens/java/) |
| Operação atômica | Acontece inteira, sem que ninguém veja o meio. | Contadores, transações |
| Paralelismo | Executar várias tarefas no mesmo instante, em núcleos diferentes. | Cálculo pesado |
| Processo | Programa em execução, com memória própria. | [Docker](/anotacoes/build/docker/), [Python](/anotacoes/linguagens/python/) |
| Thread | Linha de execução dentro do processo; divide a memória com as outras. | [Java](/anotacoes/linguagens/java/) |

## Build e entrega

| Termo | O que é | Onde aparece |
| --- | --- | --- |
| Ambiente de homologação | Cópia da produção para o teste final (*staging*). | Antes de publicar |
| Artefato | O que o build produz: `.jar`, imagem, APK. | [Maven](/anotacoes/build/maven/), [Gradle](/anotacoes/build/gradle/), [Docker](/anotacoes/build/docker/) |
| CD | Entrega contínua: o que passou na CI fica pronto para publicar ou já é publicado. | GitHub Actions |
| CI | Integração contínua: todo push passa por build e testes automáticos. | GitHub Actions |
| Dependência transitiva | Dependência da sua dependência, que vem junto. | `dependency:tree` no [Maven](/anotacoes/build/maven/) |
| Feature flag | Chave que liga ou desliga algo sem publicar de novo. | Liberar aos poucos |
| Lockfile | Registro das versões exatas instaladas. Vai para o Git. | `package-lock.json` |
| Observabilidade | Entender o sistema por fora: logs, métricas e rastros. | Produção |
| Pipeline | Sequência de etapas automáticas, do código à publicação. | CI e CD |
| Rollback | Voltar à versão anterior após um problema. | Deploy; tenha um plano antes |
| Variável de ambiente | Configuração passada pelo sistema, fora do código. | [Docker](/anotacoes/build/docker/), [Spring](/anotacoes/back-end/spring/) |
| Versionamento semântico | `MAIOR.MENOR.CORREÇÃO`: quebra, novidade compatível, conserto. | Tags no [Git](/anotacoes/versionamento/git/), dependências |

## Testes

| Termo | O que é | Onde aparece |
| --- | --- | --- |
| Caso de borda | Entrada no limite: vazio, zero, um, máximo, repetido. | `parametrize` no [Pytest](/anotacoes/testes/pytest/) |
| Fixture | Estado preparado para o teste. | [Pytest](/anotacoes/testes/pytest/) |
| Pirâmide de testes | Muitos unitários, alguns de integração, poucos de ponta a ponta. | Estratégia da suíte |
| TDD | Escrever o teste, ver falhar, fazer passar e limpar. | [Pytest](/anotacoes/testes/pytest/), JUnit |
| Teste de ponta a ponta | Usa o sistema como o usuário faria. Poucos: são lentos. | Playwright |
| Teste de regressão | Garante que um erro corrigido não volte. | Todo `fix` |
| Teste instável | Passa e falha sem mudança no código (*flaky*). Causas: tempo, ordem, dados que sobram. | [Testcontainers](/anotacoes/testes/testcontainers/), [Pytest](/anotacoes/testes/pytest/) |

## Algoritmos

| Termo | O que é | Onde aparece |
| --- | --- | --- |
| Algoritmo guloso | Escolhe o melhor a cada passo, sem voltar. Só vale com prova. | Huffman, Kruskal |
| Backtracking | Tenta, e desfaz quando não dá. | Sudoku, n rainhas |
| Colisão | Duas entradas com o mesmo hash. | `unordered_map` em [C++](/anotacoes/linguagens/cpp/) |
| Complexidade | Como o tempo ou a memória crescem com a entrada. | Escolha de algoritmo |
| Custo amortizado | Média por operação em uma sequência: `push_back` é O(1) amortizado, embora às vezes copie tudo. | `vector` em [C++](/anotacoes/linguagens/cpp/) |
| Divisão e conquista | Divide, resolve as partes e combina. | Merge sort |
| Grafo | Vértices ligados por arestas. | Mapas, dependências, redes |
| Hash | Função que transforma dados em um número de tamanho fixo. | `HashMap`, checksums, commits do [Git](/anotacoes/versionamento/git/) |
| Heap (estrutura) | Árvore em que o topo é o menor ou o maior. Não é a memória heap. | `priority_queue`, Dijkstra |
| Invariante | O que é verdade em toda volta do laço. Base da prova de corretude. | Provas, depuração |
| Memoização | Guardar o resultado de cada chamada. | `@cache` em [Python](/anotacoes/linguagens/python/) |
| Notação O | Limite superior do crescimento, sem constantes: O(n log n). | [C++](/anotacoes/linguagens/cpp/), Big O Lab |
| Programação dinâmica | Resolve subproblemas repetidos uma vez e guarda. | Mochila, maior subsequência |
