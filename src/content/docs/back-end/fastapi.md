---
title: FastAPI
---

## Comandos

| Comando                         | O que faz | Quando usar |
| ------------------------------- | --------- | ----------- |
| `fastapi dev`                   |           |             |
| `fastapi run`                   |           |             |
| `uvicorn <modulo>:app --reload` |           |             |

## Rotas

| Sintaxe          | O que faz | Quando usar |
| ---------------- | --------- | ----------- |
| `@app.get`       |           |             |
| `@app.post`      |           |             |
| `@app.put`       |           |             |
| `@app.patch`     |           |             |
| `@app.delete`    |           |             |
| `APIRouter`      |           |             |
| `status_code`    |           |             |
| `response_model` |           |             |
| `HTTPException`  |           |             |

## Parâmetros

| Sintaxe  | O que faz | Quando usar |
| -------- | --------- | ----------- |
| `Path`   |           |             |
| `Query`  |           |             |
| `Body`   |           |             |
| `Header` |           |             |
| `Cookie` |           |             |
| `File`   |           |             |
| `Form`   |           |             |

## Dependências

| Sintaxe     | O que faz | Quando usar |
| ----------- | --------- | ----------- |
| `Depends`   |           |             |
| `Annotated` |           |             |
| `yield`     |           |             |

## Pydantic

| Recurso           | O que faz | Quando usar |
| ----------------- | --------- | ----------- |
| `BaseModel`       |           |             |
| `Field`           |           |             |
| `field_validator` |           |             |
| `model_validator` |           |             |
| `model_dump`      |           |             |
| `BaseSettings`    |           |             |

## Execução

| Recurso           | O que faz | Quando usar |
| ----------------- | --------- | ----------- |
| `lifespan`        |           |             |
| `BackgroundTasks` |           |             |
| `@app.middleware` |           |             |
| `WebSocket`       |           |             |

## Testes

| Recurso                    | O que faz | Quando usar |
| -------------------------- | --------- | ----------- |
| `TestClient`               |           |             |
| `app.dependency_overrides` |           |             |

## Escolhas

| Opção       | Quando usar | Prós | Contras |
| ----------- | ----------- | ---- | ------- |
| `async def` |             |      |         |
| `def`       |             |      |         |
| FastAPI     |             |      |         |
| Flask       |             |      |         |

## Conceitos

| Conceito               | O que é | Quando usar |
| ---------------------- | ------- | ----------- |
| ASGI                   |         |             |
| OpenAPI                |         |             |
| Injeção de dependência |         |             |
