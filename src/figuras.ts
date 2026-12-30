// Desenhos das páginas, feitos no build. Marca no Markdown: <figura nome="x" />.
// As cores vêm de src/estilos/tema.css: `forte` é o destaque; `leve`, o apoio.
type Classe = "" | "forte" | "leve";
type Ponta = "" | "dupla" | "lisa";
type Figura = { desenho: string; legenda: string };

const esc = (t: string) =>
  t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const n = (v: number) => Math.round(v * 10) / 10;

const svg = (w: number, h: number, ...corpo: string[]) =>
  `<svg viewBox="0 0 ${w} ${h}" width="${n((w * 1.08) / 19.36)}rem" aria-hidden="true">${corpo.join("")}</svg>`;

const texto = (
  x: number,
  y: number,
  t: string,
  classe = "",
  ancora: "start" | "middle" | "end" = "middle",
) =>
  `<text x="${n(x)}" y="${n(y)}" class="${classe}" text-anchor="${ancora}">${esc(t)}</text>`;

/** Caixa com uma ou mais linhas; da segunda em diante, em letra menor. */
const caixa = (
  x: number,
  y: number,
  w: number,
  h: number,
  t: string | string[],
  classe: Classe = "",
) => {
  const linhas = [t].flat();
  const topo = y + h / 2 - (linhas.length - 1) * 9;
  return (
    `<rect x="${n(x)}" y="${n(y)}" width="${w}" height="${h}" rx="4" class="${classe}"/>` +
    linhas
      .map((l, i) => texto(x + w / 2, topo + i * 18, l, i ? "nota" : "titulo"))
      .join("")
  );
};

const ponta = (x: number, y: number, a: number) => {
  const p = (d: number) =>
    `${n(x - 9 * Math.cos(a + d))} ${n(y - 9 * Math.sin(a + d))}`;
  return `<path class="ponta" d="M${p(0.45)}L${n(x)} ${n(y)}L${p(-0.45)}Z"/>`;
};

/** Linha com seta no fim; `dupla` põe nas duas pontas e `lisa`, em nenhuma. */
const seta = (
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  classe: Classe = "",
  tipo: Ponta = "",
) => {
  const a = Math.atan2(y2 - y1, x2 - x1);
  return (
    `<g class="linha ${classe}"><path d="M${n(x1)} ${n(y1)}L${n(x2)} ${n(y2)}"/>` +
    (tipo === "lisa" ? "" : ponta(x2, y2, a)) +
    (tipo === "dupla" ? ponta(x1, y1, a + Math.PI) : "") +
    "</g>"
  );
};

type Passo = [
  de: number,
  para: number,
  texto: string,
  classe?: Classe,
  tipo?: Ponta,
];

/** Conversa entre participantes, de cima para baixo. */
function sequencia(atores: string[], passos: Passo[], largura = 480) {
  const passo = 40;
  const lado = 60;
  const x = (i: number) =>
    lado + (i * (largura - 2 * lado)) / (atores.length - 1);
  const fim = 52 + passos.length * passo;
  return svg(
    largura,
    fim + 4,
    ...atores.map((_, i) => seta(x(i), 32, x(i), fim, "leve", "lisa")),
    ...atores.map((nome, i) => caixa(x(i) - 58, 1, 116, 31, nome)),
    ...passos.map(([de, para, t, classe = "", tipo = ""], i) => {
      const y = 70 + i * passo;
      const s = Math.sign(para - de);
      return (
        texto((x(de) + x(para)) / 2, y - 11, t, "rotulo fundo") +
        seta(x(de) + 4 * s, y, x(para) - 4 * s, y, classe, tipo)
      );
    }),
  );
}

