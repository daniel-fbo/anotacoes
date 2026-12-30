import assert from "node:assert/strict";
import { test } from "node:test";
import { contar, lerTabelas } from "../src/notas.mjs";
import { problemas } from "../src/regras.mjs";

const ABRE = "O que é e por que importa. ".repeat(8).trim();
const pagina = (linhas, colunas = "| Comando | O que faz | Quando usar |") =>
  `---\ntitle: X\n---\n\n${ABRE}\n\n## Seção\n\n${colunas}\n|${" --- |".repeat(colunas.split("|").length - 2)}\n${linhas}\n`;

test("lê seção, colunas, linhas e número da linha", () => {
  const [t] = lerTabelas(pagina("| `a` | faz | |\n| `b` | | |"));
  assert.equal(t.secao, "Seção");
  assert.deepEqual(t.colunas, ["Comando", "O que faz", "Quando usar"]);
  assert.deepEqual(
    t.linhas.map((l) => [l.linha, l.celulas]),
    [
      [11, ["`a`", "faz", ""]],
      [12, ["`b`", "", ""]],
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

/** Tópico precisa de descrição, que o início mostra. */
const descrita = (...p) =>
  pagina(...p).replace("title: X", "title: X\ndescription: Y");

test("página correta não tem problemas", () => {
  assert.deepEqual(
    problemas("entrega/git.md", descrita("| `a` | faz | |")),
    [],
  );
});

const F = "construcao/sql.md";
const casos = [
  ["sem abertura", F, "---\ntitle: X\n---\n\n## Oi\n", /abertura/],
  ["página fora do menu", "outra/x.md", pagina("| `a` | b | c |"), /outra/],
  [
    "tópico sem descrição",
    "entrega/git.md",
    pagina("| `a` | b | c |"),
    /descr/,
  ],
  ["sem título", F, `${ABRE}\n\n## Oi\n`, /title/],
  ["célula a mais", F, pagina("| `a` | b | c | d |"), /4 células/],
  ["repetida", F, pagina("| `a` | b | |\n| `A` | c | |"), /repetido/],
  ["longa", F, pagina(`| \`a\` | ${"b".repeat(181)} | |`), /181/],
  ["coluna", F, pagina("| a | b |", "| T | Dica |"), /"Dica"/],
  ["parágrafo longo", F, pagina("") + "b".repeat(321), /321 caracteres/],
  [
    "texto demais",
    F,
    pagina("") + "Um.\n\nDois.\n\nTrês.\n",
    /três parágrafos/,
  ],
  [
    "código longo",
    F,
    pagina("") + "```\n" + "a\n".repeat(25) + "```\n",
    /25 linhas/,
  ],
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
