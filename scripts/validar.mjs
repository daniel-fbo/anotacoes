import { problemas } from "../src/regras.mjs";
import { paginas } from "./paginas.mjs";

const todas = paginas();
const lista = todas.flatMap((p) => problemas(p.caminho, p.texto));
if (lista.length) {
  console.error(lista.join("\n"));
  process.exit(1);
}
console.log(`${todas.length} páginas no formato.`);
