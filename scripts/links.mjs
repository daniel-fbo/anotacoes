// Confere os links internos do site gerado: página e âncora. Rode após o build.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const BASE = "/anotacoes/";
const dist = fileURLToPath(new URL("../dist/", import.meta.url));
const ids = new Map(
  readdirSync(dist, { recursive: true })
    .map(String)
    .filter((p) => p.endsWith(".html"))
    .map((p) => {
      const html = readFileSync(dist + p, "utf8");
      const achados = [...html.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]);
      return [p, { html, ids: new Set(achados) }];
    }),
);
const quebrados = new Set();
for (const [pagina, { html }] of ids)
  for (const [, href] of html.matchAll(/ href="([^"]+)"/g)) {
    if (!href.startsWith(BASE) && !href.startsWith("#")) continue;
    const [caminho, ancora] = href.split("#");
    const alvo = caminho
      ? decodeURI(caminho.slice(BASE.length)).replace(/(^|\/)$/, "$1index.html")
      : pagina;
    const destino = ids.get(alvo);
    if (!destino && !existsSync(dist + alvo))
      quebrados.add(`${pagina}: ${href}`);
    else if (ancora && !destino?.ids.has(decodeURIComponent(ancora)))
      quebrados.add(`${pagina}: ${href} (sem a seção)`);
  }
if (quebrados.size) {
  console.error([...quebrados].join("\n"));
  process.exit(1);
}
console.log(`Links internos certos em ${ids.size} páginas.`);
