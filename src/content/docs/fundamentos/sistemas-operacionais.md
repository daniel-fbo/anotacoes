---
title: Sistemas operacionais
description: Terminal Linux, processos e threads, concorrência, memória, permissões, variáveis de ambiente.
---

O sistema operacional existe para que vários programas dividam a mesma máquina sem se atrapalhar. É ele que decide quem usa o processador, quanta memória cada um recebe, quem pode abrir qual arquivo e o que acontece quando dois programas querem a mesma coisa.

Você esbarra nele sempre que algo funciona na sua máquina e falha no servidor: porta ocupada, permissão negada, memória no fim, variável que não chegou. Saber o básico transforma esses erros em minutos de trabalho, e containers são feitos exatamente dessas peças.

## Terminal Linux

Quase todo servidor é um Linux sem tela. O terminal junta programas pequenos: a saída de um vira a entrada do outro.

| Comando | O que faz | Quando usar |
| --- | --- | --- |
| `ls -lah` | Lista tudo, com tamanho, dono e permissões. | Primeira olhada em uma pasta. |
| `cd -` | Volta para a pasta anterior. | Alternar entre duas pastas. |
| `less <arquivo>` | Abre para leitura; `/` busca e `q` sai. | Arquivo grande demais para o `cat`. |
| `tail -f <arquivo>` | Mostra o fim e acompanha o que chega. | Ver um log ao vivo. |
| `grep -rn <texto> <pasta>` | Procura o texto nos arquivos, com o número da linha. | Achar onde algo é usado. |
| `find <pasta> -name '<padrao>'` | Procura arquivos pelo nome. | `find . -name '*.log'`. |
| `df -h` | Mostra o espaço livre em cada disco. | "No space left on device". |
| `du -sh *` | Mostra o tamanho de cada item da pasta. | Descobrir o que encheu o disco. |
| `curl -i <url>` | Faz uma requisição e mostra os cabeçalhos. | Testar uma API sem navegador. |
| `ssh <usuario>@<host>` | Abre um terminal em outra máquina. | Entrar no servidor. |
| `rm -r <pasta>` | **Apaga sem lixeira.** | Rode um `ls` no mesmo caminho antes. |
| `man <comando>` | Abre o manual. | Lembrar uma opção; `<comando> --help` é mais curto. |

### Juntar comandos

| Símbolo | O que faz | Exemplo |
| --- | --- | --- |
| `a \| b` | Passa a saída de `a` para `b`. | `ps aux \| grep java` |
| `a > arq` | Grava a saída no arquivo, **apagando o que havia**. | `sort nomes.txt > ordenado.txt` |
| `a >> arq` | Acrescenta ao fim do arquivo. | `date >> registro.txt` |
| `a 2>&1` | Junta os erros à saída normal. | `make 2>&1 \| less` |
| `a && b` | Roda `b` só se `a` der certo. | `npm test && git push` |
| `a \|\| b` | Roda `b` só se `a` falhar. | `make \|\| echo falhou` |

## Processos e threads

Processo é um programa em execução, com memória só dele. Thread é uma linha de execução dentro do processo.

<figura nome="processos" />

| Opção | Quando usar | Prós | Contras |
| --- | --- | --- | --- |
| Vários processos | Cálculo pesado, ou partes que não podem derrubar as outras. | Um cai, os outros seguem. | Mais memória; conversar entre eles dá trabalho. |
| Várias threads | Muitas tarefas que usam os mesmos dados. | Leves e com memória em comum. | Memória em comum gera condição de corrida. |
| Assíncrono | Muita espera por rede e disco, pouco cálculo. | Milhares de esperas em uma thread só. | Uma chamada bloqueante trava todas. |

| Comando | O que faz | Quando usar |
| --- | --- | --- |
| `ps aux` | Lista os processos, com CPU e memória. | Achar o `pid`: `ps aux \| grep java`. |
| `top` | Mostra o consumo ao vivo; o `htop` é mais legível. | A máquina ficou lenta. |
| `ss -ltnp` | Lista as portas em uso e o programa de cada uma. | "Address already in use". |
| `kill <pid>` | Pede para encerrar; o programa pode fechar arquivos antes. | Sempre a primeira tentativa. |
| `kill -9 <pid>` | **Mata na hora**, sem limpeza. | O pedido normal foi ignorado. |
| `systemctl status <servico>` | Mostra se o serviço está no ar e as últimas linhas do log. | Banco ou servidor que não responde. |
| `journalctl -u <servico> -f` | Acompanha o log do serviço. | Descobrir por que ele não sobe. |

