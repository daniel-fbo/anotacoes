import assert from "node:assert/strict";
import { test } from "node:test";
import { contar, lerTabelas } from "../src/notas.mjs";
import { problemas } from "../src/regras.mjs";

const pagina = (linhas, colunas = "| Comando | O que faz | Quando usar |") =>
  `---\ntitle: X\n---\n\n## Seção\n\n${colunas}\n|${" --- |".repeat(colunas.split("|").length - 2)}\n${linhas}\n`;

test("lê seção, colunas, linhas e número da linha", () => {
  const [t] = lerTabelas(pagina("| `a` | faz | |\n| `b` | | |"));
  assert.equal(t.secao, "Seção");
  assert.deepEqual(t.colunas, ["Comando", "O que faz", "Quando usar"]);
  assert.deepEqual(
    t.linhas.map((l) => [l.linha, l.celulas]),
    [
      [9, ["`a`", "faz", ""]],
      [10, ["`b`", "", ""]],
    ],
  );
});

test("barra escapada não separa células", () => {
  const [t] = lerTabelas(pagina("| `a \\| b` | faz | sempre |"));
  assert.deepEqual(t.linhas[0].celulas, ["`a \\| b`", "faz", "sempre"]);
});

test("tabela dentro de bloco de código é ignorada", () => {
  assert.equal(lerTabelas("```sql\n| a | b |\n| --- | --- |\n```").length, 0);
});

test("conta só as linhas com algo além da primeira coluna", () => {
  assert.deepEqual(contar(pagina("| `a` | faz | |\n| `b` | | |")), {
    feitas: 1,
    total: 2,
  });
  assert.deepEqual(contar(pagina("")), { feitas: 0, total: 0 });
});

test("página correta não tem problemas", () => {
  assert.deepEqual(problemas("build/x.md", pagina("| `a` | faz | |")), []);
});

const casos = [
  ["pasta desconhecida", "outra/x.md", pagina("| `a` | b | c |"), /outra/],
  ["sem título", "x.md", "## Oi\n", /title/],
  ["célula a mais", "x.md", pagina("| `a` | b | c | d |"), /4 células/],
  ["repetida", "x.md", pagina("| `a` | b | |\n| `A` | c | |"), /repetido/],
  ["longa", "x.md", pagina(`| \`a\` | ${"b".repeat(181)} | |`), /181/],
  ["coluna", "x.md", pagina("| a | b |", "| T | Dica |"), /"Dica"/],
  [
    "ordem do glossário",
    "glossario.md",
    pagina("| Goal | b | |\n| Árvore | c | |"),
    /alfabética/,
  ],
];
for (const [nome, caminho, texto, esperado] of casos)
  test(`acusa: ${nome}`, () => {
    const lista = problemas(caminho, texto);
    assert.equal(lista.length, 1, lista.join("\n"));
    assert.match(lista[0], esperado);
  });
