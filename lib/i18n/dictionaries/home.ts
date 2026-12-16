export type HomeDictionary = {
  common: {
    backToPortfolio: string;
    backToPortfolioAria: string;
    skipToContent: string;
  };
  header: {
    navLinks: { impact: string; cases: string; blog: string; contact: string };
    logoAria: string;
    navAriaDesktop: string;
    navAriaMobile: string;
    menuOpenAria: string;
    menuCloseAria: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    ctaCases: string;
    ctaJourneyShort: string;
    ctaJourneyFull: string;
    ctaContact: string;
    ctaResume: string;
  };
  resultsList: {
    items: { metric: string; title: string; desc: string }[];
    detailsAriaPrefix: string;
    caseLink: string;
    hint: string;
    hintTouch: string;
  };
  companies: {
    eyebrow: string;
    title: string;
    items: { name: string }[];
  };
  impact: {
    eyebrow: string;
    title: string;
    description: string;
    pillars: { title: string; desc: string }[];
  };
  metrics: {
    eyebrow: string;
    title: string;
    items: { label: string; suffix?: string; context?: string }[];
    caseLink: string;
  };
  cases: {
    eyebrow: string;
    title: string;
    ariaPrefix: string;
    more: string;
    less: string;
    moreTitle: string;
    labels: { role: string; challenge: string; result: string; delivery: string; roleValue: string };
    items: {
      project: string;
      company: string;
      specialty: string;
      body: string;
      imageAlt?: string;
        // Só quando o cargo no projeto foi outro
        role?: string;
      stats: [string, string, string];
    }[];
  };
  aiProcess: {
    eyebrow: string;
    title: string;
    message: string;
    legendAi: string;
    legendMe: string;
    steps: { title: string; body: string }[];
    proofTitle: string;
    proofs: { case: string; body: string }[];
  };
  process: {
    eyebrow: string;
    title: string;
    intro: string;
    stepLabel: string;
    steps: { title: string; body: string; example?: string }[];
  };
  expertiseStack: {
    eyebrow: string;
    title: string;
    items: { title: string }[];
  };
  journey: {
    eyebrow: string;
    title: string;
    roles: {
      company: string;
      role: string;
      period: string;
      highlight: string;
    }[];
  };
  stack: {
    eyebrow: string;
    title: string;
  };
  testimonials: {
    eyebrow: string;
    titleLine1: string;
    titleLine2: string;
    prevAria: string;
    nextAria: string;
    dotAriaPrefix: string;
    navAriaLabel: string;
    items: {
      id: string;
      name: string;
      role: string;
      company?: string;
      photo: string;
      quote: string;
    }[];
  };
  blog: {
    eyebrow: string;
    title: string;
    descriptionPrefix: string;
    descriptionSuffix: string;
    viewAllLabel: string;
    readArticleLabel: string;
    prevAria: string;
    nextAria: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    availability: string;
    startConversation: string;
    downloadResume: string;
    modal: {
      description: string;
      scheduleCta: string;
    };
  };
  footer: {
    tagline: string;
    linkedinAria: string;
    behanceAria: string;
    mediumAria: string;
  };
  floatingActions: {
    scheduleLabel: string;
    resumeLabel: string;
    groupAria: string;
  };
};