/** Tabela pequena, com cabeçalho. */
function tabela(
  x: number,
  y: number,
  larguras: number[],
  linhas: string[][],
  titulo = "",
) {
  const w = larguras.reduce((a, b) => a + b);
  const h = 24;
  const colunas = larguras.map((_, i) =>
    larguras.slice(0, i).reduce((a, b) => a + b, x),
  );
  return [
    titulo && texto(x, y - 13, titulo, "titulo", "start"),
    `<rect x="${x}" y="${y}" width="${w}" height="${h * linhas.length}" rx="4"/>`,
    ...linhas.flatMap((celulas, i) => [
      i ? seta(x, y + i * h, x + w, y + i * h, "leve", "lisa") : "",
      ...celulas.map((c, j) =>
        texto(
          colunas[j] + 9,
          y + i * h + h / 2,
          c,
          i ? (c === "nulo" ? "nota" : "") : "nota",
          "start",
        ),
      ),
    ]),
  ].join("");
}

/** História do Git: cada commit é [nome, x, y, classe]; as ligações, pares. */
function historia(
  y: number,
  titulo: string,
  commits: [string, number, number, Classe?][],
  ligacoes: [number, number][],
) {
  const p = (i: number) => [130 + commits[i][1] * 62, y + commits[i][2] * 34];
  return [
    texto(4, y + 17, titulo, "titulo", "start"),
    ...ligacoes.map(([a, b]) => {
      const [x1, y1] = p(a);
      const [x2, y2] = p(b);
      return seta(x1, y1, x2, y2, "", "lisa");
    }),
    ...commits.map(([nome, , , classe = ""], i) => {
      const [cx, cy] = p(i);
      return `<circle cx="${cx}" cy="${cy}" r="14" class="${classe}"/>${texto(cx, cy, nome, "rotulo")}`;
    }),
  ].join("");
}

/** Pé de galinha do diagrama ER, encostado em (x, y), aberto para `lado`. */
const muitos = (x: number, y: number, lado: 1 | -1) =>
  `<g class="linha"><path d="M${x} ${y - 9}L${x - 14 * lado} ${y}L${x} ${y + 9}M${x - 14 * lado} ${y}H${x}"/></g>`;
const um = (x: number, y: number) =>
  `<g class="linha"><path d="M${x} ${y - 8}V${y + 8}"/></g>`;

const entidade = (x: number, y: number, nome: string, campos: string[]) =>
  `<rect x="${x}" y="${y}" width="128" height="${38 + campos.length * 20}" rx="4"/>` +
  texto(x + 64, y + 16, nome, "titulo") +
  seta(x, y + 30, x + 128, y + 30, "leve", "lisa") +
  campos
    .map((c, i) => texto(x + 10, y + 45 + i * 20, c, "nota", "start"))
    .join("");

const flex = (rotulo: string, estilo: string, altos = false) =>
  `<div><code>${rotulo}</code><div class="flex" style="${estilo}">${[
    "",
    altos ? "height:2.6rem" : "",
    "",
  ]
    .map((s, i) => `<i style="${s}">${i + 1}</i>`)
    .join("")}</div></div>`;

