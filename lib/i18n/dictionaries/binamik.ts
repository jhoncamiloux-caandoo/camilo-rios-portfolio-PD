import type { Locale } from "@/lib/i18n/types";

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
    eyebrow: "Ver outro case",
    title: "01 · Acquire: projetando a jornada de aquisição da Clint.",
    description: "CRO e Product Design transformando pontos de contato em conversão.",
  },
};

export type BinamikDictionary = typeof pt;

const en: BinamikDictionary = {
  nav: { label: "Binamik · Xpert & Orb" },
  chapters: {
    navLabel: "Case chapters",
    items: [
      { id: "problema", label: "Problem" },
      { id: "pesquisa", label: "Research" },
      { id: "xpert", label: "Xpert" },
      { id: "alerta", label: "Age alert" },
      { id: "orb", label: "Orb" },
      { id: "sistema", label: "Design system" },
      { id: "plataforma", label: "Platform" },
      { id: "resultado", label: "Results" },
    ],
  },
  roleTags: { mine: "My role", joint: "Together with the team", project: "Project result" },
  video: { pause: "Pause video", play: "Play video" },
  hero: {
    ariaLabel: "Binamik case introduction",
    eyebrow: "Case · Binamik · 2023",
    title: "The AI that keeps travelers from missing their tours.",
    subtitle:
      "Binamik's Xpert and Orb: the e-commerce that builds itineraries with no schedule conflicts and the platform that runs the operation behind it.",
    stats: [
      { value: 22, prefix: "+", suffix: "%", label: "in online sales for a travel agency", context: "in the 3 months after launch" },
      { value: 30, prefix: "−", suffix: "%", label: "in post-sale issues", context: "in the 3 months after launch" },
      { value: 46, prefix: "−", suffix: "%", label: "in task time on the availability map", context: "in a test with 8 travel agents" },
    ],
    meta: [
      { label: "My role", value: "UX/UI Designer on the design team led by Juan H. Ramirez" },
      { label: "What I did", value: "User research, information architecture, prototypes, UI, user testing, design system and brand design" },
      { label: "Products", value: "Binamik Xpert (AI e-commerce) and Binamik Orb (B2B management SaaS)" },
    ],
    heroAlt: "Binamik Orb on desktop and mobile, with the availability map and the experience list",
    scrollHint: "See the story",
  },
  problem: {
    ariaLabel: "The problem",
    eyebrow: "01 · The problem",
    title: "A missed tour doesn't come back.",
    body1:
      "Bonito, in Brazil, runs on scheduled experiences: river floating, waterfalls, caves. If one tour runs late, the next one is lost. Bonitour, with 30 years in the market and more than 1 million customers, created Roteiro Fácil in 2017, an AI that arranges the itinerary by each activity's duration and the travel time between them.",
    body2:
      "I knew this problem from the inside: I worked at Bonitour from 2017 to 2023. At Binamik, that AI became a product. Xpert was born, sold to tourism companies and to people who want to offer experiences in their own city.",
    facts: [
      { value: "30 years", label: "of Bonitour in the market" },
      { value: "1M+", label: "customers served" },
      { value: "2017", label: "Roteiro Fácil is born" },
    ],
    challengeTitle: "The challenge was twofold",
    challenges: ["Rebuild the e-commerce where travelers build and buy their itinerary.", "Create the platform for sellers: operations, bookings and finances."],
  },
  research: {
    ariaLabel: "Research",
    eyebrow: "02 · Research",
    title: "Why did people give up before buying?",
    description:
      "We ran interviews with travelers and travel agents, a heuristic evaluation, a review of support tickets, Hotjar heatmaps and Google Analytics funnels.",
    methods: ["Interviews", "Heuristic evaluation", "Support tickets", "Hotjar", "Google Analytics", "Card sorting"],
    groups: [
      { title: "Travelers", items: ["Didn't trust the price.", "Struggled to add experiences.", "Got confused by the summary.", "Didn't understand the dates of experiences already added."] },
      { title: "Travel agents", items: ["Lunch and transport were hidden in the price.", "Weight and height restrictions didn't show.", "Minimum age was the top cause of complaints and itinerary changes."] },
    ],
    compareAlt: "Comparison between Roteiro Fácil, from 2017, and the new Xpert",
    compareCaption: "From Roteiro Fácil (2017) to Xpert: the same intelligence, now with a visible, editable itinerary.",
    boardAlt: "Card sorting board organizing the platform's information",
    boardCaption: "Card sorting to organize what travelers need to see before deciding.",
  },
  xpert: {
    ariaLabel: "The heart of Xpert",
    eyebrow: "03 · The heart of Xpert",
    title: "The itinerary rearranges itself with every tour.",
    description:
      "Every experience added reorganizes the itinerary in real time: duration, travel time and order by day and hour. Cards show restrictions and what's included, and the price is itemized.",
    figureAlt: "Illustrative example: three tours enter the itinerary, a schedule conflict appears and Xpert rearranges everything across two days.",
    figureCaption: "Illustrative example of how Xpert resolves a schedule conflict.",
    testsTitle: "What usability testing changed",
    tests: ["Clearer alerts, right where the decision happens.", "An easier-to-read timeline.", "Options to save, share and clear the itinerary, requested in interviews."],
    storeAlt: "Xpert store with the experience list and the itinerary built alongside",
    cardsAlt: "Experience cards with restrictions, included services and alerts",
    alert: {
      eyebrow: "04 · A child left out of the tour",
      title: "Warn before the mistake, not after the purchase.",
      body: "Many parents bought activities with a minimum age without noticing. The answer was to warn at 4 moments, always in yellow, with the same language.",
      steps: ["On the experience card", "When adding to the itinerary", "In the itinerary summary", "At purchase confirmation"],
      badge: "Minimum age: 8",
    },
  },
  orb: {
    ariaLabel: "Binamik Orb",
    eyebrow: "05 · Orb",
    title: "The operation behind the sale.",
    intro: "This is the part I owned: the availability map, bookings and invoices.",
    mapTitle: "Availability map",
    mapBody:
      "The capacity of every time slot on a single screen, white for available and purple for booked, with rows that expand to show details without losing context.",
    mapStat: { value: 46, prefix: "−", suffix: "%", label: "in average task time", context: "in a usability test with 8 travel agents" },
    mapAlt: "Orb availability map showing each time slot's occupancy and an expanded row with details",
    items: [
      { title: "Bookings", body: "Every booking gets a unique code that ties together customer, products and payment, so support finds everything instantly." },
      { title: "Invoices", body: "Sales, partial payments and debts in one dashboard, broken down by payment method, taxes and fees, with each invoice linked to its booking." },
    ],
    tablesAlt: "Orb booking and invoice screens",
  },
  system: {
    ariaLabel: "Design system",
    eyebrow: "06 · Design system",
    title: "One system for two products.",
    body:
      "Both products had to speak the same language. I built and maintained the design system in Figma, with tokens, auto-layout and grids for desktop, tablet and mobile. Every component we created was standardized and published in Storybook, and the same component came to serve the e-commerce, the back office and Orb.",
    points: [
      { title: "Figma", body: "Color, typography and spacing tokens, with auto-layout and responsive grids." },
      { title: "Storybook", body: "Every component created, standardized and documented for the development team." },
      { title: "Handoff", body: "Less time between design and code, because the piece already existed on both sides." },
    ],
    imageAlt: "Xpert white-label store across screens, built with the same design system",
  },
  platform: {
    ariaLabel: "From product to platform",
    eyebrow: "07 · Platform",
    title: "From product to platform.",
    description: "For partners, the back office became the place to sell.",
    items: [
      { title: "No-code white-label store", body: "Colors, logo, languages (Portuguese, English and Spanish), Google Analytics, Pixel and WhatsApp." },
      { title: "Experiences by status", body: "With a safeguard that prevents deactivating an experience still in active itineraries." },
      { title: "Adjustable itinerary engine", body: "Simple controls to tune the AI, with a real-time preview." },
    ],
    images: [
      { src: "backoffice-dashboard", alt: "Back office dashboard with traffic, cart abandonment and best-selling experiences" },
      { src: "backoffice-experiencias", alt: "Back office experience management organized by status" },
      { src: "backoffice-roteirizacao", alt: "Xpert itinerary engine settings with simple controls" },
    ],
    flowsAlt: "Map of the back office and e-commerce areas",
  },
  results: {
    ariaLabel: "Results",
    eyebrow: "08 · Results",
    title: "What changed.",
    cards: [
      { kind: "growth", value: 22, prefix: "+", suffix: "%", label: "in online sales for a travel agency", context: "in the 3 months after launch", before: "before", after: "after" },
      { kind: "tickets", value: 30, prefix: "−", suffix: "%", label: "in post-sale issues", context: "in the 3 months after launch" },
      { kind: "timer", value: 46, prefix: "−", suffix: "%", label: "in average task time", context: "on the availability map, tested with 8 agents", before: "before", after: "after" },
      { kind: "system", label: "Faster handoff", context: "every component standardized and published in Storybook", grid: "Storybook" },
    ],
  },
  learning: {
    ariaLabel: "Learning",
    eyebrow: "What I learned",
    title: "In an AI product, design isn't in the algorithm.",
    body: "It's in making people trust what it decides: showing why, warning before the mistake and leaving the final decision to the buyer.",
  },
  nextCase: {
    eyebrow: "See another case",
    title: "01 · Acquire: designing Clint's acquisition journey.",
    description: "CRO and Product Design turning touchpoints into conversion.",
  },
};

