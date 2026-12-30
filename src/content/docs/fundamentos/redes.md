---
title: Redes
description: HTTP, métodos e status, TCP e UDP, IP e portas, DNS, TLS, WebSocket, erros de conexão.
---

Quase todo software de hoje são programas conversando: o navegador com a API, a API com o banco, um serviço com outro. As regras de rede existem para a mensagem chegar ao lugar certo, inteira e em segredo, em etapas: achar a máquina, abrir a conexão, proteger e só então conversar.

Mensagens atrasam e às vezes se perdem no caminho, e o seu código precisa contar com isso. Conhecer as etapas também diz onde procurar quando "não conecta":

<figura nome="url" />

## HTTP

Pergunta e resposta em texto. O servidor não lembra da pergunta anterior: cada requisição leva tudo de que precisa, e é por isso que existem cookies e tokens.

```http
POST /pedidos HTTP/1.1
Host: loja.com
Authorization: Bearer eyJhbGciOi...
Content-Type: application/json

{"produto": 7, "quantidade": 2}
```

```http
HTTP/1.1 201 Created
Location: /pedidos/42
Content-Type: application/json

{"id": 42, "status": "aberto"}
```

| Cabeçalho | O que é | Exemplo |
| --- | --- | --- |
| `Content-Type` | Formato do corpo que está indo. | Sem ele, a API responde 415 ou não acha os campos. |
| `Accept` | Formato que o cliente quer receber. | `application/json` |
| `Authorization` | Credencial de quem pede. | `Bearer <token>` |
| `Set-Cookie` | O servidor pede para o navegador guardar um valor. | O navegador devolve em `Cookie`, sozinho. |
| `Cache-Control` | Por quanto tempo a resposta pode ser reaproveitada. | `max-age=3600`; `no-store` para dado pessoal. |
| `Location` | Endereço novo. | Acompanha 201 e os 3xx. |

## Métodos e status

"Idempotente" quer dizer que repetir dá no mesmo. Importa quando a conexão cai e o cliente não sabe se a primeira tentativa valeu.

| Método | O que faz | Quando usar |
| --- | --- | --- |
| `GET` | Lê, sem mudar nada. Idempotente. | Buscar e listar. Nunca para apagar: robôs e o navegador seguem links. |
| `POST` | Cria ou dispara uma ação. Não é idempotente. | Repetir pode criar dois pedidos. |
| `PUT` | Troca o recurso inteiro. Idempotente. | Salvar um formulário completo. |
| `PATCH` | Muda só alguns campos. | Alterar o status de um pedido. |
| `DELETE` | Apaga. Idempotente. | A segunda vez pode dar 404, mas o efeito é o mesmo. |

| Faixa | O que é | Exemplo |
| --- | --- | --- |
| 2xx | Deu certo. | 200 com corpo, 201 criado, 204 sem corpo |
| 3xx | Está em outro lugar, ou não mudou. | 301 mudou de vez, 304 use o seu cache |
| 4xx | Erro de quem pediu. Repetir igual não adianta. | 401 sem login, 403 sem permissão, 404 não existe |
| 5xx | Erro do servidor. Tentar de novo pode funcionar. | 500 exceção, 503 fora do ar |

