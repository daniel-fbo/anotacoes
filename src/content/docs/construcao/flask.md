---
title: Flask
---

Flask é um framework Python mínimo: cuida das rotas, das requisições e dos templates HTML, e deixa o resto para você escolher. Uma aplicação inteira cabe em um arquivo.

Serve bem para sites pequenos, páginas geradas no servidor e protótipos. Como não impõe organização, o projeto que cresce precisa que você crie uma: é o papel dos blueprints e da função `create_app`.

## Comandos

| Comando | O que faz | Quando usar |
| --- | --- | --- |
| `flask run` | Sobe o servidor de desenvolvimento. | Só local; em produção, Gunicorn ou outro servidor WSGI. |
| `flask run --debug` | Recarrega ao salvar e mostra o erro no navegador. | Desenvolvimento. Nunca em produção: permite executar código. |
| `flask routes` | Lista as rotas. | Descobrir por que uma URL dá 404. |
| `flask shell` | Abre o Python com a aplicação carregada. | Testar consultas e funções à mão. |

## Rotas

| Sintaxe | O que faz | Quando usar |
| --- | --- | --- |
| `@app.route` | Liga uma URL a uma função; só GET, por padrão. | Vários métodos: `methods=["GET", "POST"]`. |
| `@app.get` | Atalho para rota GET. | Ler dados. |
| `@app.post` | Atalho para rota POST. | Receber formulário ou criar algo. |
| `url_for` | Monta a URL pelo nome da função. | Links e redirecionamentos que não quebram se a rota mudar. |
| `redirect` | Manda o navegador para outra URL. | Depois de um POST, para não reenviar ao recarregar. |
| `abort` | Interrompe com um erro HTTP. | `abort(404)`. |
| `jsonify` | Cria uma resposta JSON. | Devolver algo além de `dict` e `list`, que já viram JSON sozinhos. |
| `@app.errorhandler` | Define a resposta para um erro. | Página 404 própria ou erro em JSON. |

## Requisição e contexto

| Objeto | O que faz | Quando usar |
| --- | --- | --- |
| `request.args` | Parâmetros da URL. | `request.args.get("pagina", 1, type=int)`. |
| `request.form` | Campos do formulário. | POST de página HTML. |
| `request.get_json()` | Corpo em JSON. | API; valide, porque nada é conferido. |
| `session` | Dados do usuário em cookie assinado. | Login. O usuário consegue ler: não ponha segredos. |
| `g` | Guarda dados durante uma requisição. | Conexão com o banco, usuário atual. |
| `current_app` | A aplicação em execução. | Ler a configuração dentro de um blueprint. |

## Organização

| Recurso | O que faz | Quando usar |
| --- | --- | --- |
| `Blueprint` | Agrupa rotas em um módulo. | Mais de um assunto; registre com `app.register_blueprint`. |
| `create_app()` | Função que monta e devolve a aplicação. | Ter configurações diferentes para teste e produção. |
| `app.config` | Configuração da aplicação. | `app.config.from_prefixed_env()` lê variáveis `FLASK_*`. |
| `@app.before_request` | Roda antes de cada requisição. | Carregar o usuário; se devolver algo, a rota não roda. |
| `@app.teardown_appcontext` | Roda ao fim da requisição, mesmo com erro. | Fechar a conexão com o banco. |

## Templates (Jinja)

| Sintaxe | O que faz | Quando usar |
| --- | --- | --- |
| `render_template` | Gera HTML a partir de um arquivo em `templates/`. | Devolver uma página. |
| `{{ }}` | Mostra um valor, com escape de HTML. | Exibir dados. `\|safe` tira o escape: só com conteúdo confiável. |
| `{% %}` | Comandos, como `for` e `if`. | Listas e condições. |
| `{% extends %}` | Herda de um template base. | Cabeçalho e rodapé iguais em todas as páginas. |
| `{% block %}` | Trecho que a página filha preenche. | Título e conteúdo no template base. |

## Testes

| Recurso | O que faz | Quando usar |
| --- | --- | --- |
| `app.test_client()` | Faz requisições sem subir servidor. | Testar rotas. |
| `app.test_cli_runner()` | Executa comandos `flask` nos testes. | Você criou comandos próprios. |

## Conceitos

| Conceito | O que é | Quando usar |
| --- | --- | --- |
| WSGI | Interface síncrona entre servidor e aplicação Python. | Gunicorn é o servidor; Flask, a aplicação. |
| Application factory | Criar a aplicação dentro de uma função. | Testes isolados e sem importação circular. |
| Contexto de aplicação | O que torna `current_app` e `g` acessíveis. | Fora de uma requisição, abra com `with app.app_context():`. |
| Contexto de requisição | O que torna `request` e `session` acessíveis. | "Working outside of request context": você os usou fora de uma rota. |
