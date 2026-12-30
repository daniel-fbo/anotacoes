# Anotações SWE

Guia curto para consultar durante o desenvolvimento de um software, dos fundamentos à manutenção: ideias explicadas em poucas linhas, tabelas, desenhos e comandos.

**No ar:** https://daniel-fbo.github.io/anotacoes/

## Como funciona

Site estático em [Astro](https://astro.build) + [Starlight](https://starlight.astro.build), publicado no GitHub Pages a cada push na `main`.

- `src/content/docs/<fase>/<pagina>.md`: o conteúdo. A `description` de cada tópico aparece no início.
- `src/categorias.mjs`: as fases, a ordem das páginas e quais são ferramentas de um tópico. Página nova entra aqui.
- `src/figuras.ts`: os desenhos, em SVG feito no build. No Markdown, `<figura nome="url" />`.
- `src/regras.mjs`: o que mantém as páginas leves, conferido em todo deploy: abertura em toda página, colunas permitidas, tamanho de célula, de parágrafo e de código, e no máximo dois parágrafos seguidos.
- `src/estilos/tema.css`: a paleta, única.

## Comandos

| Comando                          | O que faz                                           |
| -------------------------------- | --------------------------------------------------- |
| `npm run dev`                    | Servidor local (a busca só funciona no build)       |
| `npm run mapa`                   | Páginas, com linhas anotadas e total                |
| `npm run mapa -- git`            | Seções e linhas de uma página                       |
| `npm run mapa -- --busca rebase` | Linhas que citam o termo                            |
| `npm run validar`                | Confere o formato das tabelas                       |
| `npm run links`                  | Confere os links internos do site gerado            |
| `npm run verificar`              | Tudo: formato, testes, estilo, tipos, build e links |
