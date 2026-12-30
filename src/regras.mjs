// Regras de formato das anotações: o que mantém as páginas leves. Devolve a
// lista de problemas de uma página.
import { categorias } from "./categorias.mjs";
import { lerTabelas } from "./notas.mjs";

/** Caracteres por célula e por parágrafo; linhas por bloco de código. */
export const LIMITE = 180;
export const PARAGRAFO = 320;
export const CODIGO = 24;
/** Mínimo da abertura: o que é, o propósito e por que importa. */
export const ABERTURA = 150;
/** Colunas permitidas depois da primeira, que é livre. */
export const COLUNAS = [
  "O que faz",
  "O que é",
  "Quando usar",
  "Exemplo",
  "O que fazer",
  "Prefira",
  "Por quê",
  "Prós",
  "Contras",
  "Onde aparece",
];
export const conhecidas = new Set([
  "glossario",
  ...categorias.flatMap((c) =>
    c.topicos.flatMap(({ id, ferramentas }) => [id, ...ferramentas]),
  ),
]);
const topicos = new Set(
  categorias.flatMap((c) => c.topicos.map(({ id }) => id)),
);
const ordem = new Intl.Collator("pt-BR", { sensitivity: "base" });
/** Texto visível: sem crases, negrito e endereço dos links. @param {string} c */
const visivel = (c) =>
  c.replace(/\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/[`*]|\\(?=\|)/g, "");

/** @param {string} caminho @param {string} texto @returns {string[]} */
export function problemas(caminho, texto) {
  /** @type {string[]} */
  const lista = [];
  const id = caminho.replace(/\.md$/, "");
  const frente = /^---\n([\s\S]*?)\n---\n/.exec(texto)?.[1] ?? "";
  if (!conhecidas.has(id)) lista.push(`${caminho}: não está em categorias.mjs`);
  if (!/^title: \S/m.test(frente))
    lista.push(`${caminho}: falta "title" no frontmatter`);
  // O início mostra a descrição de cada tópico.
  if (topicos.has(id) && !/^description: \S/m.test(frente))
    lista.push(`${caminho}: falta "description" no frontmatter`);

  const abertura = texto
    .replace(/^---\n[\s\S]*?\n---\n/, "")
    .split(/^(?:##|\||<|```)/m)[0];
  if (
    conhecidas.has(id) &&
    id !== "glossario" &&
    abertura.trim().length < ABERTURA
  )
    lista.push(`${caminho}: falta a abertura (o que é e por que importa)`);

  let cerca = 0;
  let seguidos = 0;
  texto.split("\n").forEach((l, i) => {
    const aqui = `${caminho}:${i + 1}`;
    if (l.startsWith("```")) {
      if (cerca && i - cerca > CODIGO)
        lista.push(
          `${aqui}: código com ${i - cerca} linhas (máximo ${CODIGO})`,
        );
      cerca = cerca ? 0 : i + 1;
      seguidos = 0;
    } else if (!cerca && l.trim()) {
      // Texto corrido começa com letra, negrito, código, link ou aspas.
      if (/^(?:[\p{L}\d`["“]|\*\*)/u.test(l) && !/^\d+\. /.test(l)) {
        const n = visivel(l).length;
        if (n > PARAGRAFO)
          lista.push(
            `${aqui}: parágrafo com ${n} caracteres (máximo ${PARAGRAFO})`,
          );
        if (++seguidos === 3)
          lista.push(`${aqui}: três parágrafos seguidos; use tabela ou figura`);
      } else seguidos = 0;
    }
  });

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
