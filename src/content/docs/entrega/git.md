---
title: Git
description: Dia a dia, branches, merge e rebase, conflitos, desfazer mudanças, padrão de commits.
---

Git guarda a história do projeto: quem mudou o quê, quando e por quê. Cada commit é uma foto completa a que dá para voltar, e as branches permitem trabalhar em algo novo sem atrapalhar o que já funciona.

Quase todo susto com Git tem volta, porque o que foi commitado raramente se perde. O perigo está em dois lugares: mudança que ainda não virou commit e história já enviada que alguém reescreve. A página marca os dois.

## Integrar branches

<figura nome="ramos" />

| Opção | Quando usar | Prós | Contras |
| --- | --- | --- | --- |
| `git merge` | Trazer uma branch para outra sem se preocupar com o formato da história. | Não reescreve nada; seguro em branch compartilhada. | Cria commit de merge quando as duas avançaram; o gráfico ramifica. |
| `git merge --ff-only` | Atualizar a `main` local com a remota. | Nunca cria merge por acidente: falha se houver divergência. | Só funciona se a sua branch não tiver commits próprios. |
| `git merge --no-ff` | Fechar uma fase ou feature e deixar isso visível. | Marca onde a feature entrou; dá para reverter tudo de uma vez. | Um commit a mais por integração. |
| `git merge --squash` | Branch curta, com commits de rascunho. | Um commit limpo por tarefa. | Perde os commits da branch; o Git não a vê como mesclada (apague com `-D`). |
| `git rebase` | Atualizar sua branch com a `main` antes do PR. | História linear, sem commit de merge. | Reescreve commits: não use em branch que outros já baixaram. |

```sh
git switch feat/fila
git fetch origin
git rebase origin/main        # reaplica seus commits em cima da main
git push --force-with-lease   # a história mudou, então o push normal falha
```

## Fechar pull request

| Opção | Quando usar | Prós | Contras |
| --- | --- | --- | --- |
| Create a merge commit | Fases ou features com commits que contam uma história. | Preserva os commits e o ponto de integração. | Gráfico mais cheio. |
| Squash and merge | PR pequeno, com commits de "ajuste" no meio. | Um commit por PR na `main`; fácil de reverter. | Perde o passo a passo; atrapalha branches criadas a partir dela. |
| Rebase and merge | Commits já limpos e projeto que quer história linear. | Mantém cada commit, sem merge. | Os hashes mudam; some a marca de qual PR trouxe o quê. |

## Dia a dia

| Comando | O que faz | Quando usar |
| --- | --- | --- |
| `git status` | Mostra branch, arquivos alterados e o que está no index. | Antes de todo commit e sempre que estiver perdido. |
| `git add -p` | Escolhe trecho por trecho o que entra no commit. | Quando o arquivo tem duas mudanças que merecem commits separados. |
| `git diff --staged` | Mostra o que vai entrar no próximo commit. | Revisar antes de commitar; sem a flag, mostra o que ficou de fora. |
| `git commit` | Grava o index como um commit. | Ao fechar uma mudança que faz sentido sozinha. |
| `git commit --amend` | Reescreve o último commit com o index atual e nova mensagem. | Corrigir mensagem ou arquivo esquecido, antes do push. |
| `git fetch` | Baixa os commits do remoto sem mexer nos seus arquivos. | Ver o que mudou antes de integrar. |
| `git pull` | `fetch` seguido de integração na branch atual. | Atualizar uma branch sem commits locais. |
| `git pull --rebase` | `fetch` e reaplica seus commits por cima. | O push foi recusado porque o remoto avançou. |
| `git push` | Envia os commits para o remoto. | Compartilhar ou guardar o trabalho. |

## Branches

| Comando | O que faz | Quando usar |
| --- | --- | --- |
| `git switch <branch>` | Troca de branch. | Mudar de tarefa; substitui o `checkout` para isso. |
| `git switch -c <branch>` | Cria a branch e já entra nela. | Começar uma tarefa. |
| `git branch -vv` | Lista branches com upstream e distância do remoto. | Descobrir o que falta enviar ou qual remoto sumiu (`gone`). |
| `git branch -d <branch>` | Apaga a branch local, se já foi mesclada. | Limpeza após o merge; `-D` força e pode perder commits. |
| `git push -u origin <branch>` | Envia e define o upstream. | Primeiro push da branch; depois basta `git push`. |
| `git push origin --delete <branch>` | Apaga a branch no remoto. | O PR foi fechado e a branch continuou lá. |
| `git fetch --prune` | Remove referências a branches que já não existem no remoto. | `git branch -r` mostra branches antigas. |

## Desfazer

| Comando | Quando usar | Prós | Contras |
| --- | --- | --- | --- |
| `git restore <arquivo>` | Jogar fora mudanças ainda não adicionadas. | Direto, afeta só o arquivo. | Sem volta: o que não foi commitado se perde. |
| `git restore --staged <arquivo>` | Tirar do index algo adicionado sem querer. | Mantém suas edições. | Não desfaz a edição em si. |
| `git reset --soft <commit>` | Juntar os últimos commits em um. | Tudo volta para o index, pronto para commitar. | Reescreve a história: só antes do push. |
| `git reset --mixed <commit>` | Refazer a divisão dos commits. É o padrão do `reset`. | Mantém as edições nos arquivos. | Reescreve a história; é preciso adicionar tudo de novo. |
| `git reset --hard <commit>` | Voltar tudo a um estado conhecido. | Deixa a pasta idêntica ao commit. | Apaga mudanças não commitadas, sem volta. |
| `git revert <commit>` | Desfazer algo que já está na `main`. | Não reescreve: cria um commit inverso. | Dois commits no histórico; pode dar conflito. |
| `git reflog` | Recuperar commit perdido após `reset` ou `rebase`. | Mostra por onde o HEAD passou, mesmo sem branch. | Só local, e as entradas expiram (90 dias por padrão). |

