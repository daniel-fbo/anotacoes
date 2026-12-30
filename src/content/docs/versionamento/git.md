---
title: Git
---

## Integrar branches

| Opção                 | Quando usar | Prós | Contras |
| --------------------- | ----------- | ---- | ------- |
| `git merge`           |             |      |         |
| `git merge --ff-only` |             |      |         |
| `git merge --no-ff`   |             |      |         |
| `git merge --squash`  |             |      |         |
| `git rebase`          |             |      |         |

## Fechar pull request

| Opção                 | Quando usar | Prós | Contras |
| --------------------- | ----------- | ---- | ------- |
| Create a merge commit |             |      |         |
| Squash and merge      |             |      |         |
| Rebase and merge      |             |      |         |

## Dia a dia

| Comando              | O que faz | Quando usar |
| -------------------- | --------- | ----------- |
| `git status`         |           |             |
| `git add -p`         |           |             |
| `git diff --staged`  |           |             |
| `git commit`         |           |             |
| `git commit --amend` |           |             |
| `git fetch`          |           |             |
| `git pull`           |           |             |
| `git pull --rebase`  |           |             |
| `git push`           |           |             |

## Branches

| Comando                             | O que faz | Quando usar |
| ----------------------------------- | --------- | ----------- |
| `git switch <branch>`               |           |             |
| `git switch -c <branch>`            |           |             |
| `git branch -vv`                    |           |             |
| `git branch -d <branch>`            |           |             |
| `git push -u origin <branch>`       |           |             |
| `git push origin --delete <branch>` |           |             |
| `git fetch --prune`                 |           |             |

## Desfazer

| Comando                          | Quando usar | Prós | Contras |
| -------------------------------- | ----------- | ---- | ------- |
| `git restore <arquivo>`          |             |      |         |
| `git restore --staged <arquivo>` |             |      |         |
| `git reset --soft <commit>`      |             |      |         |
| `git reset --mixed <commit>`     |             |      |         |
| `git reset --hard <commit>`      |             |      |         |
| `git revert <commit>`            |             |      |         |
| `git reflog`                     |             |      |         |

## Reescrever a história

| Comando                                | O que faz | Quando usar |
| -------------------------------------- | --------- | ----------- |
| `git rebase -i <base>`                 |           |             |
| `git rebase --onto <nova-base> <base>` |           |             |
| `git commit --fixup <commit>`          |           |             |
| `git cherry-pick <commit>`             |           |             |
| `git push --force-with-lease`          |           |             |

## Conflitos

| Comando                          | O que faz | Quando usar |
| -------------------------------- | --------- | ----------- |
| `git merge --abort`              |           |             |
| `git rebase --continue`          |           |             |
| `git rebase --skip`              |           |             |
| `git rebase --abort`             |           |             |
| `git restore --ours <arquivo>`   |           |             |
| `git restore --theirs <arquivo>` |           |             |

## Investigar

| Comando                           | O que faz | Quando usar |
| --------------------------------- | --------- | ----------- |
| `git log --oneline --graph --all` |           |             |
| `git show <commit>`               |           |             |
| `git blame <arquivo>`             |           |             |
| `git log -S <texto>`              |           |             |
| `git bisect`                      |           |             |

## Guardar sem commit

| Comando                             | O que faz | Quando usar |
| ----------------------------------- | --------- | ----------- |
| `git stash`                         |           |             |
| `git stash pop`                     |           |             |
| `git stash list`                    |           |             |
| `git worktree add <pasta> <branch>` |           |             |

## Tags

| Comando                 | O que faz | Quando usar |
| ----------------------- | --------- | ----------- |
| `git tag -a <tag>`      |           |             |
| `git push origin <tag>` |           |             |

## Conceitos

| Conceito        | O que é | Quando usar |
| --------------- | ------- | ----------- |
| Working tree    |         |             |
| Index (staging) |         |             |
| HEAD            |         |             |
| Fast-forward    |         |             |
| Upstream        |         |             |
| Detached HEAD   |         |             |