export const figuras: Record<string, Figura> = {
  url: {
    desenho: sequencia(
      ["Navegador", "DNS", "Servidor"],
      [
        [0, 1, "IP de loja.com?"],
        [1, 0, "203.0.113.7"],
        [0, 2, "TCP: abre a conexão", "", "dupla"],
        [0, 2, "TLS: confere o certificado e cifra", "", "dupla"],
        [0, 2, "GET /produtos", "forte"],
        [2, 0, "200 OK e a página", "forte"],
      ],
    ),
    legenda:
      "Tudo o que acontece antes de a página aparecer. Um erro em cada etapa tem uma cara diferente.",
  },
  processos: {
    desenho: svg(
      480,
      172,
      caixa(1, 1, 290, 170, ""),
      texto(16, 22, "Processo: navegador", "titulo", "start"),
      caixa(16, 42, 260, 40, "Memória, arquivos abertos", "forte"),
      caixa(16, 112, 80, 40, "Thread 1"),
      caixa(106, 112, 80, 40, "Thread 2"),
      caixa(196, 112, 80, 40, "Thread 3"),
      seta(56, 112, 56, 84),
      seta(146, 112, 146, 84),
      seta(236, 112, 236, 84),
      caixa(309, 1, 170, 170, ""),
      texto(324, 22, "Processo: editor", "titulo", "start"),
      caixa(324, 42, 140, 40, "Outra memória"),
      caixa(324, 112, 80, 40, "Thread 1"),
      seta(364, 112, 364, 84),
    ),
    legenda:
      "Threads do mesmo processo dividem a memória. Um processo não enxerga a do outro.",
  },
  corrida: {
    desenho: sequencia(
      ["Thread A", "saldo = 10", "Thread B"],
      [
        [1, 0, "lê 10"],
        [1, 2, "lê 10"],
        [0, 1, "grava 10 + 5"],
        [2, 1, "grava 10 + 3", "forte"],
      ],
    ),
    legenda:
      "O saldo termina em 13, não em 18: B leu antes de A gravar, e o depósito de A sumiu.",
  },
  ponteiro: {
    desenho: svg(
      400,
      92,
      texto(90, 12, "x", "titulo"),
      caixa(20, 26, 140, 38, "42"),
      texto(90, 80, "endereço 0x7ffc", "nota"),
      texto(310, 12, "p", "titulo"),
      caixa(240, 26, 140, 38, "0x7ffc", "forte"),
      texto(310, 80, "endereço 0x8000", "nota"),
      seta(240, 45, 164, 45, "forte"),
    ),
    legenda:
      "<code>int x = 42; int *p = &x;</code> O valor de <code>p</code> é o endereço de <code>x</code>.",
  },
  scrum: {
    desenho: svg(
      480,
      190,
      caixa(1, 60, 92, 56, ["Backlog", "tudo a fazer"]),
      seta(93, 88, 119, 88),
      caixa(121, 60, 92, 56, ["Planning", "o que cabe"]),
      seta(213, 88, 239, 88),
      caixa(241, 60, 112, 56, ["Sprint", "1 a 4 semanas"], "forte"),
      seta(353, 88, 379, 88),
      caixa(381, 60, 98, 56, ["Review", "mostrar"]),
      `<g class="linha"><path d="M272 58C262 12 332 12 322 54"/>${ponta(322, 58, 1.75)}</g>`,
      texto(297, 12, "Daily: 15 min por dia", "nota"),
      seta(430, 116, 430, 142),
      caixa(341, 144, 138, 45, ["Retrospectiva", "como melhorar"]),
      `<g class="linha"><path d="M341 166H167V120"/>${ponta(167, 118, -Math.PI / 2)}</g>`,
      texto(250, 154, "próxima sprint", "nota"),
    ),
    legenda: "Um ciclo do Scrum. No fim de cada sprint há algo que funciona.",
  },
  kanban: {
    desenho: svg(
      480,
      178,
      ...(
        [
          ["A fazer", "", ["Cupom", "Busca", "Relatório"]],
          ["Fazendo", "limite 2", ["Carrinho", "Login"]],
          ["Revisão", "limite 1", ["Frete"]],
          ["Pronto", "", ["Cadastro"]],
        ] as const
      ).flatMap(([nome, limite, cartoes], i) => {
        const x = 1 + i * 121;
        return [
          `<rect x="${x}" y="1" width="115" height="176" rx="4" class="leve"/>`,
          texto(x + 57, 18, nome, "titulo"),
          texto(x + 57, 36, limite, "nota"),
          ...cartoes.map((c, j) =>
            caixa(
              x + 8,
              50 + j * 41,
              99,
              34,
              c,
              limite && cartoes.length === Number(limite.at(-1)) ? "forte" : "",
            ),
          ),
        ];
      }),
    ),
    legenda:
      "As colunas do meio estão no limite: antes de puxar algo novo, ajude a terminar o que já começou.",
  },
  wireframe: {
    desenho: svg(
      480,
      226,
      caixa(1, 1, 200, 224, ""),
      caixa(13, 13, 176, 28, ""),
      texto(23, 27, "Loja", "titulo", "start"),
      texto(179, 27, "Carrinho (2)", "", "end"),
      caixa(13, 51, 176, 28, "Buscar produto..."),
      ...[0, 1].flatMap((i) => [
        caixa(13, 89 + i * 46, 40, 38, "foto", "leve"),
        texto(62, 100 + i * 46, ["Caneca", "Camiseta"][i], "", "start"),
        texto(62, 118 + i * 46, ["R$ 30", "R$ 60"][i], "nota", "start"),
      ]),
      caixa(13, 185, 176, 30, "Ver mais", "forte"),
      ...(
        [
          [27, "Onde estou e o que já escolhi"],
          [65, "O caminho mais rápido"],
          [130, "O que decide a compra: foto, nome, preço"],
          [200, "Uma ação principal por tela"],
        ] as const
      ).flatMap(([y, t]) => [
        seta(222, y, 195, y),
        texto(230, y, t, "nota", "start"),
      ]),
    ),
    legenda:
      "Wireframe: só caixas e texto. Aqui se decide o que aparece e em que ordem, não a cor.",
  },
  camadas: {
    desenho: svg(
      400,
      218,
      caixa(60, 1, 280, 46, ["Apresentação", "rotas, telas, JSON"]),
      seta(200, 47, 200, 71),
      caixa(60, 73, 280, 46, ["Serviço", "regras de negócio"], "forte"),
      seta(200, 119, 200, 143),
      caixa(60, 145, 280, 46, ["Dados", "repositórios, SQL"]),
      texto(200, 208, "Cada camada só chama a de baixo", "nota"),
    ),
    legenda: "Trocar o JSON por uma tela não mexe na regra de negócio.",
  },
  hexagonal: {
    desenho: svg(
      480,
      190,
      caixa(1, 16, 112, 48, ["API REST", "adaptador"]),
      caixa(1, 126, 112, 48, ["Testes", "adaptador"]),
      `<path class="forma forte" d="M190 18H290L336 95L290 172H190L144 95Z"/>`,
      texto(240, 78, "Domínio", "titulo"),
      texto(240, 98, "regras e portas", "nota"),
      texto(240, 116, "(interfaces)", "nota"),
      caixa(367, 16, 112, 48, ["PostgreSQL", "adaptador"]),
      caixa(367, 126, 112, 48, ["E-mail", "adaptador"]),
      seta(113, 40, 172, 48),
      seta(113, 150, 172, 142),
      seta(367, 40, 308, 48),
      seta(367, 150, 308, 142),
    ),
    legenda:
      "As setas são dependências, e todas apontam para dentro: o domínio não conhece o banco nem o HTTP.",
  },
  fila: {
    desenho: svg(
      480,
      112,
      caixa(1, 32, 96, 48, ["API", "responde já"]),
      seta(97, 56, 145, 56),
      `<rect x="148" y="32" width="160" height="48" rx="4" class="leve"/>`,
      ...[4, 3, 2, 1].map((v, i) =>
        caixa(156 + i * 37, 40, 32, 32, String(v), "forte"),
      ),
      texto(228, 98, "fila", "nota"),
      seta(308, 48, 357, 26),
      seta(308, 64, 357, 86),
      caixa(360, 1, 119, 44, ["Consumidor 1", "envia e-mail"]),
      caixa(360, 67, 119, 44, ["Consumidor 2", "envia e-mail"]),
    ),
    legenda:
      "A API não espera o e-mail sair. Se os consumidores caírem, as mensagens ficam guardadas.",
  },
  er: {
    desenho: svg(
      480,
      240,
      entidade(1, 1, "cliente", ["id (PK)", "nome", "email (único)"]),
      entidade(351, 1, "pedido", ["id (PK)", "cliente_id (FK)", "criado_em"]),
      entidade(1, 140, "produto", ["id (PK)", "nome", "preco"]),
      entidade(351, 140, "item", [
        "pedido_id (FK)",
        "produto_id (FK)",
        "quantidade",
      ]),
      seta(129, 46, 351, 46, "", "lisa"),
      um(138, 46),
      muitos(351, 46, 1),
      texto(240, 34, "faz", "nota"),
      seta(415, 99, 415, 140, "", "lisa"),
      `<g class="linha"><path d="M407 108H423M406 140L415 126L424 140"/></g>`,
      seta(129, 185, 351, 185, "", "lisa"),
      um(138, 185),
      muitos(351, 185, 1),
      texto(240, 173, "aparece em", "nota"),
    ),
    legenda:
      "O traço é “um”; o pé de galinha, “vários”. Um cliente faz vários pedidos; cada pedido é de um cliente.",
  },
  flex: {
    desenho: `<div class="demos">${[
      flex("justify-content: flex-start", ""),
      flex("justify-content: center", "justify-content:center"),
      flex("justify-content: space-between", "justify-content:space-between"),
      flex("align-items: center", "align-items:center", true),
      flex("flex-direction: column", "flex-direction:column"),
      flex(
        "grid-template-columns: 1fr 2fr 1fr",
        "display:grid;grid-template-columns:1fr 2fr 1fr",
      ),
    ].join("")}</div>`,
    legenda:
      "<code>justify-content</code> age no eixo principal; <code>align-items</code>, no outro. Com <code>column</code>, os eixos trocam.",
  },
  login: {
    desenho: sequencia(
      ["Navegador", "API", "Banco"],
      [
        [0, 1, "POST /login"],
        [1, 2, "hash deste e-mail?"],
        [2, 1, "$argon2id$..."],
        [1, 0, "cookie ou token", "forte"],
        [0, 1, "GET /pedidos + cookie", "forte"],
        [1, 0, "200 ou 401"],
      ],
    ),
    legenda:
      "A senha viaja uma vez só. Depois, cada requisição leva a prova de que o login já foi feito.",
  },
  joins: {
    desenho: svg(
      480,
      286,
      tabela(
        1,
        26,
        [34, 76],
        [
          ["id", "nome"],
          ["1", "Ana"],
          ["2", "Bia"],
        ],
        "cliente",
      ),
      tabela(
        171,
        26,
        [84, 70],
        [
          ["cliente_id", "total"],
          ["1", "50"],
          ["1", "20"],
          ["9", "80"],
        ],
        "pedido",
      ),
      tabela(
        1,
        164,
        [60, 60],
        [
          ["nome", "total"],
          ["Ana", "50"],
          ["Ana", "20"],
        ],
        "INNER",
      ),
      tabela(
        171,
        164,
        [60, 60],
        [
          ["nome", "total"],
          ["Ana", "50"],
          ["Ana", "20"],
          ["Bia", "nulo"],
        ],
        "LEFT",
      ),
      tabela(
        341,
        164,
        [60, 60],
        [
          ["nome", "total"],
          ["Ana", "50"],
          ["Ana", "20"],
          ["Bia", "nulo"],
          ["nulo", "80"],
        ],
        "FULL",
      ),
    ),
    legenda:
      "Bia não tem pedidos; o pedido de 80 não tem cliente. Ana aparece duas vezes porque tem dois pedidos.",
  },
  csrf: {
    desenho: sequencia(
      ["Navegador", "Site falso", "Seu banco"],
      [
        [0, 1, "abre a página"],
        [1, 0, "formulário oculto"],
        [0, 2, "POST /transferir + cookie da sessão", "forte"],
        [2, 0, "200: transferido"],
      ],
    ),
    legenda:
      "O navegador anexa o cookie sozinho, e o banco não sabe que o pedido nasceu em outro site.",
  },
  piramide: {
    desenho: svg(
      480,
      172,
      `<path class="forma forte" d="M150 1L190 54H110Z"/>`,
      `<path class="forma" d="M106 60H194L234 113H66Z"/>`,
      `<path class="forma" d="M62 119H238L278 171H22Z"/>`,
      texto(150, 88, "Integração", "titulo"),
      texto(150, 146, "Unitários", "titulo"),
      texto(300, 20, "Ponta a ponta", "titulo", "start"),
      texto(300, 39, "poucos: minutos, quebram fácil", "nota", "start"),
      texto(300, 88, "alguns: segundos, com banco", "nota", "start"),
      texto(300, 146, "muitos: milissegundos", "nota", "start"),
    ),
    legenda:
      "Quanto mais alto, mais perto do usuário, e mais caro de rodar e de descobrir o que quebrou.",
  },
  ramos: {
    desenho: svg(
      460,
      262,
      historia(
        20,
        "merge",
        [
          ["A", 0, 0],
          ["B", 1, 0],
          ["C", 1, 1, "forte"],
          ["D", 2, 1, "forte"],
          ["M", 3, 0],
        ],
        [
          [0, 1],
          [0, 2],
          [2, 3],
          [1, 4],
          [3, 4],
        ],
      ),
      historia(
        114,
        "squash",
        [
          ["A", 0, 0],
          ["B", 1, 0],
          ["C", 1, 1, "leve"],
          ["D", 2, 1, "leve"],
          ["CD", 2, 0, "forte"],
        ],
        [
          [0, 1],
          [0, 2],
          [2, 3],
          [1, 4],
        ],
      ),
      historia(
        208,
        "rebase",
        [
          ["A", 0, 0],
          ["B", 1, 0],
          ["C'", 2, 0, "forte"],
          ["D'", 3, 0, "forte"],
          ["C", 1, 1, "leve"],
          ["D", 2, 1, "leve"],
        ],
        [
          [0, 1],
          [1, 2],
          [2, 3],
          [0, 4],
          [4, 5],
        ],
      ),
    ),
    legenda:
      "<code>main</code> em cima, sua branch em destaque. No rebase, <code>C'</code> e <code>D'</code> são commits novos, com outro hash.",
  },
  docker: {
    desenho: svg(
      480,
      170,
      caixa(1, 60, 100, 48, ["Navegador", "localhost:8080"]),
      `<rect x="172" y="1" width="307" height="140" rx="4" class="leve"/>`,
      texto(186, 20, "rede do Compose", "nota", "start"),
      caixa(186, 60, 100, 48, ["api", "porta 80"], "forte"),
      caixa(366, 60, 100, 48, ["db", "porta 5432"], "forte"),
      seta(101, 84, 184, 84),
      texto(137, 71, "8080:80", "rotulo"),
      seta(286, 84, 364, 84),
      texto(325, 71, "db:5432", "rotulo"),
      seta(416, 108, 416, 146),
      texto(402, 160, "volume: os dados ficam", "nota"),
    ),
    legenda:
      "De fora, só entra o que foi publicado com <code>-p</code>. De dentro, um serviço chama o outro pelo nome.",
  },
  pipeline: {
    desenho: svg(
      480,
      100,
      ...["Lint", "Testes", "Build", "Homologação", "Produção"].flatMap(
        (nome, i) => {
          const w = [58, 68, 60, 108, 86][i];
          const x = [1, 84, 177, 262, 393][i];
          return [
            caixa(x, 1, w, 40, nome, i === 4 ? "forte" : ""),
            i < 4 ? seta(x + w, 21, x + w + 23, 21) : "",
          ];
        },
      ),
      seta(1, 58, 237, 58, "leve", "lisa"),
      texto(119, 72, "CI: em todo push", "nota"),
      seta(262, 58, 479, 58, "leve", "lisa"),
      texto(370, 72, "CD: só o que passou na CI", "nota"),
    ),
    legenda:
      "Do mais rápido ao mais lento: um erro de formatação aparece em segundos, não depois de dez minutos.",
  },
};
