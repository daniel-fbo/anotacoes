---
title: Spring
---

## Injeção de dependência

| Anotação         | O que faz | Quando usar |
| ---------------- | --------- | ----------- |
| `@Component`     |           |             |
| `@Service`       |           |             |
| `@Repository`    |           |             |
| `@Configuration` |           |             |
| `@Bean`          |           |             |
| `@Primary`       |           |             |
| `@Qualifier`     |           |             |

## Web

| Anotação                | O que faz | Quando usar |
| ----------------------- | --------- | ----------- |
| `@RestController`       |           |             |
| `@RequestMapping`       |           |             |
| `@GetMapping`           |           |             |
| `@PostMapping`          |           |             |
| `@PathVariable`         |           |             |
| `@RequestParam`         |           |             |
| `@RequestBody`          |           |             |
| `@ResponseStatus`       |           |             |
| `@RestControllerAdvice` |           |             |
| `@ExceptionHandler`     |           |             |

## Validação

| Anotação    | O que faz | Quando usar |
| ----------- | --------- | ----------- |
| `@Valid`    |           |             |
| `@NotNull`  |           |             |
| `@NotBlank` |           |             |
| `@Size`     |           |             |
| `@Positive` |           |             |

## Dados (JPA)

| Anotação          | O que faz | Quando usar |
| ----------------- | --------- | ----------- |
| `@Entity`         |           |             |
| `@Id`             |           |             |
| `@GeneratedValue` |           |             |
| `@OneToMany`      |           |             |
| `@ManyToOne`      |           |             |
| `@Query`          |           |             |
| `@Transactional`  |           |             |

## Repositórios

| Interface        | O que faz | Quando usar |
| ---------------- | --------- | ----------- |
| `CrudRepository` |           |             |
| `JpaRepository`  |           |             |
| `Pageable`       |           |             |

## Configuração

| Recurso                    | O que faz | Quando usar |
| -------------------------- | --------- | ----------- |
| `application.yml`          |           |             |
| `@Value`                   |           |             |
| `@ConfigurationProperties` |           |             |
| `@Profile`                 |           |             |
| `spring.profiles.active`   |           |             |

## Testes

| Anotação          | O que faz | Quando usar |
| ----------------- | --------- | ----------- |
| `@SpringBootTest` |           |             |
| `@WebMvcTest`     |           |             |
| `@DataJpaTest`    |           |             |
| `@MockitoBean`    |           |             |

## Escolhas

| Opção                  | Quando usar | Prós | Contras |
| ---------------------- | ----------- | ---- | ------- |
| Injeção por construtor |             |      |         |
| Injeção por campo      |             |      |         |
| `FetchType.LAZY`       |             |      |         |
| `FetchType.EAGER`      |             |      |         |

## Conceitos

| Conceito             | O que é | Quando usar |
| -------------------- | ------- | ----------- |
| Bean                 |         |             |
| Inversão de controle |         |             |
| Autoconfiguração     |         |             |
| Starter              |         |             |
| DTO                  |         |             |
| Problema N+1         |         |             |