## Reescrever a história

| Comando | O que faz | Quando usar |
| --- | --- | --- |
| `git rebase -i <base>` | Abre a lista de commits para juntar, reordenar, editar ou apagar. | Limpar a branch antes do PR. |
| `git rebase --onto <nova-base> <base>` | Move só os commits depois de `<base>` para outra base. | Sua branch nasceu de outra que já foi mesclada com squash. |
| `git commit --fixup <commit>` | Cria um commit marcado como correção de outro. | Corrigir commit antigo; junte depois com `git rebase -i --autosquash`. |
| `git cherry-pick <commit>` | Copia um commit para a branch atual, com novo hash. | Levar uma correção para outra branch sem o resto. |
| `git push --force-with-lease` | Sobrescreve o remoto, mas recusa se alguém enviou algo que você não viu. | Depois de rebase ou amend; prefira sempre ao `--force`. |

## Conflitos

| Comando | O que faz | Quando usar |
| --- | --- | --- |
| `git merge --abort` | Cancela o merge e volta ao estado anterior. | O conflito é maior do que parecia. |
| `git rebase --continue` | Segue para o próximo commit. | Conflito resolvido e arquivos adicionados. |
| `git rebase --skip` | Descarta o commit atual e segue. | A mudança dele já existe na nova base. |
| `git rebase --abort` | Cancela o rebase e volta ao início. | Os conflitos se repetem ou algo deu errado. |
| `git restore --ours <arquivo>` | Fica com o lado da branch atual. No rebase é invertido: é a nova base. | O outro lado não interessa naquele arquivo. |
| `git restore --theirs <arquivo>` | Fica com o lado que está entrando. No rebase, são os seus commits. | Aceitar a versão que chega, como em arquivo gerado. |

## Investigar

| Comando | O que faz | Quando usar |
| --- | --- | --- |
| `git log --oneline --graph --all` | Desenha a história de todas as branches. | Entender como as branches se relacionam. |
| `git show <commit>` | Mostra mensagem e diff de um commit. | Ver o que exatamente mudou ali. |
| `git blame <arquivo>` | Mostra o último commit de cada linha. | Descobrir por que uma linha existe. |
| `git log -S <texto>` | Acha commits que adicionaram ou removeram o texto. | Descobrir quando uma função sumiu. |
| `git bisect` | Busca binária pelo commit que introduziu um erro. | Funcionava antes, não funciona mais e há muitos commits no meio. |

## Guardar sem commit

| Comando | O que faz | Quando usar |
| --- | --- | --- |
| `git stash` | Guarda as mudanças e limpa a pasta; `-u` inclui arquivos novos. | Trocar de branch no meio de algo. |
| `git stash pop` | Reaplica o último stash e o apaga, se não houver conflito. | Voltar ao que estava fazendo. |
| `git stash list` | Lista os stashes guardados. | Achar um antigo; aplique com `git stash apply stash@{1}`. |
| `git worktree add <pasta> <branch>` | Abre outra branch em outra pasta, com o mesmo repositório. | Trabalhar em duas branches ao mesmo tempo, sem stash. |

## Tags

| Comando | O que faz | Quando usar |
| --- | --- | --- |
| `git tag -a <tag>` | Cria uma tag com autor, data e mensagem. | Marcar uma versão, como `v1.2.0`. |
| `git push origin <tag>` | Envia a tag; o push comum não envia. | Publicar a versão ou disparar um deploy por tag. |

## Padrão de commits

`tipo: descrição`, em minúsculas e curta, completando "este commit...". Um assunto por commit: se precisou de "e", são dois.

| Tipo | O que é | Exemplo |
| --- | --- | --- |
| `feat` | Funcionalidade nova. | `feat: permite cancelar pedido` |
| `fix` | Correção de erro. | `fix: soma o frete no total do pedido` |
| `test` | Criação ou ajuste de testes. | `test: cobre pedido sem itens` |
| `doc` | Documentação. | `doc: explica como subir o banco` |
| `infra` | Docker, CI, deploy e estrutura do projeto. | `infra: publica a imagem na tag` |
| `chore` | Manutenção, dependências e refatoração. | `chore: atualiza o spring boot` |

A branch segue o mesmo tipo: `feat/cancelar-pedido`. No Conventional Commits, usado em muitos projetos, os nomes mudam um pouco: `docs`, `refactor`, `ci`, `build`, e `feat!` para o que quebra.

## Conceitos

| Conceito | O que é | Quando usar |
| --- | --- | --- |
| Working tree | Os arquivos na sua pasta, como estão agora. | É o que `git diff` compara com o index. |
| Index (staging) | Rascunho do próximo commit. | Montar commits pequenos com `git add -p`. |
| HEAD | Ponteiro para o commit em que você está. | `HEAD~1` é o anterior, `HEAD~3` são três atrás. |
| Fast-forward | Só avançar o ponteiro da branch, sem commit de merge. | Acontece quando a branch de destino não avançou. |
| Upstream | A branch remota que a sua acompanha. | Permite `git push` e `git pull` sem argumentos. |
| Detached HEAD | HEAD em um commit, fora de qualquer branch. | Olhar versão antiga; para guardar commits feitos ali, `git switch -c`. |
