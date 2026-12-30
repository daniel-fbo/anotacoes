---
title: FastAPI
---

FastAPI é um framework Python para APIs. Você declara os tipos do que entra e do que sai, e ele valida, converte e monta a documentação a partir disso, com uma página de testes pronta em `/docs`.

É uma boa escolha quando o resultado é JSON e quando o resto do projeto já é Python, como em dados e inteligência artificial. Banco, login e migrações ficam por sua conta, com as bibliotecas que preferir.

## Comandos

| Comando | O que faz | Quando usar |
| --- | --- | --- |
| `fastapi dev` | Sobe com recarga automática, só na sua máquina. | Desenvolvimento. |
| `fastapi run` | Sobe sem recarga, aberto à rede. | Produção ou container. |
| `uvicorn <modulo>:app --reload` | Sobe direto pelo servidor ASGI. | Projeto sem a CLI do FastAPI ou com opções próprias do Uvicorn. |

## Rotas

| Sintaxe | O que faz | Quando usar |
| --- | --- | --- |
| `@app.get` | Responde a GET. | Ler dados. |
| `@app.post` | Responde a POST. | Criar; combine com `status_code=201`. |
| `@app.put` | Responde a PUT. | Trocar o recurso inteiro. |
| `@app.patch` | Responde a PATCH. | Mudar alguns campos: `model_dump(exclude_unset=True)`. |
| `@app.delete` | Responde a DELETE. | Apagar, em geral com 204. |
| `APIRouter` | Agrupa rotas em outro arquivo. | Mais de um assunto na API; una com `app.include_router`. |
| `status_code` | Define o código de sucesso. | Quando não for 200. |
| `response_model` | Filtra e valida a resposta. | Garantir que a senha não saia. O tipo de retorno faz o mesmo. |
| `HTTPException` | Interrompe e devolve um erro HTTP. | 404, 403, 409. Use `raise`, não `return`. |

## Parâmetros

| Sintaxe | O que faz | Quando usar |
| --- | --- | --- |
| `Path` | Valida um trecho do caminho. | `/itens/{id}` com `ge=1`. |
| `Query` | Valida um parâmetro da URL. | Limitar página: `Query(le=100)`. |
| `Body` | Lê um valor solto do corpo. | Corpo sem modelo; com `BaseModel` não precisa. |
| `Header` | Lê um cabeçalho. | `user_agent` vira `User-Agent` sozinho. |
| `Cookie` | Lê um cookie. | Sessão no navegador. |
| `File` | Recebe um arquivo; com `UploadFile`, sem pôr tudo na memória. | Upload. Exige `python-multipart`. |
| `Form` | Lê campos de formulário. | Login OAuth2 ou formulário HTML. Exige `python-multipart`. |

## Dependências

| Sintaxe | O que faz | Quando usar |
| --- | --- | --- |
| `Depends` | Executa uma função e injeta o resultado. | Sessão do banco, usuário atual, paginação. |
| `Annotated` | Junta o tipo e o `Depends` ou `Query`. | Forma recomendada; dá para reusar: `Sessao = Annotated[Session, Depends(...)]`. |
| `yield` | Separa abertura e fechamento na dependência. | Fechar a sessão após a requisição, mesmo com erro. |

## Pydantic

| Recurso | O que faz | Quando usar |
| --- | --- | --- |
| `BaseModel` | Modelo que valida e converte os dados. | Entrada e saída da API. |
| `Field` | Adiciona limites, padrão e descrição ao campo. | `Field(min_length=3)`. |
| `field_validator` | Valida um campo com código próprio. | Regra que o `Field` não cobre. |
| `model_validator` | Valida o modelo inteiro. | Regra entre campos: fim depois do início. |
| `model_dump` | Converte o modelo em `dict`. | Passar os dados ao banco. |
| `BaseSettings` | Lê configuração do ambiente e do `.env`. | Configuração da aplicação. Vem do pacote `pydantic-settings`. |

## Execução

| Recurso | O que faz | Quando usar |
| --- | --- | --- |
| `lifespan` | Código na subida e na descida da aplicação. | Abrir e fechar conexões; substitui o `on_event`. |
| `BackgroundTasks` | Roda algo depois de responder. | Tarefa curta, como um e-mail. Se for pesada, use uma fila. |
| `@app.middleware` | Executa em volta de toda requisição. | Log e tempo de resposta. |
| `WebSocket` | Conexão aberta nos dois sentidos. | Chat, progresso ao vivo. |

## Testes

| Recurso | O que faz | Quando usar |
| --- | --- | --- |
| `TestClient` | Chama a API sem subir servidor. | Testar rotas; use com `with` para rodar o `lifespan`. |
| `app.dependency_overrides` | Troca uma dependência por outra. | Banco de teste ou usuário falso; limpe no fim. |

## Escolhas

| Opção | Quando usar | Prós | Contras |
| --- | --- | --- | --- |
| `async def` | As bibliotecas usadas aceitam `await`. | Muitas esperas ao mesmo tempo com poucos recursos. | Uma chamada bloqueante trava todas as requisições. |
| `def` | Biblioteca síncrona, como o SQLAlchemy sem o modo assíncrono. | Roda em outra thread, sem travar as demais. | Limitado pelo número de threads. |

## Conceitos

| Conceito | O que é | Quando usar |
| --- | --- | --- |
| ASGI | Interface assíncrona entre servidor e aplicação Python. | Uvicorn é o servidor; FastAPI, a aplicação. |
| OpenAPI | Descrição da API gerada a partir dos tipos. | Teste em `/docs`; o JSON fica em `/openapi.json`. |
| Injeção de dependência | A rota declara do que precisa e o framework entrega. | Evita repetir código e facilita os testes. |
