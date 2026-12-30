---
title: Segurança
description: Hash de senhas, SQL injection, XSS, CSRF, CORS, JWT, segredos.
---

Segurança é impedir que alguém use o sistema para ver, mudar ou derrubar o que não devia. Não é assunto só de sistema grande: robôs testam qualquer endereço público o dia inteiro, em busca das falhas conhecidas.

Quase todas nascem do mesmo descuido: um dado de fora tratado como se fosse seu. Desconfie na entrada e use as defesas do framework, que em geral já vêm ligadas. O resto da página são as falhas mais comuns e como evitar cada uma.

## Hash de senhas

Hash não tem volta: guarda-se o resultado e, no login, compara-se. Para senha, ele precisa ser **lento de propósito**, para que testar bilhões de palpites custe caro.

| Opção | Quando usar | Prós | Contras |
| --- | --- | --- | --- |
| Argon2id | Sistema novo. | Gasta memória também, o que atrapalha placas de vídeo. | Precisa de biblioteca. |
| bcrypt | Já é o padrão do framework, como no Spring. | Testado há décadas. | Limite de 72 bytes: o resto é ignorado ou recusado. |
| SHA-256 | Nunca para senha. Serve para conferir arquivos. | Rápido. | Rápido também para quem ataca. |

```python
from argon2 import PasswordHasher

ph = PasswordHasher()
guardar = ph.hash(senha)        # já inclui um sal diferente para cada senha
ph.verify(guardar, tentativa)   # lança exceção se não bater
```

No login, responda sempre "e-mail ou senha incorretos", sem dizer qual, e limite as tentativas.

## SQL injection

O texto do usuário vira parte do comando. Com `' OR '1'='1`, a primeira consulta devolve todos os clientes.

```python
# Vulnerável
db.execute(f"SELECT * FROM cliente WHERE email = '{email}'")

# Certo: o valor vai separado do comando
db.execute("SELECT * FROM cliente WHERE email = %s", (email,))
```

ORM já faz isso, menos onde você escreve SQL à mão. Nome de coluna, como em "ordenar por", não aceita parâmetro: escolha de uma lista fixa.

## XSS

O texto do usuário vira código na página de **outra** pessoa. Um comentário com `<script>` roda no navegador de quem lê e age como se fosse ela.

| Defesa | O que fazer | Por quê |
| --- | --- | --- |
| Escapar ao mostrar | Deixe o React ou o template fazer; não desligue. | `<` vira `&lt;` e aparece como texto. |
| Atenção às saídas de emergência | `innerHTML`, `dangerouslySetInnerHTML`, `\|safe`: só com HTML limpo por uma biblioteca, como o DOMPurify. | É por aí que quase todo XSS entra. |
| Cookie `HttpOnly` | Marque o da sessão. | O script não consegue ler. |
| `Content-Security-Policy` | Diga de onde podem vir os scripts. | Segunda barreira, se a primeira falhar. |

## CSRF

Outro site faz o navegador da vítima agir no seu. Só existe quando o login vai em **cookie**.

<figura nome="csrf" />

| Defesa | O que faz | Quando usar |
| --- | --- | --- |
| `SameSite=Lax` | O cookie não vai em `POST` vindo de outro site. | Sempre, no cookie da sessão. |
| Token CSRF | Valor secreto no formulário, que o outro site não conhece. | Formulários; o framework já traz. |
| `GET` que não altera nada | O `Lax` deixa passar links. | Sempre. |

Login por cabeçalho `Authorization` não sofre disso: o navegador não manda sozinho.

## CORS

O navegador não deixa uma página ler a resposta de outra **origem** (protocolo, domínio e porta), a não ser que o servidor permita. `localhost:5173` e `localhost:8080` já são duas origens.

```http
Access-Control-Allow-Origin: https://loja.com
Access-Control-Allow-Credentials: true
```

| Situação | O que é | O que fazer |
| --- | --- | --- |
| Erro de CORS no console | O **servidor** não autorizou esta origem. | Configure no back-end. Não há conserto no front-end. |
| Funciona no `curl`, não no navegador | Só o navegador aplica a regra. | É esperado: CORS não protege a API de ninguém. |
| Uma requisição `OPTIONS` antes da sua | O navegador pergunta se pode. | O servidor precisa responder sem exigir login. |
| `*` com cookies | Não é permitido. | Liste as origens. Nunca repita a que chegou sem conferir. |

No desenvolvimento, um proxy no Vite evita o assunto: tudo parece vir da mesma origem.

## JWT

Um texto **assinado**, não cifrado. O servidor confere a assinatura e confia no conteúdo, sem ir ao banco.

```text
eyJhbGciOiJIUzI1NiJ9 . eyJzdWIiOiI3IiwiZXhwIjoxNzk4NzYxNjAwfQ . 3q2-7wAAb...
cabeçalho              dados: {"sub":"7","exp":1798761600}      assinatura
```

| Cuidado | O que fazer | Por quê |
| --- | --- | --- |
| Qualquer um lê os dados | Nada de senha nem dado pessoal. | É só Base64. |
| Não dá para cancelar | Validade curta (minutos) e um *refresh token* guardado no banco. | Token roubado vale até vencer. |
| Algoritmo | Fixe o esperado ao conferir. | Já houve bibliotecas que aceitavam `"alg": "none"`. |
| Onde guardar no navegador | Cookie `HttpOnly`, não `localStorage`. | Um XSS lê o `localStorage` inteiro. |

Se é um site com um back-end só, [sessão com cookie](/anotacoes/construcao/back-end/#autenticação) é mais simples e mais segura.

## Segredos

| Situação | O que fazer | Por quê |
| --- | --- | --- |
| Desenvolvimento | `.env` no `.gitignore`, com um `.env.example` sem valores. | Quem chega sabe o que preencher. |
| CI e produção | Cofre da plataforma: GitHub Secrets, Vault. | Fica fora do código e do log. |
| Foi para o Git | **Troque a chave agora.** Apagar o commit não basta. | Robôs varrem o GitHub em minutos, e o histórico fica nas cópias. |
| Dentro da imagem Docker | Passe ao rodar, não no `ENV` nem no `ARG`. | Quem baixa a imagem vê as camadas. |
| No front-end | Não existe segredo ali. | Tudo que vai para o navegador é público. |

## Antes de publicar

- HTTPS em tudo, cookie com `Secure`, `HttpOnly` e `SameSite`.
- Cada rota confere o [dono do recurso](/anotacoes/construcao/back-end/#autorização).
- Dependências sem falha conhecida: `npm audit`, `pip-audit`, Dependabot.
- O banco não aceita conexão da internet, e a aplicação não usa o usuário administrador.
- O erro que o usuário vê não traz stack trace.
