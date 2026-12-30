---
title: Back-end
description: Escolha do framework, validação, autenticação, autorização, roteiro de um endpoint.
---

Back-end é a parte que roda no servidor: recebe os pedidos do front-end, aplica as regras, guarda os dados e responde. É o único lugar em que dá para confiar no resultado, porque o usuário não tem acesso a ele.

Por isso ficam aqui as decisões que não podem ser burladas: quem é a pessoa, o que ela pode fazer e se o dado é válido. O framework cuida do HTTP, e o seu trabalho é a regra de negócio e essas conferências.

## Escolher o framework

| Opção | Quando usar | Prós | Contras |
| --- | --- | --- | --- |
| [Spring](/anotacoes/construcao/spring/) | Sistema grande, com muita regra e integração. | Tem pronto quase tudo; tipos ajudam a mudar sem medo. | Muito para aprender; sobe devagar e gasta memória. |
| [FastAPI](/anotacoes/construcao/fastapi/) | API com JSON, ou algo perto de dados e IA. | Validação e documentação saem dos tipos. | Banco, login e migração você escolhe e monta. |
| [Flask](/anotacoes/construcao/flask/) | Site pequeno com páginas HTML, protótipo. | Mínimo e com extensão para tudo. | Validação e documentação por sua conta. |

## Validação

Tudo o que vem de fora é suspeito, inclusive do seu próprio front-end: qualquer um chama a API com `curl`. Validar no navegador é conforto; no servidor, é regra.

| Tipo | O que é | Onde aparece |
| --- | --- | --- |
| Formato | Campo existe, tipo e tamanho certos. | Na borda: [`@Valid`](/anotacoes/construcao/spring/#validação) ou [Pydantic](/anotacoes/construcao/fastapi/#pydantic). |
| Regra | Faz sentido agora: há estoque, o pedido está aberto. | No serviço. |
| Integridade | Nunca pode ser quebrada, nem com duas requisições juntas. | No banco: `UNIQUE`, `CHECK`, chave estrangeira. |

- Diga o que é aceito, em vez de listar o que é proibido.
- Receba em um objeto próprio (DTO), não na entidade: senão alguém manda `"admin": true` e o campo é gravado.
- Ponha limite em tudo: tamanho do texto, da lista, do arquivo e da página.

## Autenticação

Provar **quem é**. Não invente a sua: use a do framework ou um serviço pronto.

<figura nome="login" />

| Opção | Quando usar | Prós | Contras |
| --- | --- | --- | --- |
| Sessão com cookie | Site com o seu próprio back-end. É o padrão. | Sair funciona na hora; o JavaScript não lê o cookie `HttpOnly`. | Guarda estado no servidor; precisa de defesa contra [CSRF](/anotacoes/qualidade/seguranca/#csrf). |
| [JWT](/anotacoes/qualidade/seguranca/#jwt) | Aplicativo de celular, ou vários serviços que conferem o mesmo login. | Qualquer serviço confere sem ir ao banco. | Não dá para cancelar antes de vencer. |
| "Entrar com o Google" | Não quer guardar senhas. | Menos risco e menos cadastro. | Depende de outra empresa; trate quem perde a conta. |
| Chave de API | Programa falando com programa. | Simples. | Vale até ser trocada: dê um escopo e um prazo. |

Como guardar a senha: [hash](/anotacoes/qualidade/seguranca/#hash-de-senhas).

## Autorização

Decidir **o que pode**. É a falha mais comum em APIs: o login está certo, mas ninguém conferiu de quem é o recurso.

```python
# Errado: qualquer usuário logado lê o pedido de qualquer um
pedido = sessao.get(Pedido, id)

# Certo: o dono faz parte da busca
pedido = sessao.scalar(
    select(Pedido).where(Pedido.id == id, Pedido.cliente_id == usuario.id)
)
if pedido is None:
    raise HTTPException(404)
```

| Opção | Quando usar | Prós | Contras |
| --- | --- | --- | --- |
| Por papel | Poucos perfis: cliente, atendente, administrador. | Simples de entender. | Não responde "este pedido é meu?". |
| Por dono | Dados de cada usuário. | Resolve a maioria dos casos. | Precisa estar em **toda** consulta. |
| Por regra | "Gerente aprova até 10 mil, na própria loja." | Cobre qualquer caso. | Difícil de auditar se ficar espalhada. |

## Roteiro de um endpoint

1. Rota, método e status combinados com [quem vai usar](/anotacoes/projeto/apis/).
2. Entrada validada em um objeto próprio.
3. Quem é, e se pode mexer **neste** recurso.
4. Regra no serviço, dentro de uma [transação](/anotacoes/construcao/banco-de-dados/#transações) se grava mais de uma coisa.
5. E-mail e serviço externo **fora** da transação, com tempo limite.
6. Erros esperados com o status certo; os outros, no log.
7. Testes: caminho feliz, dado inválido, sem login, recurso de outra pessoa.