const es: BinamikDictionary = {
  nav: { label: "Binamik · Xpert & Orb" },
  chapters: {
    navLabel: "Capítulos del caso",
    items: [
      { id: "problema", label: "Problema" },
      { id: "pesquisa", label: "Investigación" },
      { id: "xpert", label: "Xpert" },
      { id: "alerta", label: "Alerta de edad" },
      { id: "orb", label: "Orb" },
      { id: "sistema", label: "Design system" },
      { id: "plataforma", label: "Plataforma" },
      { id: "resultado", label: "Resultado" },
    ],
  },
  roleTags: { mine: "Mi rol", joint: "En conjunto con el equipo", project: "Resultado del proyecto" },
  video: { pause: "Pausar video", play: "Reproducir video" },
  hero: {
    ariaLabel: "Presentación del caso Binamik",
    eyebrow: "Caso · Binamik · 2023",
    title: "La IA que evita que el viajero pierda su paseo.",
    subtitle:
      "Xpert y Orb, de Binamik: el e-commerce que arma itinerarios sin conflictos de horario y la plataforma que organiza la operación detrás de él.",
    stats: [
      { value: 22, prefix: "+", suffix: "%", label: "en ventas online de una agencia de turismo", context: "en los 3 meses siguientes al lanzamiento" },
      { value: 30, prefix: "−", suffix: "%", label: "en problemas posventa", context: "en los 3 meses siguientes al lanzamiento" },
      { value: 46, prefix: "−", suffix: "%", label: "en el tiempo de las tareas en el mapa de cupos", context: "en prueba con 8 agentes de turismo" },
    ],
    meta: [
      { label: "Mi rol", value: "UX/UI Designer en el equipo de diseño liderado por Juan H. Ramirez" },
      { label: "Qué hice", value: "Investigación con usuarios, arquitectura de información, prototipos, UI, pruebas con usuarios, design system y diseño de marca" },
      { label: "Productos", value: "Binamik Xpert (e-commerce con IA) y Binamik Orb (SaaS B2B de gestión)" },
    ],
    heroAlt: "Binamik Orb en desktop y en el celular, con el mapa de cupos y la lista de experiencias",
    scrollHint: "Ver la historia",
  },
  problem: {
    ariaLabel: "El problema",
    eyebrow: "01 · El problema",
    title: "Un paseo perdido no vuelve.",
    body1:
      "Bonito, en Brasil, vive de experiencias con hora marcada: flotación, cascadas, grutas. Si un paseo se atrasa, el siguiente se pierde. Bonitour, con 30 años en el mercado y más de 1 millón de clientes, creó en 2017 Roteiro Fácil, una IA que organiza el itinerario según la duración de cada actividad y el tiempo de traslado entre ellas.",
    body2:
      "Conocía este problema desde adentro: trabajé en Bonitour de 2017 a 2023. En Binamik, esa IA se volvió producto. Nació Xpert, para vender a empresas de turismo y a personas que quieren ofrecer experiencias en su propia ciudad.",
    facts: [
      { value: "30 años", label: "de Bonitour en el mercado" },
      { value: "+1 millón", label: "de clientes atendidos" },
      { value: "2017", label: "nace Roteiro Fácil" },
    ],
    challengeTitle: "El desafío era doble",
    challenges: ["Rehacer el e-commerce donde el viajero arma y compra su itinerario.", "Crear la plataforma para quien vende: la operación, las reservas y las finanzas."],
  },
  research: {
    ariaLabel: "Investigación",
    eyebrow: "02 · Investigación",
    title: "¿Por qué la gente abandonaba antes de comprar?",
    description:
      "Hicimos entrevistas con viajeros y agentes de turismo, evaluación heurística, lectura de tickets de soporte, mapas de calor en Hotjar y embudos en Google Analytics.",
    methods: ["Entrevistas", "Evaluación heurística", "Tickets de soporte", "Hotjar", "Google Analytics", "Card sorting"],
    groups: [
      { title: "Viajeros", items: ["Desconfiaban del precio.", "Tenían dificultad para agregar experiencias.", "Se confundían con el resumen.", "No entendían las fechas de las experiencias ya agregadas."] },
      { title: "Agentes de turismo", items: ["Almuerzo y transporte quedaban escondidos en el precio.", "Las restricciones de peso y altura no aparecían.", "La edad mínima era la principal causa de reclamos y cambios de itinerario."] },
    ],
    compareAlt: "Comparación entre Roteiro Fácil, de 2017, y el nuevo Xpert",
    compareCaption: "De Roteiro Fácil (2017) a Xpert: la misma inteligencia, ahora con el itinerario visible y editable.",
    boardAlt: "Tablero de card sorting con la organización de la información de la plataforma",
    boardCaption: "Card sorting para organizar lo que el viajero necesita ver antes de decidir.",
  },
  xpert: {
    ariaLabel: "El corazón de Xpert",
    eyebrow: "03 · El corazón de Xpert",
    title: "El itinerario se ordena solo con cada paseo.",
    description:
      "Cada experiencia agregada reorganiza el itinerario en tiempo real: duración, traslado y orden por día y horario. Las tarjetas muestran restricciones y lo que está incluido, y el precio aparece detallado.",
    figureAlt: "Ejemplo ilustrativo: tres paseos entran al itinerario, aparece un conflicto de horario y Xpert reorganiza todo en dos días.",
    figureCaption: "Ejemplo ilustrativo de cómo Xpert resuelve un conflicto de horario.",
    testsTitle: "Lo que cambiaron las pruebas de usabilidad",
    tests: ["Alertas más claras, en el punto donde ocurre la decisión.", "Una línea de tiempo más fácil de leer.", "Opciones para guardar, compartir y limpiar el itinerario, pedidas en las entrevistas."],
    storeAlt: "Tienda de Xpert con la lista de experiencias y el itinerario armado al lado",
    cardsAlt: "Tarjetas de experiencias con restricciones, servicios incluidos y alertas",
    alert: {
      eyebrow: "04 · Un niño fuera del paseo",
      title: "Avisar antes del error, no después de la compra.",
      body: "Muchos padres compraban actividades con edad mínima sin darse cuenta. La respuesta fue avisar en 4 momentos, siempre en amarillo, con el mismo lenguaje.",
      steps: ["En la tarjeta de la experiencia", "Al agregar al itinerario", "En el resumen del itinerario", "En la confirmación de compra"],
      badge: "Edad mínima: 8 años",
    },
  },
  orb: {
    ariaLabel: "Binamik Orb",
    eyebrow: "05 · Orb",
    title: "La operación detrás de la venta.",
    intro: "Esta es la parte que quedó conmigo: el mapa de cupos, las reservas y las facturas.",
    mapTitle: "Mapa de cupos",
    mapBody:
      "La capacidad de cada horario en una sola pantalla, blanco para libre y violeta para reservado, con filas que se abren para mostrar los detalles sin perder el contexto.",
    mapStat: { value: 46, prefix: "−", suffix: "%", label: "en el tiempo promedio de las tareas", context: "en prueba de usabilidad con 8 agentes de turismo" },
    mapAlt: "Mapa de cupos de Orb mostrando la ocupación de cada horario y una fila expandida con detalles",
    items: [
      { title: "Reservas", body: "Cada reserva recibe un código único que reúne cliente, productos y pago, para que soporte encuentre todo al instante." },
      { title: "Facturas", body: "Ventas, pagos parciales y deudas en un panel, con detalle por método de pago, impuestos y tasas, y cada factura vinculada a su reserva de origen." },
    ],
    tablesAlt: "Pantallas de reservas y facturas de Orb",
  },
  system: {
    ariaLabel: "Design system",
    eyebrow: "06 · Design system",
    title: "Un sistema para dos productos.",
    body:
      "Los dos productos tenían que hablar el mismo idioma. Armé y mantuve el design system en Figma, con tokens, auto-layout y grids para desktop, tablet y celular. Todos los componentes creados se estandarizaron y publicaron en Storybook, y el mismo componente pasó a servir al e-commerce, al backoffice y a Orb.",
    points: [
      { title: "Figma", body: "Tokens de color, tipografía y espaciado, con auto-layout y grids responsivos." },
      { title: "Storybook", body: "Todos los componentes creados, estandarizados y documentados para el equipo de desarrollo." },
      { title: "Handoff", body: "Menos tiempo entre diseño y código, porque la pieza ya existía en los dos lados." },
    ],
    imageAlt: "Tienda white-label de Xpert en distintas pantallas, construida con el mismo design system",
  },
  platform: {
    ariaLabel: "De producto a plataforma",
    eyebrow: "07 · Plataforma",
    title: "De producto a plataforma.",
    description: "Para los socios, el backoffice se volvió el lugar para vender.",
    items: [
      { title: "Tienda white-label sin código", body: "Colores, logo, idiomas (portugués, inglés y español), Google Analytics, Pixel y WhatsApp." },
      { title: "Experiencias por estado", body: "Con un bloqueo que impide desactivar una experiencia que todavía está en itinerarios activos." },
      { title: "Itinerarios ajustables", body: "Controles simples para ajustar la IA, con vista previa en tiempo real." },
    ],
    images: [
      { src: "backoffice-dashboard", alt: "Dashboard del backoffice con tráfico, abandono de carrito y experiencias más vendidas" },
      { src: "backoffice-experiencias", alt: "Gestión de experiencias del backoffice organizada por estado" },
      { src: "backoffice-roteirizacao", alt: "Configuración de itinerarios de Xpert con controles simples" },
    ],
    flowsAlt: "Mapa de las áreas del backoffice y del e-commerce",
  },
  results: {
    ariaLabel: "Resultado",
    eyebrow: "08 · Resultado",
    title: "Lo que cambió.",
    cards: [
      { kind: "growth", value: 22, prefix: "+", suffix: "%", label: "en ventas online de una agencia de turismo", context: "en los 3 meses siguientes al lanzamiento", before: "antes", after: "después" },
      { kind: "tickets", value: 30, prefix: "−", suffix: "%", label: "en problemas posventa", context: "en los 3 meses siguientes al lanzamiento" },
      { kind: "timer", value: 46, prefix: "−", suffix: "%", label: "en el tiempo promedio de las tareas", context: "en el mapa de cupos, con 8 agentes", before: "antes", after: "después" },
      { kind: "system", label: "Handoff más rápido", context: "todos los componentes estandarizados y publicados en Storybook", grid: "Storybook" },
    ],
  },
  learning: {
    ariaLabel: "Aprendizaje",
    eyebrow: "Lo que aprendí",
    title: "En un producto con IA, el diseño no está en el algoritmo.",
    body: "Está en lograr que la persona confíe en lo que decide: mostrar el porqué, avisar antes del error y dejar la decisión final a quien compra.",
  },
  nextCase: {
    eyebrow: "Ver otro caso",
    title: "01 · Acquire: diseñando el recorrido de adquisición de Clint.",
    description: "CRO y Product Design convirtiendo puntos de contacto en conversión.",
  },
};

export const binamik: Record<Locale, BinamikDictionary> = { pt, en, es };
