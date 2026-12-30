// Lista as páginas de conteúdo, com o texto de cada uma.
import { readdirSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

export const raiz = fileURLToPath(
  new URL("../src/content/docs/", import.meta.url),
);
export const paginas = () =>
  readdirSync(raiz, { recursive: true })
    .map((caminho) => String(caminho))
    .filter((caminho) => caminho.endsWith(".md"))
    .sort()
    .map((caminho) => ({
      caminho,
      id: caminho.replace(/\.md$/, ""),
      texto: readFileSync(raiz + caminho, "utf8"),
    }));
