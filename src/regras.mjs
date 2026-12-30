// Regras de formato das anotações. Devolve a lista de problemas de uma página.
import { categorias } from "./categorias.mjs";
import { lerTabelas } from "./notas.mjs";

export const LIMITE = 180;
/** Colunas permitidas depois da primeira, que é livre. */
export const COLUNAS = [
  "O que faz",
  "O que é",
  "Quando usar",
  "Prós",
  "Contras",
  "Onde aparece",
];
const ordem = new Intl.Collator("pt-BR", { sensitivity: "base" });
/** Texto visível: sem crases, negrito e endereço dos links. @param {string} c */
const visivel = (c) =>
  c.replace(/\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/[`*]|\\(?=\|)/g, "");

/** @param {string} caminho @param {string} texto @returns {string[]} */
export function problemas(caminho, texto) {
  /** @type {string[]} */
  const lista = [];
  const pasta = caminho.includes("/") ? caminho.split("/")[0] : "";
  if (pasta && !categorias.some((c) => c.id === pasta))
    lista.push(`${caminho}: a pasta "${pasta}" não está em categorias.mjs`);
  if (!/^---\n(?:.*\n)*?title: \S.*\n(?:.*\n)*?---\n/.test(texto))
    lista.push(`${caminho}: falta "title" no frontmatter`);

  for (const t of lerTabelas(texto)) {
    const onde = `${caminho}:${t.linha}`;
    for (const c of t.colunas.slice(1))
      if (!COLUNAS.includes(c))
        lista.push(`${onde}: coluna "${c}" fora do padrão`);
    const vistas = new Set();
    for (const l of t.linhas) {
      const aqui = `${caminho}:${l.linha}`;
      if (l.celulas.length !== t.colunas.length)
        lista.push(
          `${aqui}: ${l.celulas.length} células para ${t.colunas.length} colunas (barra dentro da célula é \\|)`,
        );
      if (!l.celulas[0]) lista.push(`${aqui}: primeira célula vazia`);
      const chave = l.celulas[0].toLowerCase();
      if (vistas.has(chave))
        lista.push(`${aqui}: ${l.celulas[0]} repetido na tabela`);
      vistas.add(chave);
      for (const c of l.celulas)
        if (visivel(c).length > LIMITE)
          lista.push(
            `${aqui}: célula com ${visivel(c).length} caracteres (máximo ${LIMITE})`,
          );
    }
    if (caminho === "glossario.md")
      t.linhas.slice(1).forEach((l, i) => {
        if (
          ordem.compare(
            visivel(t.linhas[i].celulas[0]),
            visivel(l.celulas[0]),
          ) > 0
        )
          lista.push(`${caminho}:${l.linha}: fora da ordem alfabética`);
      });
  }
  return lista;
}
