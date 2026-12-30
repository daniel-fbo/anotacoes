---
title: Python
---

## Ambiente

| Comando | O que faz | Quando usar |
| --- | --- | --- |
| `python -m venv .venv` | Cria um ambiente isolado. | Um por projeto; não versione a pasta. |
| `source .venv/bin/activate` | Ativa o ambiente no terminal. | Antes de instalar ou rodar; `deactivate` sai. |
| `pip install -r requirements.txt` | Instala a lista de dependências. | Acabou de clonar o projeto. |
| `pip install -e .` | Instala o próprio projeto em modo editável. | Importar o pacote nos testes sem reinstalar. |
| `pip freeze` | Lista tudo que está instalado, com versões. | Fixar versões para reproduzir o ambiente. |
| `python -m <modulo>` | Executa um módulo com o Python atual. | `python -m pip`, `python -m pytest`: garante o ambiente certo. |

## Estruturas

| Tipo | Quando usar | Prós | Contras |
| --- | --- | --- | --- |
| `list` | Sequência que muda. | Acesso O(1); `append` O(1). | `x in lista` e `pop(0)` são O(n). |
| `tuple` | Grupo fixo de valores. | Imutável; serve de chave. | Posição sem nome; veja `dataclass`. |
| `dict` | Chave e valor. | O(1) em média; mantém a ordem de inserção. | Mais memória. |
| `set` | Únicos e teste de existência. | O(1) em média; união e interseção. | Sem ordem; só itens com hash. |
| `deque` | Fila ou janela deslizante. | O(1) nas duas pontas; `maxlen`. | Acesso ao meio é O(n). |
| `defaultdict` | Agrupar sem testar se a chave existe. | `d[k].append(x)` direto. | Só de ler `d[k]`, a chave é criada. |
| `Counter` | Contar ocorrências. | `most_common(n)`; ausente vale 0. | Só para contagem. |
| `heapq` | Sempre o menor. | O(log n), sobre uma lista comum. | Maior primeiro: negue o valor ou use as funções `_max` do 3.14. |

## Sintaxe

| Sintaxe | O que faz | Quando usar |
| --- | --- | --- |
| List comprehension | Cria a lista em uma linha: `[f(x) for x in xs if x > 0]`. | Transformar e filtrar; com dois laços, prefira o `for`. |
| Generator expression | Igual, mas gera um item por vez. | Dentro de `sum`, `any`, `max`: não monta a lista. |
| f-string | Põe valores no texto: `f"{preco:.2f}"`. | Todo texto com variáveis; `f"{x=}"` ajuda a depurar. |
| `with` | Abre e garante o fechamento. | Arquivo, trava, conexão. |
| `match` | Compara com a forma dos dados. | Mensagens com formatos diferentes (3.10 ou mais novo). |
| `yield` | Transforma a função em generator. | Percorrer arquivo grande sem carregar tudo. |
| `lambda` | Função de uma expressão. | `key=lambda p: p.idade`. |
| `*args` e `**kwargs` | Recebem argumentos extras, posicionais e nomeados. | Repassar argumentos, como em um decorator. |
| `:=` | Atribui dentro de uma expressão. | `while bloco := f.read(4096):`. |

## Funções úteis

| Função | O que faz | Quando usar |
| --- | --- | --- |
| `enumerate` | Dá o índice e o item. | No lugar de `range(len(xs))`. |
| `zip` | Percorre listas em paralelo e para na menor. | `strict=True` acusa tamanhos diferentes. |
| `sorted` | Devolve uma lista nova, ordenada. | `key=` escolhe o critério; `lista.sort()` ordena no lugar. |
| `any` e `all` | Se algum, ou se todos, são verdadeiros. | Param assim que sabem a resposta. |
| `map` | Aplica uma função a cada item, sob demanda. | `map(int, input().split())`; no resto, comprehension. |
| `isinstance` | Testa o tipo, incluindo herança. | No lugar de `type(x) == T`. |

## Biblioteca padrão

| Módulo | O que faz | Quando usar |
| --- | --- | --- |
| `pathlib` | Caminhos como objetos: `Path("a") / "b.txt"`. | No lugar de `os.path`. |
| `dataclasses` | Classes de dados com pouco código. | Dados internos; se vêm de fora, Pydantic. |
| `itertools` | Combinações, permutações e agrupamentos. | `product`, `combinations`, `pairwise`. |
| `functools` | Ferramentas para funções. | `@cache` para memoizar recursão. |
| `logging` | Mensagens com nível e destino. | No lugar de `print` em aplicação. |
| `argparse` | Lê argumentos do terminal e gera o `--help`. | Programa de linha de comando. |
| `asyncio` | Executa código assíncrono. | Muitas esperas de rede. |

## Classes

| Recurso | O que faz | Quando usar |
| --- | --- | --- |
| `@dataclass` | Gera `__init__`, `__repr__` e `__eq__`. | `frozen=True` torna imutável e dá hash. |
| `@property` | Método acessado como atributo. | Valor calculado ou validação ao atribuir. |
| `@classmethod` | Recebe a classe, não o objeto. | Construtor alternativo: `Pedido.de_json(...)`. |
| `@staticmethod` | Função sem acesso ao objeto nem à classe. | Raro: uma função no módulo costuma bastar. |
| `__init__` | Inicializa o objeto. | Não faça nele trabalho pesado nem acesso à rede. |
| `__repr__` | Texto para quem desenvolve. | Aparece no log e no depurador. |

## Escolhas

| Opção | Quando usar | Prós | Contras |
| --- | --- | --- | --- |
| Threads | Esperar rede ou disco com bibliotecas síncronas. | Simples com `ThreadPoolExecutor`. | O GIL impede ganho em cálculo; risco de disputa por dados. |
| Processos | Cálculo pesado. | Usa todos os núcleos. | Mais memória; os dados são copiados entre eles. |
| `asyncio` | Milhares de conexões. | Muito leve por tarefa. | Tudo precisa ser assíncrono; uma chamada bloqueante para tudo. |

## Conceitos

| Conceito | O que é | Quando usar |
| --- | --- | --- |
| GIL | Trava que deixa uma thread por vez executar Python. | Explica por que threads não aceleram cálculo; há uma versão sem ele. |
| Decorator | Função que envolve outra: `@nome`. | Cache, rotas, log. Use `functools.wraps`. |
| Generator | Função que entrega valores aos poucos. | Só pode ser percorrido uma vez. |
| Type hint | Anotação de tipo. Não é conferida ao executar. | Ajuda a IDE; confira com `mypy` ou `pyright`. |
| Mutável e imutável | Listas mudam; textos, números e tuplas, não. | Nunca `def f(x=[])`: a lista é a mesma em todas as chamadas. |
