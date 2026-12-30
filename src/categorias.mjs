// Fonte única das fases, da ordem das páginas e das ferramentas de cada tópico:
// menu, início e validação. O `id` é a pasta em src/content/docs/.
// Um tópico com páginas de ferramenta é uma lista: ["topico", "ferramenta", ...].
export const categorias = [
  {
    id: "fundamentos",
    nome: "Fundamentos",
    resumo: "O que está por baixo de tudo.",
    paginas: ["sistemas-operacionais", "redes"],
  },
  {
    id: "linguagens",
    nome: "Linguagens",
    resumo: "Sintaxe, coleções e armadilhas.",
    paginas: ["c", "cpp", "java", "kotlin", "python", "typescript"],
  },
  {
    id: "planejamento",
    nome: "Planejamento",
    resumo: "Decidir o que fazer, antes do código.",
    paginas: ["requisitos", "processos", "ux"],
  },
  {
    id: "projeto",
    nome: "Projeto",
    resumo: "Decidir como vai ser por dentro.",
    paginas: ["arquitetura", "padroes", "apis", "modelagem"],
  },
  {
    id: "construcao",
    nome: "Construção",
    resumo: "Escrever o código.",
    paginas: [
      "codigo-limpo",
      "front-end",
      ["back-end", "spring", "fastapi", "flask"],
      ["banco-de-dados", "sql", "postgresql", "flyway"],
    ],
  },
  {
    id: "qualidade",
    nome: "Qualidade",
    resumo: "Saber se funciona e achar o que não funciona.",
    paginas: [
      ["testes", "pytest", "testcontainers"],
      "revisao",
      "depuracao",
      "seguranca",
    ],
  },
  {
    id: "entrega",
    nome: "Entrega e manutenção",
    resumo: "Publicar e manter no ar.",
    paginas: [
      "git",
      ["build", "make", "maven", "gradle"],
      "docker",
      "ci-cd",
      "monitoramento",
    ],
  },
].map(({ id, paginas, ...resto }) => ({
  id,
  ...resto,
  topicos: paginas.map((p) => {
    const [topico, ...ferramentas] = [p].flat().map((nome) => `${id}/${nome}`);
    return { id: topico, ferramentas };
  }),
}));

/** Endereços de antes da divisão em fases, para não quebrar favoritos. */
export const mudancas = Object.fromEntries(
  [
    ["back-end", "construcao", "spring fastapi flask postgresql flyway"],
    ["linguagens", "construcao", "sql"],
    ["testes", "qualidade", "pytest testcontainers"],
    ["build", "entrega", "docker make maven gradle"],
    ["versionamento", "entrega", "git"],
  ].flatMap(([de, para, nomes]) =>
    nomes.split(" ").map((n) => [`/${de}/${n}`, `${para}/${n}`]),
  ),
);
