import { conhecidas, problemas } from "../src/regras.mjs";
import { paginas } from "./paginas.mjs";

const todas = paginas();
const lista = todas.flatMap((p) => problemas(p.caminho, p.texto));
for (const id of conhecidas)
  if (!todas.some((p) => p.id === id))
    lista.push(`${id}: está em categorias.mjs, mas não há arquivo`);
if (lista.length) {
  console.error(lista.join("\n"));
  process.exit(1);
}
console.log(`${todas.length} páginas no formato.`);
