---
title: Logs e monitoramento
description: Níveis de log, métricas, alertas, health check, o que fazer quando cai.
---

Monitorar é saber como o sistema está sem precisar entrar nele. Log conta **o que aconteceu**, métrica mostra **quanto e com que frequência**, e alerta avisa **que alguém precisa agir**.

Em produção não dá para parar o programa e olhar: o que não foi registrado se perdeu. Sem isso, quem avisa da queda é o cliente, e a investigação vira adivinhação. O básico leva uma tarde e deve entrar junto com a primeira publicação.

## Níveis de log

| Nível | O que é | Exemplo |
| --- | --- | --- |
| `ERROR` | Falhou, e alguém precisa olhar. | Pagamento cobrado, mas o pedido não foi gravado. |
| `WARN` | Estranho, mas o sistema seguiu. | Segunda tentativa de enviar o e-mail. |
| `INFO` | Fato importante do negócio. | Pedido 42 criado. |
| `DEBUG` | Detalhe para investigar. Desligado em produção. | Resposta completa do serviço de frete. |

Senha errada não é `ERROR`: é uso normal. Se o nível de erro vive cheio, ninguém olha.

| Evite | Prefira | Por quê |
| --- | --- | --- |
| "Erro ao processar" | "Falha ao cobrar", com `pedido=42` e a exceção | Precisa dizer o quê, com qual dado e por quê. |
| Texto montado à mão | JSON com campos | Dá para filtrar por `pedido` sem adivinhar o formato. |
| Linhas soltas | Um `requestId` em todas | Junta tudo da mesma requisição, até entre serviços. |
| Senha, token, CPF, cartão | O id do cliente | Log é copiado, guardado e lido por muita gente. |
| Arquivo no container | Saída padrão | O container some e leva o arquivo. |

```json
{"hora":"2026-12-30T14:02:11Z","nivel":"ERROR","msg":"falha ao cobrar",
 "pedido":42,"requestId":"a1b2c3","erro":"cartão vencido"}
```

## Métricas

Comece por quatro números. Eles pegam a maioria dos problemas:

| Métrica | O que é | Exemplo |
| --- | --- | --- |
| Tráfego | Requisições por segundo. | Caiu a zero de repente? O problema pode estar antes de você. |
| Erros | Porcentagem de respostas 5xx. | De 0,1% para 3% logo após um deploy. |
| Latência | Tempo de resposta, em percentil. | p95 de 400 ms: 95 em cada 100 levam até isso. |
| Saturação | Quanto falta para encher. | Disco a 85%; todas as conexões do banco em uso. |

Média engana: com 99 respostas de 50 ms e uma de 10 s, ela dá 150 ms e ninguém vê o cliente que esperou. Use p95 e p99.

O conjunto comum é Prometheus, que coleta, e Grafana, que desenha. No Spring, o Actuator já expõe os números. Ponha também um do negócio, como pedidos por minuto: ele acusa o erro que não gera erro.

## Alertas

Um alerta acorda alguém. Se não há nada a fazer naquela hora, é gráfico ou relatório, não alerta.

| Evite | Prefira | Por quê |
| --- | --- | --- |
| CPU acima de 80% | Erros acima de 2% por 5 minutos | Avise pelo que o usuário sente, não pela causa provável. |
| Disparar em um pico de segundos | Exigir alguns minutos seguidos | Alarme falso ensina a ignorar. |
| "Algo errado na API" | O que é, desde quando, link do gráfico e o que fazer | Quem atende pode estar com sono. |
| Avisar com o disco cheio | Avisar quando faltarem alguns dias | Dá tempo de resolver em horário normal. |

## Health check

Uma rota que diz se a aplicação está bem. Quem distribui o tráfego usa para tirar do ar o servidor doente.

| Tipo | O que é | Quando usar |
| --- | --- | --- |
| *Liveness* | "Estou vivo?" Falhou: **reinicia**. | Só o próprio processo. Nunca teste o banco: se ele cair, todos reiniciam sem parar. |
| *Readiness* | "Posso atender?" Falhou: para de receber tráfego. | Aqui, sim, confira o banco e se a subida terminou. |

No Spring: `/actuator/health/liveness` e `/actuator/health/readiness`; no Boot 3, ligue com `management.endpoint.health.probes.enabled`. No Compose, `healthcheck` com `depends_on`: veja o [exemplo](/anotacoes/entrega/docker/#exemplo).

## Caiu em produção

1. **Avise** que está sendo visto. Silêncio é pior que a queda.
2. **O que mudou?** Deploy, configuração, tráfego. Foi deploy, [volte](/anotacoes/entrega/ci-cd/#rollback).
3. **Faça parar de doer** antes de entender: volte, reinicie, desligue a função.
4. **Investigue** com logs e métricas a partir da hora em que começou.
5. **Escreva o que houve**, sem procurar culpado: a causa, por que ninguém percebeu antes e o que vai impedir a próxima.
