---
title: Pytest
---

Pytest é a ferramenta de testes mais usada em Python. Um teste é uma função que começa com `test_` e usa `assert`; quando falha, ele mostra os valores dos dois lados da comparação.

O que o diferencia são as fixtures: funções que preparam o que o teste precisa, como um banco ou um usuário, e limpam no fim. O teste só pede pelo nome, e o preparo não se repete em cada arquivo.

## Comandos

| Comando | O que faz | Quando usar |
| --- | --- | --- |
| `pytest` | Roda todos os testes que encontrar (`test_*.py`). | Antes de cada commit. |
| `pytest <arquivo>::<teste>` | Roda um teste específico. | Focar no que está falhando. |
| `pytest -k <expressao>` | Roda os testes cujo nome casa com a expressão. | `-k "login and not senha"`. |
| `pytest -m <marca>` | Roda só os testes com a marca. | Pular os lentos: `-m "not lento"`. |
| `pytest -x` | Para na primeira falha. | Muita coisa quebrou de uma vez. |
| `pytest --lf` | Roda só os que falharam na última vez. | Ciclo de corrigir e testar de novo. |
| `pytest -v` | Mostra um teste por linha; `-vv` detalha as diferenças. | Ver qual caso do `parametrize` falhou. |
| `pytest -s` | Não captura a saída. | Ver seus `print` ou usar `breakpoint()`. |
| `pytest --durations=<n>` | Lista os `n` testes mais lentos. | A suíte ficou lenta. |
| `pytest --cov=<pacote>` | Mede a cobertura; exige o `pytest-cov`. | Achar código sem teste: `--cov-report=term-missing`. |

## Fixtures

| Recurso | O que faz | Quando usar |
| --- | --- | --- |
| `@pytest.fixture` | Função que prepara algo e o entrega pelo nome do parâmetro. | Vários testes precisam do mesmo objeto. |
| `yield` | Divide a fixture em preparo e limpeza. | Fechar conexão ou apagar dados, mesmo se o teste falhar. |
| `autouse=True` | Aplica a fixture sem pedir. | Regra para todos, como limpar o banco. Use pouco: fica escondido. |
| `conftest.py` | Compartilha fixtures com a pasta, sem importar. | Fixture usada em mais de um arquivo. |
| `tmp_path` | Entrega uma pasta temporária (`Path`). | Testar leitura e escrita de arquivos. |
| `monkeypatch` | Troca atributo, variável de ambiente ou item, e desfaz no fim. | Simular `os.environ` ou a hora atual. |
| `capsys` | Captura o que foi impresso. | Testar um programa de terminal. |

## Escopos de fixture

| Escopo | Quando usar | Prós | Contras |
| --- | --- | --- | --- |
| `function` | Padrão, para quase tudo. | Testes isolados. | Refaz o preparo a cada teste. |
| `class` | Testes agrupados em uma classe. | Um preparo por classe. | O estado passa de um teste a outro. |
| `module` | Preparo caro usado em um arquivo. | Um preparo por arquivo. | O estado passa de um teste a outro. |
| `package` | Preparo caro usado em uma pasta. | Um preparo por pacote. | Pouco conhecido; difícil de rastrear. |
| `session` | Subir um banco ou container. | Um preparo para a suíte toda. | Exige limpar os dados entre os testes. |

## Marcas

| Marca | O que faz | Quando usar |
| --- | --- | --- |
| `@pytest.mark.parametrize` | Roda o mesmo teste com várias entradas. | Mesma lógica, muitos casos: limites, erros, vazios. |
| `@pytest.mark.skip` | Pula sempre. | Desativar por um tempo, com `reason`. |
| `@pytest.mark.skipif` | Pula se a condição for verdadeira. | Depende de sistema ou versão do Python. |
| `@pytest.mark.xfail` | Espera que falhe. | Erro conhecido; com `strict=True`, avisa quando for corrigido. |
| `@pytest.mark.usefixtures` | Usa a fixture sem receber o valor. | Só importa o efeito, como um banco limpo. |

## Verificações

| Sintaxe | O que faz | Quando usar |
| --- | --- | --- |
| `assert` | Verifica a condição e, se falhar, mostra os dois lados. | Quase sempre. |
| `pytest.raises` | Verifica se o bloco lança a exceção. | Testar erros; confira a mensagem com `match=`. |
| `pytest.approx` | Compara com tolerância. | Números de ponto flutuante: `0.1 + 0.2 == approx(0.3)`. |
| `pytest.warns` | Verifica se o bloco emite um aviso. | Testar uma depreciação. |

Tipos de teste, mocks e cobertura: [Testes](/anotacoes/qualidade/testes/).
