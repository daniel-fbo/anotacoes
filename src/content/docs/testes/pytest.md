---
title: Pytest
---

## Comandos

| Comando                     | O que faz | Quando usar |
| --------------------------- | --------- | ----------- |
| `pytest`                    |           |             |
| `pytest <arquivo>::<teste>` |           |             |
| `pytest -k <expressao>`     |           |             |
| `pytest -m <marca>`         |           |             |
| `pytest -x`                 |           |             |
| `pytest --lf`               |           |             |
| `pytest -v`                 |           |             |
| `pytest -s`                 |           |             |
| `pytest --durations=<n>`    |           |             |
| `pytest --cov=<pacote>`     |           |             |

## Fixtures

| Recurso           | O que faz | Quando usar |
| ----------------- | --------- | ----------- |
| `@pytest.fixture` |           |             |
| `yield`           |           |             |
| `autouse=True`    |           |             |
| `conftest.py`     |           |             |
| `tmp_path`        |           |             |
| `monkeypatch`     |           |             |
| `capsys`          |           |             |

## Escopos de fixture

| Escopo     | Quando usar | Prós | Contras |
| ---------- | ----------- | ---- | ------- |
| `function` |             |      |         |
| `class`    |             |      |         |
| `module`   |             |      |         |
| `package`  |             |      |         |
| `session`  |             |      |         |

## Marcas

| Marca                      | O que faz | Quando usar |
| -------------------------- | --------- | ----------- |
| `@pytest.mark.parametrize` |           |             |
| `@pytest.mark.skip`        |           |             |
| `@pytest.mark.skipif`      |           |             |
| `@pytest.mark.xfail`       |           |             |
| `@pytest.mark.usefixtures` |           |             |

## Verificações

| Sintaxe         | O que faz | Quando usar |
| --------------- | --------- | ----------- |
| `assert`        |           |             |
| `pytest.raises` |           |             |
| `pytest.approx` |           |             |
| `pytest.warns`  |           |             |

## Conceitos

| Conceito            | O que é | Quando usar |
| ------------------- | ------- | ----------- |
| Teste unitário      |         |             |
| Teste de integração |         |             |
| Mock                |         |             |
| Stub                |         |             |
| Cobertura           |         |             |
