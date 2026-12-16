/* Textos do Scale reconstruído (capítulos interativos). */
export type ScaleLabDictionary = ScaleLabB & ScaleLabC & ScaleLabD & {
  hero: {
    ariaLabel: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    invite: string;
    scrollHint: string;
    atoms: string[];
    token: string;
    chain: string[];
    message: string;
    team: string;
  };
  before: {
    ariaLabel: string;
    eyebrow: string;
    title: string;
    description: string;
    beforeLabel: string;
    afterLabel: string;
    button: string;
    cardTitle: string;
    cardBody: string;
    input: string;
    chain: string[];
    conclusion: string;
  };
  arch: {
    ariaLabel: string;
    eyebrow: string;
    title: string;
    description: string;
    layers: { name: string; hint: string }[];
    productLabel: string;
    chainLabel: string;
    usedIn: Record<string, string>;
    conclusion: string;
  };
  wow: {
    ariaLabel: string;
    eyebrow: string;
    title: string;
    description: string;
    controls: { accent: string; radius: string; space: string; type: string; motion: string; easing: string; reset: string; replay: string };
    easings: { ease: string; out: string; spring: string };
    ui: {
      nav: string[];
      pipeline: string;
      agent: string;
      cols: string[];
      leads: { name: string; co: string }[];
      chatIn: string;
      chatOut: string;
      cta: string;
      link: string;
      badge: string;
      toggle: string;
      agentName: string;
      online: string;
      running: string;
      inputPh: string;
    };
    contrastLabel: string;
    conclusion: string;
  };
};

export type ScaleLabD = {
  ops: {
    ariaLabel: string;
    eyebrow: string;
    title: string;
    description: string;
    flow: string[];
    flowNote: string;
    storyTitle: string;
    storyTree: string[];
    productTitle: string;
    sourceMessage: string;
    govTitle: string;
    govNext: string;
    govLast: string;
    dodTitle: string;
    dodHint: string;
    ready: string;
    debtTitle: string;
    debtColors: string;
    debtPrimitives: string;
    debtMessage: string;
  };
  result: {
    ariaLabel: string;
    eyebrow: string;
    title: string;
    areas: { name: string; body: string }[];
    conclusion: string;
    conclusionSub: string;
  };
};

export type ScaleLabC = {
  ai: {
    ariaLabel: string;
    eyebrow: string;
    title: string;
    description: string;
    promptLabel: string;
    promptPh: string;
    promptDefault: string;
    run: string;
    reset: string;
    status: { thinking: string; processing: string; complete: string };
    steps: { label: string; value: string }[];
    agentRole: string;
    agentName: string;
    action: string;
    insight: string;
    kitLabel: string;
    kit: string[];
    contextTitle: string;
    contextBody: string;
    without: string;
    with: string;
    withoutPrompt: string;
    withPrompt: string;
    withoutTags: string[];
    withTags: string[];
    conclusion: string;
  };
  growth: {
    ariaLabel: string;
    eyebrow: string;
    title: string;
    description: string;
    blocks: Record<"hero" | "cta" | "card" | "form" | "proof" | "badge", { label: string; options: string[] }>;
    lp: { badge: string; heroTitle: string; heroTitleB: string; heroBody: string; cta: string; ctaB: string; cards: { title: string; body: string }[]; formTitle: string; formName: string; formEmail: string; formPhone: string; formSubmit: string; proof: string; proofSource: string };
    reuseLabel: string;
    conclusion: string;
  };
};

export type ScaleLabB = {
  lab: {
    ariaLabel: string;
    eyebrow: string;
    title: string;
    description: string;
    tabs: { components: string; spacing: string; anatomy: string; clint: string };
    clintNote: string;
    categories: { actions: string; forms: string; navigation: string; feedback: string; data: string };
    aiNote: string;
    spacing: { title: string; body: string; hint: string; cardTitle: string; cardBody: string; cta: string; padding: string; conclusion: string };
    anatomy: { hint: string; parts: Record<"icon" | "label" | "padding" | "radius" | "type" | "focus", { name: string; token: string; note: string }>; button: string; conclusion: string };
  };
  a11y: {
    ariaLabel: string;
    eyebrow: string;
    title: string;
    description: string;
    realLabel: string;
    checkerLabel: string;
    fgLabel: string;
    bgLabel: string;
    sample: string;
    normal: string;
    large: string;
    pass: string;
    fail: string;
    message: string;
    note: string;
  };
};

