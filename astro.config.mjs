import starlight from "@astrojs/starlight";
import { defineConfig } from "astro/config";
import { categorias, mudancas } from "./src/categorias.mjs";

const base = "/anotacoes";

export default defineConfig({
  site: "https://daniel-fbo.github.io",
  base,
  redirects: Object.fromEntries(
    Object.entries(mudancas).map(([de, para]) => [de, `${base}/${para}/`]),
  ),
  devToolbar: { enabled: false },
  integrations: [
    starlight({
      title: "Anotações SWE",
      description:
        "Guia curto para consultar durante o desenvolvimento de um software.",
      locales: { root: { label: "Português", lang: "pt-BR" } },
      favicon: "/favicon.svg",
      // Uso pessoal: fora dos buscadores.
      head: [{ tag: "meta", attrs: { name: "robots", content: "noindex" } }],
      expressiveCode: { defaultProps: { frame: "none" } },
      social: [
        {
          icon: "github",
          label: "Repositório",
          href: "https://github.com/daniel-fbo/anotacoes",
        },
      ],
      editLink: {
        baseUrl: "https://github.com/daniel-fbo/anotacoes/edit/main/",
      },
      sidebar: [
        { label: "Início", link: "/" },
        { label: "Glossário", link: "/glossario/" },
        ...categorias.map(({ nome, topicos }) => ({
          label: nome,
          collapsed: true,
          items: topicos.flatMap(({ id, ferramentas }) => [
            id,
            ...ferramentas.map((slug) => ({
              slug,
              attrs: { class: "ferramenta" },
            })),
          ]),
        })),
      ],
      components: {
        Header: "./src/components/Cabecalho.astro",
        MarkdownContent: "./src/components/Conteudo.astro",
        SiteTitle: "./src/components/Marca.astro",
      },
      customCss: [
        "@fontsource/dela-gothic-one/latin-400.css",
        "@fontsource/zen-kaku-gothic-new/latin-400.css",
        "@fontsource/zen-kaku-gothic-new/latin-700.css",
        "@fontsource/m-plus-1-code/latin-400.css",
        "@fontsource/m-plus-1-code/latin-700.css",
        "./src/estilos/tema.css",
      ],
    }),
  ],
});
