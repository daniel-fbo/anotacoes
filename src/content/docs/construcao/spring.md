---
title: Spring
---

Spring é o framework mais usado em back-end Java e também funciona com Kotlin. O propósito é você escrever só a regra de negócio: ele cria e liga os objetos da aplicação por você, e o Spring Boot já traz servidor, banco, validação e segurança prontos para usar.

Quase tudo é feito com anotações, o que parece mágica no começo. Ajuda lembrar que cada uma só pede ao framework algo que você faria à mão: criar um objeto, abrir uma transação, ler um JSON.

## Injeção de dependência

| Anotação | O que faz | Quando usar |
| --- | --- | --- |
| `@Component` | Registra a classe como bean. | Classe sua que não é serviço nem repositório. |
| `@Service` | Igual ao `@Component`, com outro nome. | Regra de negócio. |
| `@Repository` | Bean de acesso a dados; traduz exceções do banco. | Acesso feito à mão. Interfaces do Spring Data não precisam. |
| `@Configuration` | Classe que declara beans. | Agrupar métodos `@Bean`. |
| `@Bean` | Registra o objeto devolvido pelo método. | Classe de biblioteca, que você não pode anotar. |
| `@Primary` | Marca o bean preferido entre vários do mesmo tipo. | Há um padrão claro. |
| `@Qualifier` | Escolhe um bean pelo nome. | Há vários do mesmo tipo e o ponto de uso decide. |

## Web

| Anotação | O que faz | Quando usar |
| --- | --- | --- |
| `@RestController` | Controller cujo retorno vira JSON. | API REST. |
| `@RequestMapping` | Define o caminho base. | Na classe: `@RequestMapping("/baralhos")`. |
| `@GetMapping` | Responde a GET. | Ler dados, sem alterar nada. |
| `@PostMapping` | Responde a POST. | Criar ou disparar uma ação. |
| `@PathVariable` | Lê um trecho do caminho. | Identificar o recurso: `/baralhos/{id}`. |
| `@RequestParam` | Lê um parâmetro da URL. | Filtro, busca e página: `?pagina=2`. |
| `@RequestBody` | Converte o JSON do corpo em objeto. | POST e PUT; combine com `@Valid`. |
| `@ResponseStatus` | Define o código HTTP da resposta. | 201 ao criar, 204 sem conteúdo. |
| `@RestControllerAdvice` | Trata exceções de todos os controllers. | Um lugar só para o formato dos erros. |
| `@ExceptionHandler` | Método que trata um tipo de exceção. | Transformar "não encontrado" em 404. |

## Validação

| Anotação | O que faz | Quando usar |
| --- | --- | --- |
| `@Valid` | Aciona a validação do objeto e, nos campos, a dos aninhados. | No `@RequestBody`; sem ela, as outras são ignoradas. |
| `@NotNull` | Recusa nulo. | Números, datas e objetos. |
| `@NotBlank` | Recusa nulo, vazio e só espaços. | Textos obrigatórios. |
| `@Size` | Limita o tamanho de texto ou coleção. | Igualar ao limite da coluna. Nulo passa. |
| `@Positive` | Exige número maior que zero. | Quantidade e preço. Nulo passa. |

## Dados (JPA)

| Anotação | O que faz | Quando usar |
| --- | --- | --- |
| `@Entity` | Liga a classe a uma tabela. | Exige construtor sem argumentos; `record` não serve. |
| `@Id` | Marca a chave primária. | Toda entidade. |
| `@GeneratedValue` | O valor da chave é gerado. | `IDENTITY` é simples; `SEQUENCE` permite inserir em lote. |
| `@OneToMany` | Um para muitos. | Use `mappedBy`: quem guarda a chave é o outro lado. |
| `@ManyToOne` | Muitos para um; guarda a chave estrangeira. | Declare `LAZY`: o padrão é `EAGER`. |
| `@Query` | Consulta escrita à mão, em JPQL ou SQL. | O nome do método ficaria enorme, ou precisa de `JOIN FETCH`. |
| `@Transactional` | Abre a transação e desfaz tudo se sair uma exceção unchecked. | No serviço. Não vale em chamada de dentro da mesma classe. |

## Repositórios

| Interface | O que faz | Quando usar |
| --- | --- | --- |
| `CrudRepository` | Salvar, buscar, contar e apagar. | Só o básico. |
| `JpaRepository` | O mesmo, com listas, paginação e `flush`. | Escolha comum em projetos JPA. |
| `Pageable` | Pede uma página, com tamanho e ordem. | Listagem que pode crescer. |

## Configuração

| Recurso | O que faz | Quando usar |
| --- | --- | --- |
| `application.yml` | Configuração da aplicação. | Valores padrão. Segredos vêm do ambiente: `${DB_SENHA}`. |
| `@Value` | Injeta uma propriedade. | Um valor solto. |
| `@ConfigurationProperties` | Liga um grupo de propriedades a uma classe ou `record`. | Várias relacionadas; tem tipo e aceita validação. |
| `@Profile` | Ativa o bean só em certos perfis. | Implementação falsa no desenvolvimento. |
| `spring.profiles.active` | Define os perfis ativos. | Pelo ambiente: `SPRING_PROFILES_ACTIVE=prod`. |

## Testes

| Anotação | O que faz | Quando usar |
| --- | --- | --- |
| `@SpringBootTest` | Sobe a aplicação inteira. | Integração de ponta a ponta. É o mais lento. |
| `@WebMvcTest` | Sobe só a camada web. | Testar rotas, validação e JSON com `MockMvc`. |
| `@DataJpaTest` | Sobe só a parte de JPA e desfaz cada teste. | Testar consultas. |
| `@MockitoBean` | Troca um bean por um mock. | Isolar o serviço no `@WebMvcTest`. Substitui o `@MockBean`. |

## Escolhas

| Opção | Quando usar | Prós | Contras |
| --- | --- | --- | --- |
| Injeção por construtor | Sempre. | Campos `final`; dá para testar sem Spring. | Construtor longo, sinal de classe com funções demais. |
| Injeção por campo | Só em classe de teste. | Menos linhas. | Esconde dependências; difícil de testar. |
| `FetchType.LAZY` | Padrão para todo relacionamento. | Só busca o que usar. | Erro ao acessar fora da transação; risco de N+1. |
| `FetchType.EAGER` | Quase nunca. | O dado sempre está lá. | Busca sempre, mesmo sem precisar. |

## Conceitos

| Conceito | O que é | Quando usar |
| --- | --- | --- |
| Bean | Objeto criado e gerido pelo Spring; um só por aplicação, por padrão. | Não guarde nele dados de uma requisição. |
| Inversão de controle | O framework cria e liga os objetos, não você. | Você só declara do que precisa no construtor. |
| Autoconfiguração | O Boot configura conforme o que acha nas dependências. | Declare o seu bean para substituir o padrão. |
| Starter | Dependência que traz um conjunto pronto. | `spring-boot-starter-data-jpa`. |
| DTO | Objeto só para entrada ou saída da API. | Não expor a entidade; um `record` resolve. |
| Problema N+1 | Uma consulta para a lista e mais uma por item. | Muitos `select` iguais no log: use `JOIN FETCH` ou `@EntityGraph`. |
