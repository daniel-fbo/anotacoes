---
title: Glossário
description: Termos soltos, com link para a página que explica.
---

## Planejamento

| Termo | O que é | Onde aparece |
| --- | --- | --- |
| Backlog | Lista do que falta fazer, em ordem de prioridade. | [Processos](/anotacoes/planejamento/processos/#scrum) |
| Critério de aceitação | Condição para uma história estar pronta. Vira teste. | [Requisitos](/anotacoes/planejamento/requisitos/#critérios-de-aceitação) |
| Épico | História grande demais, que se divide em várias. | Backlog |
| MVP | Menor versão que já resolve o problema de alguém. | [Requisitos](/anotacoes/planejamento/requisitos/#priorização) |
| Requisito não funcional | Como o sistema deve ser: rápido, seguro, no ar. Precisa de número. | [Requisitos](/anotacoes/planejamento/requisitos/#funcionais-e-não-funcionais) |
| Sprint | Período fixo, de uma a quatro semanas, com um objetivo. | [Scrum](/anotacoes/planejamento/processos/#scrum) |
| Stakeholder | Quem tem interesse no resultado: cliente, chefe, usuário. | Requisitos, review |
| WIP | Trabalho começado e não terminado. | [Kanban](/anotacoes/planejamento/processos/#kanban) |
| Wireframe | Rascunho da tela, só com caixas e texto. | [UX](/anotacoes/planejamento/ux/#wireframes) |

## APIs e web

| Termo | O que é | Onde aparece |
| --- | --- | --- |
| API | Contrato pelo qual um programa usa outro, sem conhecer o interior. | [FastAPI](/anotacoes/construcao/fastapi/), [Spring](/anotacoes/construcao/spring/) |
| Autenticação | Descobrir quem é o usuário. Falha: 401. | [Back-end](/anotacoes/construcao/back-end/#autenticação) |
| Autorização | Decidir o que o usuário pode fazer. Falha: 403. | [Back-end](/anotacoes/construcao/back-end/#autorização) |
| Código de status | Número que resume a resposta: 2xx certo, 4xx erro de quem pediu, 5xx erro do servidor. | [Design de APIs](/anotacoes/projeto/apis/#status) |
| CORS | Regra do navegador que bloqueia uma página de ler respostas de outra origem sem permissão do servidor. | [Segurança](/anotacoes/qualidade/seguranca/#cors) |
| CSRF | Ataque em que outro site usa o cookie do usuário logado para agir por ele. | [Segurança](/anotacoes/qualidade/seguranca/#csrf) |
| DNS | Troca o nome do site pelo endereço IP. | [Redes](/anotacoes/fundamentos/redes/#dns) |
| Endpoint | Um método HTTP mais um caminho: `GET /baralhos/{id}`. | [Spring](/anotacoes/construcao/spring/), [Flask](/anotacoes/construcao/flask/) |
| Idempotência | Repetir a operação dá o mesmo efeito que fazê-la uma vez. GET, PUT e DELETE são; POST não. | Novas tentativas, pagamentos, filas |
| JWT | Token assinado que carrega dados do usuário. Assinado não é cifrado: qualquer um lê. | [Segurança](/anotacoes/qualidade/seguranca/#jwt) |
| Middleware | Código que roda em volta de toda requisição. | [FastAPI](/anotacoes/construcao/fastapi/) |
| OAuth 2.0 | Protocolo para um aplicativo acessar algo em nome do usuário, sem receber a senha. | "Entrar com o Google", com OpenID Connect |
| Paginação | Devolver uma lista em partes. Por cursor é mais estável e rápida que por `OFFSET`. | [Design de APIs](/anotacoes/projeto/apis/#paginação), [SQL](/anotacoes/construcao/sql/) |
| Payload | Os dados úteis de uma mensagem, sem os cabeçalhos. | Corpo de requisição, filas |
| Porta | Número que identifica o programa dentro da máquina. | [Redes](/anotacoes/fundamentos/redes/#ip-e-portas) |
| Proxy reverso | Servidor na frente da aplicação: cuida de HTTPS, divide carga e repassa. | Nginx, Caddy |
| Rate limiting | Limitar quantas requisições cada um faz por período. Excedeu: 429. | API pública, login |
| REST | Estilo de API em que a URL é o recurso e o método HTTP é a ação. | [Design de APIs](/anotacoes/projeto/apis/) |
| Serialização | Converter um objeto em texto ou bytes, como JSON. O caminho inverso é a desserialização. | [Spring](/anotacoes/construcao/spring/), [FastAPI](/anotacoes/construcao/fastapi/) |
| TLS | Cifra a conexão e prova quem é o servidor. É o S do HTTPS. | [Redes](/anotacoes/fundamentos/redes/#tls) |
| Webhook | O outro sistema chama a sua URL quando algo acontece. | Pagamentos, GitHub |
| WebSocket | Conexão que fica aberta e envia nos dois sentidos. | [Redes](/anotacoes/fundamentos/redes/#websocket), [FastAPI](/anotacoes/construcao/fastapi/) |
| XSS | Ataque que faz a página executar script alheio. Defesa: escapar o que veio do usuário. | [Segurança](/anotacoes/qualidade/seguranca/#xss) |

## Dados

| Termo | O que é | Onde aparece |
| --- | --- | --- |
| ACID | Atomicidade, consistência, isolamento e durabilidade: o que uma transação garante. | [Banco de dados](/anotacoes/construcao/banco-de-dados/#transações) |
| Cache | Cópia de algo caro, guardada perto. O difícil é saber quando invalidar. | [Arquitetura](/anotacoes/projeto/arquitetura/#cache), [Docker](/anotacoes/entrega/docker/), [Gradle](/anotacoes/entrega/gradle/) |
| Chave estrangeira | Coluna que aponta para a linha de outra tabela. | [Modelagem](/anotacoes/projeto/modelagem/#chaves) |
| Consistência eventual | As cópias podem divergir por um tempo e depois se igualam. | Réplicas, filas, caches |
| Injeção de SQL | Entrada do usuário executada como SQL. Defesa: parâmetros, nunca concatenar texto. | [Segurança](/anotacoes/qualidade/seguranca/#sql-injection) |
| Lock otimista | Não trava: confere uma versão ao gravar e falha se alguém mudou antes. | `@Version` no JPA |
| Lock pessimista | Trava a linha enquanto trabalha; os outros esperam. | `SELECT ... FOR UPDATE` no [PostgreSQL](/anotacoes/construcao/postgresql/) |
| Migração | Mudança de estrutura do banco em arquivo versionado. | [Flyway](/anotacoes/construcao/flyway/) |
| N+1 | Uma consulta para a lista e mais uma para cada item. Troque por um `JOIN` ou busca em lote. | ORMs: Hibernate no [Spring](/anotacoes/construcao/spring/), SQLAlchemy |
| Normalização | Guardar cada fato em um lugar só. | [Modelagem](/anotacoes/projeto/modelagem/#normalização) |
| ORM | Biblioteca que liga classes a tabelas e gera o SQL. | Hibernate no [Spring](/anotacoes/construcao/spring/), SQLAlchemy |
| Pool de conexões | Conexões abertas e reaproveitadas, porque abrir custa caro. | HikariCP no [Spring](/anotacoes/construcao/spring/) |
| Replicação | Manter cópias do banco em outros servidores. | Leitura em escala e recuperação |
| Seletividade | Quanto um filtro reduz as linhas. Quanto menos sobram, mais o índice ajuda. | [Banco de dados](/anotacoes/construcao/banco-de-dados/#índices) |
| Sharding | Dividir os dados entre servidores por uma chave. | Só quando um servidor não basta |
| Transação | Conjunto de operações que vale inteiro ou não vale. | [Banco de dados](/anotacoes/construcao/banco-de-dados/#transações), [Spring](/anotacoes/construcao/spring/) |
| Upsert | Inserir ou, se já existir, atualizar. | `ON CONFLICT` no [PostgreSQL](/anotacoes/construcao/postgresql/) |

## Arquitetura e código

| Termo | O que é | Onde aparece |
| --- | --- | --- |
| Abstração | Expor o que algo faz e esconder como. | Interfaces: [Java](/anotacoes/linguagens/java/), [Kotlin](/anotacoes/linguagens/kotlin/) |
| Acoplamento | Quanto uma parte depende dos detalhes de outra. Quanto menor, mais fácil mudar. | Revisão de código |
| Callback | Função passada para ser chamada depois. | [TypeScript](/anotacoes/linguagens/typescript/), ponteiro para função em [C](/anotacoes/linguagens/c/) |
| Closure | Função que lembra as variáveis de onde foi criada. | [TypeScript](/anotacoes/linguagens/typescript/), [Python](/anotacoes/linguagens/python/), [Kotlin](/anotacoes/linguagens/kotlin/) |
| Code smell | Sinal de que o código pode melhorar, mesmo funcionando. | [Código limpo](/anotacoes/construcao/codigo-limpo/#code-smells) |
| Coesão | Quanto as partes de um módulo tratam do mesmo assunto. Quanto maior, melhor. | Divisão em classes e pacotes |
| Composição | Montar um objeto com outros, em vez de herdar. Costuma ser mais flexível. | [Java](/anotacoes/linguagens/java/#poo) |
| Dívida técnica | Atalho de hoje que encarece as mudanças de amanhã. | Backlog |
| DRY | Não repetir a mesma **regra** em dois lugares. Trechos parecidos por acaso podem continuar separados. | [Código limpo](/anotacoes/construcao/codigo-limpo/#duplicação) |
| Efeito colateral | O que a função altera além de devolver um valor. | Testes, código concorrente |
| Encapsulamento | Só o próprio objeto altera o seu estado, por operações que mantêm as regras. | [Java](/anotacoes/linguagens/java/), [C++](/anotacoes/linguagens/cpp/) |
| Função pura | Mesma entrada, mesma saída, sem efeito colateral. | Fácil de testar |
| Injeção de dependência | A classe recebe o que usa, em vez de criar. | [Padrões e SOLID](/anotacoes/projeto/padroes/#injeção-de-dependência), [Spring](/anotacoes/construcao/spring/) |
| Microsserviços | Serviços pequenos, publicados separados. Trocam simplicidade por independência entre equipes. | [Arquitetura](/anotacoes/projeto/arquitetura/#monólito-e-microsserviços) |
| Monólito | Um só sistema, publicado inteiro. Bom ponto de partida. | [Arquitetura](/anotacoes/projeto/arquitetura/#monólito-e-microsserviços) |
| Padrão de projeto | Solução conhecida para um problema comum: Strategy, Factory, Observer. | [Padrões e SOLID](/anotacoes/projeto/padroes/) |
| Polimorfismo | A mesma chamada executa código diferente conforme o tipo. | [Java](/anotacoes/linguagens/java/), [C++](/anotacoes/linguagens/cpp/) |
| Refatoração | Melhorar a estrutura sem mudar o comportamento. Exige testes. | [Código limpo](/anotacoes/construcao/codigo-limpo/#refatoração); commit `chore` |
| SOLID | Cinco princípios de orientação a objetos; o mais útil é uma responsabilidade por classe. | [Padrões e SOLID](/anotacoes/projeto/padroes/#solid) |
| YAGNI | Não construir o que ainda não é necessário. | Planejamento de features |

## Concorrência

| Termo | O que é | Onde aparece |
| --- | --- | --- |
| Assíncrono | Começa a operação e segue sem esperar; o resultado chega depois. | [TypeScript](/anotacoes/linguagens/typescript/), [FastAPI](/anotacoes/construcao/fastapi/) |
| Backpressure | O consumidor lento faz o produtor diminuir o ritmo. | Filas e fluxos |
| Bloqueante | Segura a thread até terminar. | Erro comum dentro de `async def` |
| Concorrência | Lidar com várias tarefas no mesmo período, alternando entre elas. | [Python](/anotacoes/linguagens/python/), [Kotlin](/anotacoes/linguagens/kotlin/) |
| Condição de corrida | O resultado depende da ordem em que as threads chegam. | [Sistemas operacionais](/anotacoes/fundamentos/sistemas-operacionais/#concorrência) |
| Corrotina | Função que pausa e retoma sem prender a thread. | [Kotlin](/anotacoes/linguagens/kotlin/), [Python](/anotacoes/linguagens/python/) |
| Deadlock | Dois esperam um pelo outro e ninguém anda. | [Sistemas operacionais](/anotacoes/fundamentos/sistemas-operacionais/#concorrência), [PostgreSQL](/anotacoes/construcao/postgresql/) |
| Fila de mensagens | Guarda tarefas entre quem produz e quem consome. | [Arquitetura](/anotacoes/projeto/arquitetura/#filas) |
| Mutex | Trava que deixa entrar uma thread por vez. | `synchronized` em [Java](/anotacoes/linguagens/java/) |
| Operação atômica | Acontece inteira, sem que ninguém veja o meio. | Contadores, transações |
| Paralelismo | Executar várias tarefas no mesmo instante, em núcleos diferentes. | Cálculo pesado |
| Processo | Programa em execução, com memória própria. | [Sistemas operacionais](/anotacoes/fundamentos/sistemas-operacionais/#processos-e-threads) |
| Thread | Linha de execução dentro do processo; divide a memória com as outras. | [Sistemas operacionais](/anotacoes/fundamentos/sistemas-operacionais/#processos-e-threads) |

## Build e entrega

| Termo | O que é | Onde aparece |
| --- | --- | --- |
| Ambiente de homologação | Cópia da produção para o teste final (*staging*). | Antes de publicar |
| Artefato | O que o build produz: `.jar`, imagem, APK. | [Maven](/anotacoes/entrega/maven/), [Gradle](/anotacoes/entrega/gradle/), [Docker](/anotacoes/entrega/docker/) |
| CD | Entrega contínua: o que passou na CI fica pronto para publicar ou já é publicado. | [CI/CD](/anotacoes/entrega/ci-cd/) |
| CI | Integração contínua: todo push passa por build e testes automáticos. | [CI/CD](/anotacoes/entrega/ci-cd/) |
| Dependência transitiva | Dependência da sua dependência, que vem junto. | [Build](/anotacoes/entrega/build/#dependências) |
| Feature flag | Chave que liga ou desliga algo sem publicar de novo. | [CI/CD](/anotacoes/entrega/ci-cd/#deploy) |
| Health check | Rota que diz se a aplicação está bem. | [Logs e monitoramento](/anotacoes/entrega/monitoramento/#health-check) |
| Lockfile | Registro das versões exatas instaladas. Vai para o Git. | [Build](/anotacoes/entrega/build/#dependências) |
| Observabilidade | Entender o sistema por fora: logs, métricas e rastros. | [Logs e monitoramento](/anotacoes/entrega/monitoramento/) |
| Percentil (p95) | Valor abaixo do qual ficam 95% das medidas. Melhor que a média para tempo de resposta. | [Logs e monitoramento](/anotacoes/entrega/monitoramento/#métricas) |
| Pipeline | Sequência de etapas automáticas, do código à publicação. | [CI/CD](/anotacoes/entrega/ci-cd/) |
| Rollback | Voltar à versão anterior após um problema. | [CI/CD](/anotacoes/entrega/ci-cd/#rollback) |
| Variável de ambiente | Configuração passada pelo sistema, fora do código. | [Sistemas operacionais](/anotacoes/fundamentos/sistemas-operacionais/#variáveis-de-ambiente) |
| Versionamento semântico | `MAIOR.MENOR.CORREÇÃO`: quebra, novidade compatível, conserto. | [Build](/anotacoes/entrega/build/#versões), tags no [Git](/anotacoes/entrega/git/#tags) |

## Testes

| Termo | O que é | Onde aparece |
| --- | --- | --- |
| Caso de borda | Entrada no limite: vazio, zero, um, máximo, repetido. | `parametrize` no [Pytest](/anotacoes/qualidade/pytest/) |
| Fixture | Estado preparado para o teste. | [Pytest](/anotacoes/qualidade/pytest/) |
| Mock | Objeto falso no lugar do real, para o teste. | [Testes](/anotacoes/qualidade/testes/#mocks) |
| Pirâmide de testes | Muitos unitários, alguns de integração, poucos de ponta a ponta. | [Testes](/anotacoes/qualidade/testes/) |
| TDD | Escrever o teste, ver falhar, fazer passar e limpar. | [Testes](/anotacoes/qualidade/testes/#tdd) |
| Teste de ponta a ponta | Usa o sistema como o usuário faria. Poucos: são lentos. | [Testes](/anotacoes/qualidade/testes/#ponta-a-ponta) |
| Teste de regressão | Garante que um erro corrigido não volte. | [Testes](/anotacoes/qualidade/testes/#o-que-testar) |
| Teste instável | Passa e falha sem mudança no código (*flaky*). Causas: tempo, ordem, dados que sobram. | [Testcontainers](/anotacoes/qualidade/testcontainers/), [Pytest](/anotacoes/qualidade/pytest/) |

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
| Hash | Função que transforma dados em um número de tamanho fixo. | `HashMap`, checksums, commits do [Git](/anotacoes/entrega/git/) |
| Heap (estrutura) | Árvore em que o topo é o menor ou o maior. Não é a memória heap. | `priority_queue`, Dijkstra |
| Invariante | O que é verdade em toda volta do laço. Base da prova de corretude. | Provas, depuração |
| Memoização | Guardar o resultado de cada chamada. | `@cache` em [Python](/anotacoes/linguagens/python/) |
| Notação O | Limite superior do crescimento, sem constantes: O(n log n). | [C++](/anotacoes/linguagens/cpp/), Big O Lab |
| Programação dinâmica | Resolve subproblemas repetidos uma vez e guarda. | Mochila, maior subsequência |
