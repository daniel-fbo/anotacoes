---
title: Flask
---

## Comandos

| Comando             | O que faz | Quando usar |
| ------------------- | --------- | ----------- |
| `flask run`         |           |             |
| `flask run --debug` |           |             |
| `flask routes`      |           |             |
| `flask shell`       |           |             |

## Rotas

| Sintaxe             | O que faz | Quando usar |
| ------------------- | --------- | ----------- |
| `@app.route`        |           |             |
| `@app.get`          |           |             |
| `@app.post`         |           |             |
| `url_for`           |           |             |
| `redirect`          |           |             |
| `abort`             |           |             |
| `jsonify`           |           |             |
| `@app.errorhandler` |           |             |

## Requisição e contexto

| Objeto               | O que faz | Quando usar |
| -------------------- | --------- | ----------- |
| `request.args`       |           |             |
| `request.form`       |           |             |
| `request.get_json()` |           |             |
| `session`            |           |             |
| `g`                  |           |             |
| `current_app`        |           |             |

## Organização

| Recurso                    | O que faz | Quando usar |
| -------------------------- | --------- | ----------- |
| `Blueprint`                |           |             |
| `create_app()`             |           |             |
| `app.config`               |           |             |
| `@app.before_request`      |           |             |
| `@app.teardown_appcontext` |           |             |

## Templates (Jinja)

| Sintaxe           | O que faz | Quando usar |
| ----------------- | --------- | ----------- |
| `render_template` |           |             |
| `{{ }}`           |           |             |
| `{% %}`           |           |             |
| `{% extends %}`   |           |             |
| `{% block %}`     |           |             |

## Testes

| Recurso                 | O que faz | Quando usar |
| ----------------------- | --------- | ----------- |
| `app.test_client()`     |           |             |
| `app.test_cli_runner()` |           |             |

## Conceitos

| Conceito               | O que é | Quando usar |
| ---------------------- | ------- | ----------- |
| WSGI                   |         |             |
| Application factory    |         |             |
| Contexto de aplicação  |         |             |
| Contexto de requisição |         |             |