Qual devolver em cada caso: [Design de APIs](/anotacoes/projeto/apis/#status).

## TCP e UDP

| Opção | Quando usar | Prós | Contras |
| --- | --- | --- | --- |
| TCP | Quase tudo: HTTP, banco, SSH. | Entrega tudo, em ordem, e reenvia o que se perdeu. | Precisa abrir a conexão antes; uma perda atrasa o resto. |
| UDP | Chamada de vídeo, jogos, DNS. | Sem espera: manda e pronto. | Pode perder, repetir ou trocar a ordem. |
| QUIC (HTTP/3) | O navegador escolhe sozinho. | Garantias do TCP sobre UDP, já com TLS e conexão mais rápida. | Algumas redes bloqueiam UDP. |

## IP e portas

O IP acha a máquina; a porta acha o programa dentro dela. `192.168.0.10:5432` é "o PostgreSQL daquela máquina".

| Endereço | O que é | Quando usar |
| --- | --- | --- |
| `127.0.0.1` | A própria máquina (`localhost`). | Desenvolver. Dentro de um container, é o próprio container. |
| `0.0.0.0` | Todas as interfaces da máquina. | O servidor precisa aceitar conexões de fora, como em um container. |
| `10.*`, `172.16.*` a `172.31.*`, `192.168.*` | Rede interna. | Não é alcançável pela internet. |
| Portas abaixo de 1024 | Reservadas; por padrão, pedem administrador. | 22 SSH, 80 HTTP, 443 HTTPS |
| Portas comuns | Convenção de cada programa. | 5432 PostgreSQL, 6379 Redis, 8080 Spring, 8000 FastAPI, 5000 Flask |

## DNS

A agenda da internet: troca o nome pelo IP. A resposta fica em cache pelo tempo do TTL, e por isso uma mudança demora a valer para todos.

| Registro | O que é | Quando usar |
| --- | --- | --- |
| `A` | Nome para IPv4. | Apontar o domínio para o servidor. |
| `AAAA` | Nome para IPv6. | O mesmo, em IPv6. |
| `CNAME` | Apelido para outro nome. | `www` ou `docs` em um serviço de hospedagem. |
| `MX` | Servidor que recebe os e-mails. | Usar e-mail com o seu domínio. |
| `TXT` | Texto livre. | Provar que o domínio é seu; regras contra e-mail falso. |

`dig +short loja.com` mostra o que o DNS responde agora. Baixe o TTL um dia **antes** de trocar de servidor.

## TLS

É o S do HTTPS. Cifra a conversa, impede alteração no caminho e prova que o servidor é mesmo o dono do domínio.

| Conceito | O que é | Quando usar |
| --- | --- | --- |
| Certificado | Documento que liga o domínio a uma chave pública. | Todo site. O Let's Encrypt é gratuito e renova sozinho. |
| Autoridade certificadora | Quem assina o certificado; o navegador já confia nela. | Certificado feito em casa dá aviso, porque ninguém o assinou. |
| Terminação TLS | Ponto em que a cifra termina, em geral no proxy (Nginx, Caddy). | A aplicação recebe HTTP comum por trás dele. |
| HSTS | Cabeçalho que obriga o navegador a só usar HTTPS. | Site já estável em HTTPS: é difícil voltar atrás. |

## WebSocket

No HTTP, só o cliente começa a conversa. Quando é o servidor que tem novidade, há três saídas:

| Opção | Quando usar | Prós | Contras |
| --- | --- | --- | --- |
| Perguntar de tempos em tempos | Atualização que pode atrasar alguns segundos. | HTTP comum, nada novo para manter. | Muitas requisições sem novidade. |
| Server-Sent Events | Só o servidor envia: notificações, progresso. | Simples e reconecta sozinho. | Só texto, em um sentido. |
| WebSocket | Os dois lados enviam a toda hora: chat, jogo. | Conexão aberta, com pouca demora. | Reconexão, login e vários servidores ficam por sua conta. |

## Quando não conecta

A mensagem diz em que etapa parou.

| Mensagem | O que é | O que fazer |
| --- | --- | --- |
| Could not resolve host | O DNS não achou o nome. | Confira o nome; no Compose, o do serviço. |
| Connection refused | A máquina respondeu, mas ninguém escuta na porta. | O programa subiu? Porta certa? Escuta em `0.0.0.0`? |
| Connection timed out | Nenhuma resposta. | Firewall, IP errado ou máquina desligada. |
| Certificate has expired | O certificado venceu. | Renove; confira também o relógio da máquina. |
| 502 Bad Gateway | O proxy está no ar, a aplicação atrás dele não. | Veja o log da aplicação. |
| 504 Gateway Timeout | A aplicação demorou mais que o limite do proxy. | Ache a consulta ou a chamada lenta. |
| Blocked by CORS policy | O servidor respondeu; o navegador é que não entregou. | [CORS](/anotacoes/qualidade/seguranca/#cors) |