export const home: HomeDictionary = {
  common: {
    backToPortfolio: "Portfólio",
    backToPortfolioAria: "Ir ao portfólio de Jhon Camilo Rios",
    skipToContent: "Pular para o conteúdo",
  },
  header: {
    navLinks: { impact: "Impacto", cases: "Cases", blog: "Blog", contact: "Contato" },
    logoAria: "Voltar ao início do portfólio de Jhon Camilo Rios",
    navAriaDesktop: "Navegação principal",
    navAriaMobile: "Navegação mobile",
    menuOpenAria: "Abrir menu",
    menuCloseAria: "Fechar menu",
  },
  hero: {
    eyebrow: "Senior Product Designer · UX, Growth & AI",
    title: "Desenho produtos que as pessoas entendem e que o negócio consegue medir.",
    subtitle: "10 anos unindo pesquisa, interface, dados e IA para transformar problemas complexos em experiências simples.",
    ctaCases: "Ver projetos",
    ctaContact: "Entrar em contato",
    ctaResume: "Currículo",
    ctaJourneyShort: "Trajetória",
    ctaJourneyFull: "Conhecer Minha Trajetória",
  },
  resultsList: {
    detailsAriaPrefix: "Ver detalhes",
    hint: "Clique para ver o contexto",
    hintTouch: "Toque para ver o contexto",
    caseLink: "Ver o case",
    items: [
      {
        metric: "+22%",
        title: "Vendas online em 3 meses",
        desc: "Binamik Xpert: redesenhei o e-commerce com IA que monta roteiros de turismo sem conflito de horário. Nos 3 meses seguintes ao lançamento, as vendas online de uma agência de turismo cresceram 22%.",
      },
      {
        metric: "−46%",
        title: "Tempo das tarefas da equipe",
        desc: "Binamik Orb: o mapa de vagas mostra a capacidade de cada horário numa só tela. Em teste de usabilidade com 8 agentes de turismo, o tempo médio das tarefas caiu 46%.",
      },
      {
        metric: "7s → 18s",
        title: "Engajamento médio no WhatsApp Next",
        desc: "Identidade, blog, landing page e anúncios conectados numa mesma jornada. O tempo médio de engajamento passou de 7 para 18 segundos, segundo o analytics.",
      },
    ],
  },
  companies: {
    eyebrow: "Atuação",
    title: "Disciplinas do dia a dia.",
    items: [
      { name: "Produto" },
      { name: "Pesquisa" },
      { name: "Design Systems" },
      { name: "Prototipagem" },
      { name: "Automação com IA" },
      { name: "UX Writing" },
    ],
  },
  impact: {
    eyebrow: "Impacto & Negócios",
    title: "Design como motor de crescimento.",
    description:
      "O trabalho combina estratégia de produto de ponta, sistemas visuais robustos e execução técnica detalhada para transformar problemas ambiciosos em jornadas de produto extremamente limpas, mensuráveis e escaláveis.",
    pillars: [
      {
        title: "Growth",
        desc: "Arquitetura orientada por dados de conversão. Construção de loops de engajamento baseados em testes A/B estruturados e leitura analítica do funil para escalar canais de tração.",
      },
      {
        title: "AI",
        desc: "Agentes de IA integrados a fluxos de atendimento e vendas, qualificando leads e automatizando tarefas repetitivas sem perder o contexto da conversa.",
      },
      {
        title: "CRO",
        desc: "Eliminação sistemática de atritos em checkouts e funis de aquisição. Redesenho de jornadas guiado por testes e dados reais de comportamento, não por opinião.",
      },
      {
        title: "SaaS",
        desc: "Desenvolvimento de Design Systems e ecossistemas consistentes de alta fidelidade. Estruturas pensadas para sustentar escalabilidade técnica e uso diário intenso.",
      },
    ],
  },
  metrics: {
    eyebrow: "Em números",
    title: "Cada número tem um case por trás.",
    caseLink: "Ver o case",
    items: [
      { label: "Construindo produtos digitais", suffix: " anos", context: "Pesquisa, interface, dados e IA" },
      { label: "Problemas pós-venda", context: "Binamik · 3 meses após o lançamento" },
      { label: "Páginas no ar no novo site da Clint", context: "Site Clint 2026 · do Figma ao código" },
    ],
  },
  cases: {
    eyebrow: "Cases",
    title: "Do problema ao resultado, em quatro projetos.",
    ariaPrefix: "Ver case",
    more: "Ver mais 3 projetos",
    less: "Mostrar menos",
    moreTitle: "Outros projetos, contados em artigo",
    labels: { role: "Papel", challenge: "Desafio", result: "Resultado", delivery: "Entrega", roleValue: "Senior Product Designer" },
    items: [
      {
        project: "Clint Acquire",
        company: "Clint",
        specialty: "CRO · PRODUCT · UX",
        body: "Reorganizar narrativa, hierarquia de valor e pontos de decisão para aumentar clareza em jornadas de aquisição.",
        stats: ["da demanda", "conversão", "conversas"],
      },
      {
        project: "Clint Intelligence",
        company: "Clint",
        specialty: "AI · UX · PRODUCT",
        body: "Desenhar fluxos onde modelos, automações e feedback humano trabalham sem transformar complexidade técnica em carga cognitiva.",
        stats: ["qualificação", "pós 5º contato", "papéis de IA"],
      },
      {
        project: "Clint Scale",
        company: "Clint",
        specialty: "DESIGN SYSTEM · GROWTH · AI",
        body: "Criar padrões visuais e operacionais que aceleram experimentos sem comprometer consistência ou qualidade percebida.",
        stats: ["mais rápido", "menos tokens", "componentes"],
      },
      {
        project: "WhatsApp Next",
        company: "Clint",
        specialty: "GROWTH · CONTENT · LEAD GENERATION",
        body: "Transformar mudanças técnicas do WhatsApp em identidade, blog, landing page e captação conectados na mesma jornada.",
        imageAlt: "Landing page do WhatsApp Next com o formulário de inscrição na live",
        stats: ["engajamento médio", "inscrições em 4 dias", "conversão da LP"],
      },
      {
        project: "Servientrega",
        company: "Projeto conceitual",
        specialty: "UI · AI · MOTION · CREATIVE TECHNOLOGY",
        body: "Transformar a jornada de uma encomenda em narrativa interativa, com scroll, WebGL e direção de arte apoiada por IA.",
        imageAlt: "Hero do Servientrega com o entregador e o título Cada entrega carrega uma história",
        stats: ["etapas", "cena WebGL", "idiomas"],
      },
      {
        project: "Binamik Xpert & Orb",
        company: "Binamik",
        role: "UX/UI Designer",
        specialty: "UX RESEARCH · AI · DESIGN SYSTEM",
        body: "Desenhar o e-commerce com IA que monta roteiros de turismo sem conflito de horário e a plataforma que organiza a operação por trás da venda.",
        imageAlt: "Loja do Binamik Xpert com passeios de Bonito e o resumo do roteiro organizado por dia",
        stats: ["vendas online", "pós-venda", "tempo de tarefa"],
      },
      {
        project: "Site Clint 2026",
        company: "Clint",
        specialty: "UX · UI · DESIGN SYSTEM · MOTION",
        body: "Refazer o site da Clint para vender IA a quem desconfia de IA, do objetivo e da jornada ao código publicado.",
        imageAlt: "Home do novo site da Clint com a barra de pedido para a IA",
        stats: ["páginas no ar", "decisões registradas", "rodadas mobile"],
      },
    ],
  },
  aiProcess: {
    eyebrow: "IA no meu processo",
    title: "A IA amplia, a decisão é minha.",
    message: "A IA amplia minha capacidade de explorar possibilidades, criar alternativas e acelerar a prototipagem. Eu dou o direcional, envio as referências e faço o refinamento. A IA não substitui o processo de design: curadoria, direção e validação continuam sendo minhas.",
    legendAi: "Eu direciono, IA acelera",
    legendMe: "Eu decido",
    steps: [
      { title: "Research", body: "Eu defino as perguntas; a IA acelera a síntese de entrevistas e a leitura de dados." },
      { title: "Exploration", body: "Eu envio as referências; a IA abre mais caminhos em menos tempo." },
      { title: "Ideation", body: "A partir do meu direcional, variações de conceito, copy e estrutura." },
      { title: "Generation", body: "Imagens e rascunhos gerados com as minhas referências, depois refinados por mim." },
      { title: "Curation", body: "Escolho o que faz sentido para o usuário e o negócio." },
      { title: "Art Direction", body: "Defino linguagem visual, tom e consistência." },
      { title: "Prototype", body: "Eu desenho o fluxo; a IA ajuda a deixar o protótipo navegável mais rápido." },
      { title: "Build", body: "Do protótipo para código real, com revisão e refinamento meus." },
      { title: "Test", body: "Testo com pessoas e dados reais." },
      { title: "Product", body: "O que vai para o ar tem critério, não só velocidade." },
    ],
    proofTitle: "Onde isso aparece nos cases",
    proofs: [
      { case: "Servientrega", body: "Direção de arte apoiada por IA em uma experiência com scroll e WebGL." },
      { case: "Binamik Xpert & Orb", body: "Um e-commerce com IA que monta o roteiro sem conflito de horário." },
      { case: "Site Clint 2026", body: "Um site que mostra agentes de IA funcionando para quem desconfia deles." },
    ],
  },
  process: {
    eyebrow: "Como eu trabalho",
    title: "Do contexto ao impacto medido.",
    stepLabel: "Passo",
    intro: "Um processo simples, que se adapta ao tamanho do problema. O que não muda: entender antes de desenhar e medir depois de entregar.",
    steps: [
      { title: "Understand", body: "Usuário, negócio e contexto. Antes de abrir o Figma, olho dados de funil, gravações de sessão e converso com quem usa e com quem vende. O objetivo é entender onde a experiência trava." },
      { title: "Define", body: "Problema, oportunidade e hipótese. Transformo o que aprendi em uma frase testável: o que vamos mudar, o que esperamos que aconteça e como vamos medir." },
      { title: "Explore", body: "Arquitetura, fluxos e protótipos. Desenho a jornada inteira antes das telas e uso IA para explorar mais alternativas em menos tempo.", example: "Servientrega: a jornada da encomenda organizada em 6 etapas." },
      { title: "Validate", body: "Testes, dados e feedback. Protótipos vão para teste com usuários e experimentos A/B. A decisão vem do comportamento, não da opinião mais alta na sala.", example: "Binamik: teste de usabilidade com 8 agentes de turismo." },
      { title: "Build", body: "UI, design system e desenvolvimento. Tokens, componentes e documentação para o time construir rápido e consistente. Quando faz sentido, eu mesmo levo para código.", example: "Site Clint 2026: design system e código, sem time de desenvolvimento." },
      { title: "Measure", body: "Métricas, comportamento e impacto. Depois de entregar, acompanho os números e o comportamento real. O que aprendo vira o ponto de partida do próximo ciclo.", example: "WhatsApp Next: 25% de conversão na landing page." },
    ],
  },
  expertiseStack: {
    eyebrow: "Frentes de atuação",
    title: "Um designer, várias camadas de produto.",
    items: [
      { title: "Descoberta & pesquisa" },
      { title: "Arquitetura de informação" },
      { title: "UI & design visual" },
      { title: "Design systems" },
      { title: "Growth & CRO" },
      { title: "IA aplicada a produto" },
      { title: "Prototipagem" },
      { title: "Testes com usuários" },
      { title: "Dados & métricas" },
      { title: "Automação de fluxos" },
      { title: "Handoff para engenharia" },
      { title: "Comunicação com stakeholders" },
    ],
  },
  journey: {
    eyebrow: "Trajetória",
    title: "Dez anos transformando produtos em crescimento.",
    roles: [
      {
        company: "Clint · CRM & Plataforma de Vendas",
        role: "Senior Product Designer · Growth",
        period: "2025 - Atual",
        highlight:
          "Criação de +15 produtos digitais e diagnósticos com IA para geração de demanda e qualificação de leads.",
      },
      {
        company: "e-Saúde Marketing",
        role: "UI Designer",
        period: "2023 - 2024",
        highlight:
          "Interfaces responsivas para sites e e-mail marketing, com +15% na taxa de conversão de leads.",
      },
      {
        company: "Binamik Tecnologia",
        role: "UX/UI Designer",
        period: "2023",
        highlight:
          "Gestão de Design Systems e UX Research, com +20% na taxa de abertura de campanhas.",
      },
      {
        company: "Bonitour Viagens e Turismo",
        role: "Web Designer",
        period: "2017 - 2023",
        highlight:
          "Rebranding completo e automação de marketing, com +40% no reconhecimento de marca.",
      },
      {
        company: "Telemark Spain",
        role: "Web Designer Gráfico",
        period: "2015 - 2016",
        highlight:
          "Sites para LATAM e Espanha com design culturalmente adaptado e colaboração internacional.",
      },
    ],
  },
  stack: {
    eyebrow: "Stack & Ferramentas",
    title: "Do discovery ao handoff, com IA acelerando cada etapa.",
  },
  testimonials: {
    eyebrow: "Recomendações · LinkedIn",
    titleLine1: "Quem já construiu",
    titleLine2: "comigo.",
    prevAria: "Anterior",
    nextAria: "Próxima",
    dotAriaPrefix: "Recomendação de",
    navAriaLabel: "Navegar entre recomendações",
    items: [
      {
        id: "juan",
        name: "Juan José H. Ramirez",
        role: "Senior Experience Designer",
        company: "Thoughtworks",
        photo: "/testimonials/juan.jpg",
        quote:
          "Profissional dedicado e criativo que demonstrou estar sempre atualizado em tendências e metodologias de design, contribuindo nos projetos com pensamento crítico.",
      },
      {
        id: "camila",
        name: "Camila Meneghetti",
        role: "Senior Product Manager",
        photo: "/testimonials/camila.jpg",
        quote:
          "Sempre interessado em compreender as motivações do usuário e como elas se conectam aos objetivos de negócio. Transita muito bem entre produto, design e tecnologia.",
      },
      {
        id: "marcos",
        name: "Marcos Gabriel Moreira",
        role: "Product Designer",
        photo: "/testimonials/marcos.jpg",
        quote:
          "Combina rigor técnico com um olhar clínico para criar peças de alto impacto, integrando IA ao workflow sem abrir mão da excelência estética. Eleva o nível de qualquer equipe.",
      },
      {
        id: "felippe",
        name: "Felippe Yann Machado",
        role: "RevOps & AI Integration",
        photo: "/testimonials/felippe.jpg",
        quote:
          "O designer mais versátil com quem já trabalhei. Usa ferramentas diversas para chegar a um produto final conciso, comunicativo e refinado.",
      },
      {
        id: "maria",
        name: "Maria Augusta Larré Lemos",
        role: "Analista de Inteligência de Mercado",
        photo: "/testimonials/maria.jpg",
        quote:
          "Eu delegava as demandas de UX/UI do briefing ao handoff, e ele sempre entregou com autonomia, técnica e senso de dono.",
      },
      {
        id: "isaque",
        name: "Isaque Fontinele",
        role: "Android Specialist",
        photo: "/testimonials/isaque.jpg",
        quote:
          "O Camilo é um profissional incrível. Faz produções audiovisuais fantásticas e pode desenhar interfaces para sistemas de fácil usabilidade pro usuário. Muito agradável de se trabalhar, traz leveza pro ambiente.",
      },
      {
        id: "luisa",
        name: "Luisa Oliveira",
        role: "Software Engineer",
        company: "TotalPass",
        photo: "/testimonials/luisa.jpg",
        quote:
          "Trabalhamos no mesmo time, eu como desenvolvedora e ele como designer. Sempre comprometido, criativo e colaborativo, entregava materiais de qualidade com rapidez e cuidado. Um parceiro confiável que trazia leveza para o dia a dia.",
      },
    ],
  },
  blog: {
    eyebrow: "Blog",
    title: "Textos sobre Product Design, IA e Growth.",
    descriptionPrefix: "",
    descriptionSuffix: "artigos sobre produto, UX, dados e IA. Arraste ou use as setas para navegar.",
    viewAllLabel: "Ver todos no blog",
    readArticleLabel: "Ler artigo",
    prevAria: "Artigos anteriores",
    nextAria: "Próximos artigos",
  },
  contact: {
    eyebrow: "Contato",
    title: "Vamos desenhar o próximo salto do produto.",
    availability: "Disponível para modelo híbrido ou remoto · Florianópolis, SC",
    startConversation: "Iniciar conversa",
    downloadResume: "Baixar currículo",
    modal: {
      description:
        "Escolha um horário na agenda para conversarmos sobre o seu produto, desafio ou oportunidade de crescimento.",
      scheduleCta: "Agendar conversa",
    },
  },
  footer: {
    tagline: "Produtos digitais construídos para gerar crescimento.",
    linkedinAria: "LinkedIn de Jhon Camilo Rios",
    behanceAria: "Behance de Jhon Camilo Rios",
    mediumAria: "Medium de Jhon Camilo Rios",
  },
  floatingActions: {
    scheduleLabel: "Agendar reunião",
    resumeLabel: "Currículo",
    groupAria: "Ações rápidas",
  },
};
