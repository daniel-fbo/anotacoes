# Anotações

Comandos, conceitos e glossário das ferramentas que uso, em tabelas curtas: o que faz, quando usar e, quando há escolha, prós e contras.

**No ar:** https://daniel-fbo.github.io/anotacoes/

## Como funciona

Site estático em [Astro](https://astro.build) + [Starlight](https://starlight.astro.build), publicado no GitHub Pages a cada push na `main`.

- `src/content/docs/<categoria>/<ferramenta>.md`: uma página por ferramenta. Um arquivo novo entra sozinho no menu, na busca e no início.
- `src/categorias.mjs`: as categorias. A paleta, única, fica em `src/estilos/tema.css`.
- `src/regras.mjs`: o formato das tabelas, conferido em todo deploy.

Linha só com a primeira coluna é espaço a preencher. O início mostra o número de notas ou, se faltar alguma, quantas já foram feitas.

## Comandos

| Comando                          | O que faz                                     |
| -------------------------------- | --------------------------------------------- |
| `npm run dev`                    | Servidor local (a busca só funciona no build) |
| `npm run mapa`                   | Páginas, com linhas anotadas e total          |
| `npm run mapa -- git`            | Seções e linhas de uma página                 |
| `npm run mapa -- --busca rebase` | Linhas que citam o termo                      |
| `npm run validar`                | Confere o formato das tabelas                 |
| `npm run verificar`              | Validação, testes, formatação, tipos e build  |
