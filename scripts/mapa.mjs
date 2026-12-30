// Resume o conteúdo sem abrir os arquivos.
//   npm run -s mapa                 páginas, com linhas anotadas/total
//   npm run -s mapa -- git          seções e linhas de uma página
//   npm run -s mapa -- --busca X    linhas que citam X, em todas as páginas
import { anotada, contar, lerTabelas } from "../src/notas.mjs";
import { paginas } from "./paginas.mjs";

const [alvo, ...resto] = process.argv.slice(2);
const todas = paginas();
const resumo = (l) =>
  `  ${String(l.linha).padStart(4)} ${anotada(l) ? "x" : "."} ${l.celulas[0]}`;

if (!alvo) {
  for (const p of todas) {
    const { feitas, total } = contar(p.texto);
    console.log(`${p.id}  ${feitas}/${total}`);
  }
} else if (alvo === "--busca") {
  const termo = resto.join(" ").toLowerCase();
  if (!termo) throw new Error("Diga o que buscar: --busca rebase");
  let achou = false;
  for (const p of todas)
    for (const t of lerTabelas(p.texto))
      for (const l of t.linhas)
        if (l.celulas.join(" ").toLowerCase().includes(termo)) {
          achou = true;
          console.log(`${p.caminho} [${t.secao}]\n${resumo(l)}`);
        }
  if (!achou) console.log("Nada encontrado.");
} else {
  const p = todas.find((p) => p.id === alvo || p.id.split("/").at(-1) === alvo);
  if (!p) {
    console.error(
      `Não há página "${alvo}". Rode sem argumento para ver todas.`,
    );
    process.exit(1);
  }
  console.log(`src/content/docs/${p.caminho}  (x anotada, . vazia)`);
  for (const t of lerTabelas(p.texto)) {
    console.log(`${t.linha} ## ${t.secao}  [${t.colunas.join(" | ")}]`);
    for (const l of t.linhas) console.log(resumo(l));
  }
}
