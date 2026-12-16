// Regra editorial deste case: nada de travessão. Números confirmados pelo autor (resultado do
// projeto, com o papel dele explícito); o diagrama do roteiro é um exemplo ilustrativo.

const pt = {
  nav: { label: "Binamik · Xpert & Orb" },
  chapters: {
    navLabel: "Capítulos do case",
    items: [
      { id: "problema", label: "Problema" },
      { id: "pesquisa", label: "Pesquisa" },
      { id: "xpert", label: "Xpert" },
      { id: "alerta", label: "Alerta de idade" },
      { id: "orb", label: "Orb" },
      { id: "sistema", label: "Design system" },
      { id: "plataforma", label: "Plataforma" },
      { id: "resultado", label: "Resultado" },
    ],
  },
  roleTags: { mine: "Meu papel", joint: "Em conjunto com o time", project: "Resultado do projeto" },
  video: { pause: "Pausar vídeo", play: "Tocar vídeo" },
  hero: {
    ariaLabel: "Apresentação do case Binamik",
    eyebrow: "Case · Binamik · 2023",
    title: "A IA que impede o viajante de perder o passeio.",
    subtitle:
      "Xpert e Orb, da Binamik: o e-commerce que monta roteiros sem conflito de horário e a plataforma que organiza a operação por trás dele.",
    stats: [
      { value: 22, prefix: "+", suffix: "%", label: "nas vendas online de uma agência de turismo", context: "nos 3 meses seguintes ao lançamento" },
      { value: 30, prefix: "−", suffix: "%", label: "em problemas pós-venda", context: "nos 3 meses seguintes ao lançamento" },
      { value: 46, prefix: "−", suffix: "%", label: "no tempo das tarefas no mapa de vagas", context: "em teste com 8 agentes de turismo" },
    ],
    meta: [
      { label: "Meu papel", value: "UX/UI Designer no time de design liderado por Juan H. Ramirez" },
      { label: "O que fiz", value: "Pesquisa com usuários, arquitetura da informação, protótipos, UI, testes com usuários, design system e design de marca" },
      { label: "Produtos", value: "Binamik Xpert (e-commerce com IA) e Binamik Orb (SaaS B2B de gestão)" },
    ],
    heroAlt: "Binamik Orb no desktop e no celular, com o mapa de vagas e a lista de experiências",
    scrollHint: "Ver a história",
  },
  problem: {
    ariaLabel: "O problema",
    eyebrow: "01 · O problema",
    title: "Um passeio perdido não volta.",
    body1:
      "Bonito vive de experiências com hora marcada: flutuação, cachoeira, gruta. Se um passeio atrasa, o próximo se perde. A Bonitour, com 30 anos de mercado e mais de 1 milhão de clientes, criou em 2017 o Roteiro Fácil, uma IA que organiza o roteiro pela duração de cada atividade e pelo tempo de deslocamento entre elas.",
    body2:
      "Eu conhecia esse problema por dentro: trabalhei na Bonitour de 2017 a 2023. Na Binamik, essa IA virou produto. Nasceu o Xpert, para vender a empresas de turismo e a pessoas que querem oferecer experiências na própria cidade.",
    facts: [
      { value: "30 anos", label: "de mercado da Bonitour" },
      { value: "+1 milhão", label: "de clientes atendidos" },
      { value: "2017", label: "nasce o Roteiro Fácil" },
    ],
    challengeTitle: "O desafio era duplo",
    challenges: ["Refazer o e-commerce em que o viajante monta e compra o roteiro.", "Criar a plataforma para quem vende: a operação, as reservas e as finanças."],
  },
  research: {
    ariaLabel: "Pesquisa",
    eyebrow: "02 · Pesquisa",
    title: "Por que as pessoas desistiam antes de comprar?",
    description:
      "Fizemos entrevistas com viajantes e agentes de turismo, avaliação heurística, leitura de tickets de suporte, mapas de calor no Hotjar e funis no Google Analytics.",
    methods: ["Entrevistas", "Avaliação heurística", "Tickets de suporte", "Hotjar", "Google Analytics", "Card sorting"],
    groups: [
      { title: "Viajantes", items: ["Desconfiavam do preço.", "Tinham dificuldade para adicionar experiências.", "Se confundiam com o resumo.", "Não entendiam as datas das experiências já adicionadas."] },
      { title: "Agentes de turismo", items: ["Almoço e transporte ficavam escondidos no preço.", "Restrições de peso e altura não apareciam.", "A idade mínima era a principal causa de reclamação e troca de roteiro."] },
    ],
    compareAlt: "Comparação entre o Roteiro Fácil, de 2017, e o novo Xpert",
    compareCaption: "Do Roteiro Fácil (2017) ao Xpert: a mesma inteligência, agora com o roteiro visível e editável.",
    boardAlt: "Quadro de card sorting com a organização das informações da plataforma",
    boardCaption: "Card sorting para organizar o que o viajante precisa ver antes de decidir.",
  },
  xpert: {
    ariaLabel: "O coração do Xpert",
    eyebrow: "03 · O coração do Xpert",
    title: "O roteiro se arruma sozinho a cada passeio.",
    description:
      "Cada experiência adicionada reorganiza o roteiro em tempo real: duração, deslocamento e ordem por dia e horário. Os cards mostram restrições e o que está incluído, e o preço aparece detalhado.",
    figureAlt: "Exemplo ilustrativo: três passeios entram no roteiro, um conflito de horário aparece e o Xpert reorganiza tudo em dois dias.",
    figureCaption: "Exemplo ilustrativo de como o Xpert resolve um conflito de horário.",
    testsTitle: "O que os testes de usabilidade mudaram",
    tests: ["Alertas mais claros, no ponto em que a decisão acontece.", "Uma linha do tempo mais fácil de ler.", "Opções de salvar, compartilhar e limpar o roteiro, pedidas nas entrevistas."],
    storeAlt: "Loja do Xpert com a lista de experiências e o roteiro montado ao lado",
    cardsAlt: "Cards de experiências com restrições, serviços incluídos e alertas",
    alert: {
      eyebrow: "04 · Uma criança fora do passeio",
      title: "Avisar antes do erro, não depois da compra.",
      body: "Muitos pais compravam atividades com idade mínima sem perceber. A resposta foi avisar em 4 momentos, sempre em amarelo, com a mesma linguagem.",
      steps: ["No card da experiência", "Ao adicionar ao roteiro", "No resumo do roteiro", "Na confirmação da compra"],
      badge: "Idade mínima: 8 anos",
    },
  },
  orb: {
    ariaLabel: "Binamik Orb",
    eyebrow: "05 · Orb",
    title: "A operação por trás da venda.",
    intro: "Esta é a parte que ficou comigo: o mapa de vagas, as reservas e as faturas.",
    mapTitle: "Mapa de vagas",
    mapBody:
      "A capacidade de cada horário numa só tela, branco para livre e roxo para reservado, com linhas que se abrem para mostrar os detalhes sem perder o contexto.",
    mapStat: { value: 46, prefix: "−", suffix: "%", label: "no tempo médio das tarefas", context: "em teste de usabilidade com 8 agentes de turismo" },
    mapAlt: "Mapa de vagas do Orb mostrando a ocupação de cada horário e uma linha expandida com detalhes",
    items: [
      { title: "Reservas", body: "Cada reserva ganha um código único que junta cliente, produtos e pagamento, para o suporte encontrar tudo na hora." },
      { title: "Faturas", body: "Vendas, pagamentos parciais e dívidas num painel, com detalhamento por método de pagamento, impostos e taxas, e cada fatura ligada à reserva de origem." },
    ],
    tablesAlt: "Telas de reservas e faturas do Orb",
  },
  system: {
    ariaLabel: "Design system",
    eyebrow: "06 · Design system",
    title: "Um sistema para dois produtos.",
    body:
      "Os dois produtos precisavam falar a mesma língua. Montei e mantive o design system no Figma, com tokens, auto-layout e grids para desktop, tablet e celular. Todos os componentes criados foram padronizados e publicados no Storybook, e o mesmo componente passou a servir o e-commerce, o backoffice e o Orb.",
    points: [
      { title: "Figma", body: "Tokens de cor, tipografia e espaçamento, com auto-layout e grids responsivos." },
      { title: "Storybook", body: "Todos os componentes criados, padronizados e documentados para o time de desenvolvimento." },
      { title: "Handoff", body: "Menos tempo entre design e código, porque a peça já existia nos dois lados." },
    ],
    imageAlt: "Loja white-label do Xpert em diferentes telas, construída com o mesmo design system",
  },
  platform: {
    ariaLabel: "De produto a plataforma",
    eyebrow: "07 · Plataforma",
    title: "De produto a plataforma.",
    description: "Para os parceiros, o backoffice virou o lugar de vender.",
    items: [
      { title: "Loja white-label sem código", body: "Cores, logo, idiomas (português, inglês e espanhol), Google Analytics, Pixel e WhatsApp." },
      { title: "Experiências por status", body: "Com uma trava que impede desativar uma experiência que ainda está em roteiros ativos." },
      { title: "Roteirização ajustável", body: "Controles simples para ajustar a IA, com prévia em tempo real." },
    ],
    images: [
      { src: "backoffice-dashboard", alt: "Dashboard do backoffice com tráfego, abandono de carrinho e experiências mais vendidas" },
      { src: "backoffice-experiencias", alt: "Gestão de experiências do backoffice organizada por status" },
      { src: "backoffice-roteirizacao", alt: "Configuração da roteirização do Xpert com controles simples" },
    ],
    flowsAlt: "Mapa das áreas do backoffice e do e-commerce",
  },
  results: {
    ariaLabel: "Resultado",
    eyebrow: "08 · Resultado",
    title: "O que mudou.",
    cards: [
      { kind: "growth", value: 22, prefix: "+", suffix: "%", label: "nas vendas online de uma agência de turismo", context: "nos 3 meses seguintes ao lançamento", before: "antes", after: "depois" },
      { kind: "tickets", value: 30, prefix: "−", suffix: "%", label: "em problemas pós-venda", context: "nos 3 meses seguintes ao lançamento" },
      { kind: "timer", value: 46, prefix: "−", suffix: "%", label: "no tempo médio das tarefas", context: "no mapa de vagas, em teste com 8 agentes", before: "antes", after: "depois" },
      { kind: "system", label: "Handoff mais rápido", context: "todos os componentes padronizados e publicados no Storybook", grid: "Storybook" },
    ],
  },
  learning: {
    ariaLabel: "Aprendizado",
    eyebrow: "O que aprendi",
    title: "Num produto com IA, o design não está no algoritmo.",
    body: "Está em fazer a pessoa confiar no que ele decide: mostrar o porquê, avisar antes do erro e deixar a decisão final com quem compra.",
  },
  nextCase: {
    eyebrow: "Próximo case",
    title: "Site Clint 2026",
    description: "Vender IA para quem desconfia de IA: do objetivo e da jornada ao código publicado.",
  },
};

export type BinamikDictionary = typeof pt;

export const binamik: BinamikDictionary = pt;