## Concorrência

Duas threads mexendo no mesmo dado podem se atropelar. O erro é raro, depende da ordem e costuma sumir quando você tenta depurar.

<figura nome="corrida" />

| Problema | O que é | O que fazer |
| --- | --- | --- |
| Condição de corrida | O resultado depende de quem chega primeiro. | Trava, operação atômica ou `UPDATE saldo = saldo + 5` no banco. |
| Deadlock | A espera B, que espera A. Ninguém anda. | Pegue as travas sempre na mesma ordem. |
| Trava longa demais | Todos esperam um que está fazendo algo lento. | Não chame a rede com a trava na mão. |
| Dado compartilhado sem necessidade | Várias threads alteram um objeto que podia ser de uma só. | Copie, use dados imutáveis ou passe por uma fila. |

Na prática: [Java](/anotacoes/linguagens/java/#concorrência), [Kotlin](/anotacoes/linguagens/kotlin/#corrotinas), [Python](/anotacoes/linguagens/python/#escolhas) e [níveis de isolamento](/anotacoes/construcao/postgresql/#níveis-de-isolamento) no banco.

## Memória

| Conceito | O que é | Exemplo |
| --- | --- | --- |
| Pilha (*stack*) | Variáveis locais e chamadas de função. Some quando a função termina. | Recursão sem fim: `StackOverflowError`. |
| Heap | Objetos que vivem além da função. Alguém precisa liberar. | `malloc` em C; em Java, o coletor de lixo libera. |
| Vazamento | Memória que ninguém mais usa e ninguém libera. | Lista global que só cresce, mesmo com coletor. |
| Memória virtual | Cada processo vê endereços só seus; o sistema liga aos reais. | Ler endereço alheio: `Segmentation fault`. |
| Swap | Disco usado como memória quando ela acaba. | Tudo fica lento de repente; veja com `free -h`. |
| OOM killer | O Linux mata um processo quando a memória acaba. | Container que cai com código 137. |

## Permissões

Cada arquivo tem um dono, um grupo e três direitos: ler (`r`, vale 4), escrever (`w`, 2) e executar (`x`, 1). O número do `chmod` é a soma, na ordem dono, grupo e outros.

```text
-rwxr-x---   →   750
 rwx  r-x  ---
  7    5    0       dono faz tudo, grupo lê e executa, outros nada
```

| Comando | O que faz | Quando usar |
| --- | --- | --- |
| `chmod +x <arquivo>` | Permite executar. | Script que dá "Permission denied". |
| `chmod 600 <arquivo>` | Só o dono lê e escreve. | Chave SSH e `.env`; o `ssh` recusa chave aberta. |
| `chown <usuario>:<grupo> <arquivo>` | Troca o dono. | Arquivo criado pelo root em um volume do Docker. |
| `sudo <comando>` | Roda como administrador. | Instalar pacotes. Se virou hábito, a permissão está errada. |

Em pasta, `x` é o direito de entrar. `chmod 777` libera tudo para todos: esconde o problema em vez de resolver.

## Variáveis de ambiente

Configuração que o processo recebe de quem o iniciou. Permite que o mesmo código rode na sua máquina e em produção, com banco e senha diferentes.

| Sintaxe | O que faz | Quando usar |
| --- | --- | --- |
| `NOME=valor comando` | Define só para aquele comando. | `PORT=3000 npm start`. |
| `export NOME=valor` | Define para tudo o que for aberto neste terminal. | Testar uma configuração; some ao fechar. |
| `printenv NOME` | Mostra o valor. | Conferir se chegou. |
| `$PATH` | Pastas onde o terminal procura programas. | "command not found" para algo instalado. |
| `.env` | Arquivo com variáveis, lido pela aplicação ou pelo Compose. | Desenvolvimento. Vai no `.gitignore`; versione um `.env.example`. |

Mudou a variável? Reinicie o processo: ele só lê ao começar.