export const scaleLab: ScaleLabDictionary = {
  ops: {
    ariaLabel: "Operando o sistema: Figma, Storybook, governança e dívida",
    eyebrow: "Operando o sistema",
    title: "Uma fonte da verdade entre Design e Engenharia.",
    description: "O mesmo componente sai do Figma, vira referência no Storybook e chega ao produto. E existem regras claras para mudar qualquer peça.",
    flow: ["Figma", "Tokens", "Component", "Storybook", "Engineering", "Product"],
    flowNote: "Colaboração entre design e desenvolvimento, não uma integração automatizada entre as ferramentas.",
    storyTitle: "Storybook",
    storyTree: ["Primary", "Secondary", "Ghost", "Loading", "Disabled"],
    productTitle: "No produto",
    sourceMessage: "O mesmo botão, documentado e em uso.",
    govTitle: "Governança: o ciclo de vida de um componente",
    govNext: "Próximo passo",
    govLast: "Fica só no changelog.",
    dodTitle: "Definition of Done",
    dodHint: "Marque os 6 critérios",
    ready: "PRONTO PARA SUBIR",
    debtTitle: "Dívida técnica só pode diminuir",
    debtColors: "Cores hardcoded",
    debtPrimitives: "Primitivas expostas",
    debtMessage: "Um Design System também é uma forma de deixar a inconsistência visível.",
  },
  result: {
    ariaLabel: "O que mudou",
    eyebrow: "Resultado",
    title: "O que mudou?",
    areas: [
      { name: "Design", body: "Menos decisões repetidas a cada página nova." },
      { name: "Engineering", body: "Uma referência compartilhada para implementar." },
      { name: "Growth", body: "Mais velocidade para criar campanhas e experimentos." },
      { name: "AI", body: "Mais contexto para gerar interfaces consistentes." },
      { name: "Product", body: "Uma linguagem visual comum." },
    ],
    conclusion: "Scale é mais do que uma biblioteca.",
    conclusionSub: "É uma linguagem compartilhada entre Design, Engenharia, Growth e Produto.",
  },
  ai: {
    ariaLabel: "Componentes e playground de IA",
    eyebrow: "IA no sistema",
    title: "A IA também precisa de componentes.",
    description: "Prompt, status, agente, ação e insight são peças do sistema, não telas soltas. Peça um agente e veja a interface se montar com elas.",
    promptLabel: "O que você quer construir?",
    promptPh: "Descreva o agente",
    promptDefault: "Crie um agente de IA de vendas",
    run: "Gerar",
    reset: "Recomeçar",
    status: { thinking: "Entendendo…", processing: "Configurando…", complete: "Pronto" },
    steps: [
      { label: "Tipo de agente", value: "Vendas" },
      { label: "Canal", value: "WhatsApp" },
      { label: "Objetivo", value: "Qualificação de leads" },
      { label: "Status", value: "Pronto" },
    ],
    agentRole: "Agente de vendas · WhatsApp",
    agentName: "Clara",
    action: "Publicar agente",
    insight: "Sugestão: conectar ao funil Vendas · Funil IA para mover leads qualificados.",
    kitLabel: "Componentes usados",
    kit: ["AI Prompt", "AI Status", "AI Response", "AI Agent", "AI Action", "Insight"],
    contextTitle: "IA precisa de contexto de design.",
    contextBody: "O mesmo pedido, com e sem o sistema. Sem tokens e componentes, cada geração inventa uma interface nova.",
    without: "Sem sistema",
    with: "Com sistema",
    withoutPrompt: "Crie uma landing page.",
    withPrompt: "Use os tokens e componentes do produto.",
    withoutTags: ["Cores diferentes", "Espaçamento diferente", "Componentes diferentes"],
    withTags: ["Mesmas cores", "Mesmo espaçamento", "Mesmos componentes", "Mesmo comportamento"],
    conclusion: "Com o sistema, a IA gera dentro das mesmas decisões.",
  },
  growth: {
    ariaLabel: "Growth: montador de campanha",
    eyebrow: "Growth",
    title: "Monte uma campanha.",
    description: "Escolha as peças e a landing page se monta com os componentes do sistema. Nada é desenhado do zero.",
    blocks: {
      hero: { label: "Hero", options: ["Centralizado", "Dividido"] },
      cta: { label: "CTA", options: ["Primário", "Contorno"] },
      card: { label: "Card", options: ["Benefícios", "Passos"] },
      form: { label: "Form", options: ["Compacto", "Completo"] },
      proof: { label: "Social proof", options: ["Mostrar", "Ocultar"] },
      badge: { label: "Badge", options: ["Novo", "Ao vivo"] },
    },
    lp: {
      badge: "Novo",
      heroTitle: "Seu WhatsApp vendendo com IA.",
      heroTitleB: "Atendimento que qualifica sozinho.",
      heroBody: "Agentes que respondem, qualificam e agendam, direto no CRM.",
      cta: "Quero participar",
      ctaB: "Ver como funciona",
      cards: [
        { title: "Responde na hora", body: "O agente atende 24h." },
        { title: "Qualifica", body: "Só chega lead pronto." },
        { title: "Agenda", body: "A reunião cai no CRM." },
      ],
      formTitle: "Garanta sua vaga",
      formName: "Nome",
      formEmail: "E-mail",
      formPhone: "WhatsApp",
      formSubmit: "Inscrever",
      proof: "1.680 inscrições em 4 dias",
      proofSource: "Resultado real da campanha WhatsApp Next",
    },
    reuseLabel: "Componentes reaproveitados",
    conclusion: "Componentes reutilizáveis transformam decisões de design em ativos de growth reutilizáveis.",
  },
  lab: {
    ariaLabel: "System Lab: componentes, espaçamento e anatomia",
    eyebrow: "System Lab",
    title: "Explore as peças do sistema.",
    description: "Componentes vivos em todos os estados, o espaçamento medido e a anatomia de um botão. Escolha uma aba.",
    tabs: { components: "Componentes", spacing: "Espaçamento", anatomy: "Anatomia", clint: "Clint real" },
    clintNote: "A paleta, a tipografia e os componentes reais da Clint em produção, a base que o Scale organiza.",
    categories: { actions: "Actions", forms: "Forms", navigation: "Navigation", feedback: "Feedback", data: "Data display" },
    aiNote: "Os componentes de IA têm um capítulo próprio, mais abaixo.",
    spacing: { title: "Uma escala, não um palpite.", body: "Cada distância vem da mesma escala de 4 em 4. Escolha um valor e veja onde ele aparece no card.", hint: "Escolha um token de espaço", cardTitle: "Agente de Pré-vendas", cardBody: "Qualifica leads no WhatsApp e agenda a reunião com o vendedor.", cta: "Criar agente", padding: "padding", conclusion: "O mesmo valor, nos mesmos lugares, em todas as telas." },
    anatomy: {
      hint: "Clique em uma parte para ver o token",
      button: "Criar agente",
      parts: {
        icon: { name: "Icon", token: "icon.size.md · 16px", note: "Tamanho fixo, alinhado ao centro da linha de texto." },
        label: { name: "Label", token: "button.primary.fg", note: "Texto sobre o accent: 6.28:1, passa AA." },
        padding: { name: "Padding", token: "space.4 · space.6", note: "16px na vertical, 24px na horizontal." },
        radius: { name: "Radius", token: "radius.full", note: "Pílula: o CTA principal sempre tem a mesma forma." },
        type: { name: "Typography", token: "font.label.md · 600", note: "Peso 600 para ação, nunca o mesmo do corpo de texto." },
        focus: { name: "Focus", token: "focus.ring · accent.text", note: "Anel visível no teclado, com espaço entre o botão e o anel." },
      },
      conclusion: "Um botão é um conjunto de decisões. O sistema guarda todas elas.",
    },
  },
  a11y: {
    ariaLabel: "Acessibilidade no sistema",
    eyebrow: "Acessibilidade",
    title: "Acessibilidade faz parte do sistema.",
    description: "O contraste é calculado a partir dos tokens, não conferido no fim. Estes são os pares reais do Scale.",
    realLabel: "Pares reais do sistema",
    checkerLabel: "Teste qualquer par",
    fgLabel: "Texto (foreground)",
    bgLabel: "Fundo (background)",
    sample: "Qualificar lead",
    normal: "Texto normal",
    large: "Texto grande",
    pass: "passa",
    fail: "reprova",
    message: "Cor da marca não é automaticamente cor de texto.",
    note: "Cálculo WCAG 2.x feito ao vivo: AA pede 4.5:1 para texto normal e 3:1 para texto grande; AAA pede 7:1.",
  },
  hero: {
    ariaLabel: "Apresentação do case Scale",
    eyebrow: "03 · Scale Design System · Clint",
    title: "SCALE",
    subtitle: "Um design system feito para escalar decisões de produto.",
    invite: "Explore o sistema. Mude. Construa com ele.",
    scrollHint: "Role para montar o sistema",
    atoms: ["COLOR", "TYPE", "SPACE", "RADIUS", "MOTION"],
    token: "TOKEN",
    chain: ["BUTTON", "CARD", "PAGE", "PRODUCT"],
    message: "Toda interface começa com uma decisão.",
    team: "Time: 2 product designers.",
  },
  before: {
    ariaLabel: "Antes e depois do sistema",
    eyebrow: "O problema",
    title: "Antes do sistema",
    description: "Cada página nova trazia o seu próprio botão, o seu card e o seu input. Pequenas diferenças de cor, raio, padding e tipografia que somadas viram retrabalho.",
    beforeLabel: "Antes",
    afterLabel: "Depois",
    button: "Criar agente",
    cardTitle: "Novo lead",
    cardBody: "Chegou pelo WhatsApp",
    input: "E-mail de trabalho",
    chain: ["TOKENS", "COMPONENTS", "PATTERNS", "PRODUCT"],
    conclusion: "Depois do sistema, as mesmas peças nascem das mesmas decisões.",
  },
  arch: {
    ariaLabel: "Arquitetura de tokens",
    eyebrow: "Arquitetura de tokens",
    title: "Decisão, regra, sistema, produto.",
    description: "Primitivos guardam o valor. Semânticos dizem para que ele serve. Os de componente aplicam na peça. Clique em um token e siga a decisão até o produto.",
    layers: [
      { name: "Primitive", hint: "valor bruto" },
      { name: "Semantic", hint: "intenção de uso" },
      { name: "Component", hint: "aplicado na peça" },
    ],
    productLabel: "Interface Clint",
    chainLabel: "Caminho da decisão",
    usedIn: {
      "button.primary.bg": "Fundo do botão Criar agente",
      "button.primary.fg": "Texto do botão Criar agente",
      "link.fg": "Link Ver conversa",
      "card.bg": "Fundo do card de lead",
      "caption.fg": "Legenda do card",
    },
    conclusion: "Trocar o tema é mudar uma camada, não caçar hex no código.",
  },
  wow: {
    ariaLabel: "Playground de tokens: o sistema é a interface",
    eyebrow: "Mude o sistema",
    title: "O sistema é a interface.",
    description: "Mude um token e veja a interface inteira responder: botões, badges, links, cards, navegação e conversa.",
    controls: { accent: "accent.solid", radius: "radius", space: "space (base)", type: "type scale", motion: "motion.duration", easing: "motion.easing", reset: "Restaurar", replay: "Ver o movimento" },
    easings: { ease: "Ease", out: "Ease out", spring: "Spring" },
    ui: {
      nav: ["Negócios", "Conversas", "Agentes", "Relatórios"],
      pipeline: "Vendas · Funil IA",
      agent: "Agente de IA",
      cols: ["Qualificação", "Follow-up", "Ganho"],
      leads: [
        { name: "Ana Beatriz", co: "Studio Lumi" },
        { name: "Carlos Mendes", co: "Nexo Digital" },
        { name: "Juliana Prado", co: "Vertical 360" },
      ],
      chatIn: "Oi, quero saber como funciona.",
      chatOut: "Claro! Posso te mostrar em 2 minutos?",
      cta: "Criar agente",
      link: "Ver conversa",
      badge: "novo",
      toggle: "Qualificação automática",
      agentName: "Clara",
      online: "online",
      running: "Rodando automaticamente",
      inputPh: "Digite uma mensagem…",
    },
    contrastLabel: "fg.default / accent.solid",
    conclusion: "Um token. Muitas decisões.",
  },
};
