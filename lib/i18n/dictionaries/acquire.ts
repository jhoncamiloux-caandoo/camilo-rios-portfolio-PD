export type AcquireDictionary = {
  ch01: {
    sectionAriaLabel: string;
    eyebrow: string;
    headingSegments: { text: string; highlight: boolean }[];
    headingAriaLabel: string;
    paragraph: string;
    ctaLabel: string;
    metrics: { value: number; suffix?: string; label: string }[];
    imageAlt: string;
    scrollLabel: string;
  };
  ch02: {
    sectionAriaLabel: string;
    eyebrow: string;
    title: string;
    paragraph: string;
    funnel: { value: number; prefix?: string; suffix?: string; decimals?: number; label: string }[];
    footnote: string;
    title2: string;
    paragraph2: string;
  };
  ch03: {
    sectionAriaLabel: string;
    eyebrow: string;
    title: string;
    paragraph: string;
    facts: { label: string; value: string; span?: boolean }[];
  };
  ch04: {
    sectionAriaLabel: string;
    eyebrow: string;
    title: string;
    intro: string;
    frictions: string[];
    flowNodes: string[];
  };
  ch05: {
    sectionAriaLabel: string;
    eyebrow: string;
    title: string;
    paragraph: string;
    questions: string[];
    steps: { title: string; description: string }[];
  };
  ch06: {
    sectionAriaLabel: string;
    eyebrow: string;
    title: string;
    paragraph: string;
    insights: { n: string; title: string; description: string }[];
  };
  ch07: {
    sectionAriaLabel: string;
    eyebrow: string;
    title: string;
    paragraph: string;
    flowNodes: string[];
    pillars: { title: string; description: string }[];
  };
  ownership: {
    sectionAriaLabel: string;
    eyebrow: string;
    title: string;
    description: string;
    steps: { tag: string; title: string; body: string }[];
    videoTitle: string;
    videoCaption: string;
  };
  ch08: {
    sectionAriaLabel: string;
    eyebrow: string;
    title: string;
    paragraph: string;
    sections: { name: string; decision: string; hypothesis: string }[];
    hypothesisLabel: string;
    sketchFocusSuffix: string;
    closing: string;
  };
  ch09: {
    sectionAriaLabel: string;
    eyebrow: string;
    title: string;
    paragraph: string;
    quote: string;
    journey: { label: string; cta: boolean }[];
    journeyCaption: string;
    closing: string;
  };
  ch10: {
    sectionAriaLabel: string;
    eyebrow: string;
    title: string;
    paragraph: string;
    chatHeaderTitle: string;
    chatHeaderStatus: string;
    chat: { from: "bot" | "user"; text: string }[];
    scheduleTitle: string;
    scheduleSubtitle: string;
    scheduleCta: string;
    chatCaption: string;
    qualifiersLabel: string;
    qualifiers: { label: string; value: string }[];
    pipeline: string[];
    resultParagraph: string;
    screenshotAlt: string;
    screenshotCaption: string;
  };
  ch11: {
    sectionAriaLabel: string;
    eyebrow: string;
    title: string;
    paragraph: string;
    gaCardTitle: string;
    gaCardTag: string;
    gaCardCaption: string;
    clarityCardTitle: string;
    clarityCardTag: string;
    clarityCardCaption: string;
    insights: { tool: string; finding: string }[];
    cycle: string[];
    newHypothesisLabel: string;
    closing: string;
  };
  ch12: {
    sectionAriaLabel: string;
    eyebrow: string;
    title: string;
    bigNumberCaption: string;
    barLabelLeft: string;
    barLabelRight: string;
    paragraph: string;
    ctaLabel: string;
  };
  nextCase: { eyebrow: string; title: string; description: string };
};

export const acquire: AcquireDictionary = {
  ch01: {
    sectionAriaLabel: "Apresentação do case Acquire",
    eyebrow: "01 · Acquire",
    headingSegments: [
      { text: "Como um único produto digital concentrou ", highlight: false },
      { text: "79% da demanda", highlight: true },
      { text: " da operação comercial.", highlight: false },
    ],
    headingAriaLabel:
      "Como um único produto digital concentrou 79% da demanda da operação comercial.",
    paragraph:
      "Mais do que criar uma landing page, o objetivo foi desenhar uma experiência capaz de transformar tráfego pago em conversas qualificadas.",
    ctaLabel: "Ver o processo",
    metrics: [
      { value: 37, suffix: "%", label: "Conversão" },
      { value: 10722, label: "Conversas" },
      { value: 79, suffix: "%", label: "da demanda" },
    ],
    imageAlt: "Landing Page Clint: Agente de IA para Vendas no WhatsApp",
    scrollLabel: "Scroll",
  },
  ch02: {
    sectionAriaLabel: "Impacto do projeto",
    eyebrow: "Antes do processo",
    title: "O impacto vem antes do processo.",
    paragraph:
      "Estes números não são o objetivo do case, são a consequência de decisões de Product Design que estão detalhadas a seguir.",
    funnel: [
      { value: 28967, label: "cliques nas campanhas de mídia paga" },
      { value: 10722, label: "conversas iniciadas pelo WhatsApp" },
      { value: 37, suffix: "%", label: "de taxa de conversão" },
      { value: 1.27, prefix: "R$ ", decimals: 2, label: "por conversa iniciada" },
      { value: 79, suffix: "%", label: "de toda a demanda da operação" },
    ],
    footnote:
      "Medido via Google Analytics e Meta Ads em um mês de uma campanha específica de IA no WhatsApp. Números acompanhados semanalmente pelo gestor de tráfego e revisados mensalmente em reunião real com tráfego pago, dados e os designers.",
    title2: "Esses resultados não surgiram por acaso.",
    paragraph2: "A seguir, o processo que os tornou possíveis.",
  },
  ch03: {
    sectionAriaLabel: "Contexto do projeto",
    eyebrow: "Contexto",
    title: "Traduzindo tecnologia em compreensão.",
    paragraph:
      "A Clint atua na interseção entre CRM, vendas, marketing, automação e aquisição. Nesse contexto, a experiência digital precisa fazer mais do que apresentar funcionalidades: ela precisa ajudar o usuário a entender valor, reconhecer relevância e avançar para a próxima ação.",
    facts: [
      { label: "Cliente", value: "Clint" },
      { label: "Área", value: "CRM / Vendas / Growth" },
      { label: "Papel", value: "Senior Product Designer" },
      { label: "Foco", value: "Produto · UX · CRO · Growth" },
      { label: "Time", value: "2 product designers", span: true },
    ],
  },
  ch04: {
    sectionAriaLabel: "O problema",
    eyebrow: "Problema",
    title:
      "Quando a proposta de valor não é clara, cada etapa do funil precisa trabalhar mais.",
    intro: "A leitura inicial do funil apontava quatro fricções, confirmadas depois no discovery:",
    frictions: [
      "Excesso de informação antes de qualquer benefício",
      "Baixa clareza da proposta de valor nos primeiros segundos",
      "Hierarquia visual pouco orientada à decisão",
      "CTA distante do contexto que gera confiança",
    ],
    flowNodes: ["Tráfego", "Landing", "Compreensão", "Confiança", "Ação", "Conversão"],
  },
  ch05: {
    sectionAriaLabel: "Discovery",
    eyebrow: "Discovery",
    title: "Toda decisão começou antes do Figma.",
    paragraph:
      "Antes de desenhar qualquer interface, os dois product designers do time levantaram o contexto do produto, do mercado e das pessoas. As respostas definiram toda a arquitetura da experiência.",
    questions: [
      "O que impede alguém de clicar?",
      "O que gera confiança?",
      "Quais informações realmente influenciam a decisão?",
      "Em que momento convidar o usuário para conversar?",
    ],
    steps: [
      { title: "ICP e equipe comercial", description: "Entrevistas para entender objeções reais ouvidas todos os dias na venda." },
      { title: "Benchmark de mercado", description: "Referências de concorrentes e categorias adjacentes para identificar padrões de confiança." },
      { title: "Google Analytics", description: "Dados de comportamento das campanhas existentes: origens, quedas e gargalos do funil." },
      { title: "Microsoft Clarity", description: "Sessões gravadas e heatmaps revelando como as pessoas realmente navegavam na página." },
      { title: "Hipóteses", description: "Cada insight virou uma hipótese clara, mensurável e revisável." },
    ],
  },
  ch06: {
    sectionAriaLabel: "Insights",
    eyebrow: "Insight",
    title: "Três princípios guiaram cada decisão a partir daqui.",
    paragraph:
      "As entrevistas com o time comercial, os heatmaps e os dados de campanha do discovery convergiram para três princípios.",
    insights: [
      { n: "01", title: "Clareza", description: "O usuário precisa entender rapidamente o valor antes de decidir." },
      { n: "02", title: "Hierarquia", description: "O conteúdo precisa acompanhar a ordem mental da decisão, não a ordem técnica do produto." },
      { n: "03", title: "Conversão", description: "O CTA precisa aparecer como consequência da informação, não como interrupção." },
    ],
  },
  ch07: {
    sectionAriaLabel: "Estratégia",
    eyebrow: "Estratégia",
    title: "Projetando uma jornada de conversão, não uma lista de seções.",
    paragraph:
      "Cada seção da Landing Page foi construída para responder uma objeção específica, na ordem em que ela normalmente surge na cabeça de quem decide.",
    flowNodes: ["Aquisição", "Proposta de valor", "Prova", "Qualificação", "Conversão"],
    pillars: [
      { title: "Reduzir esforço cognitivo", description: "Hierarquia visual clara e UX Writing direto: cada dobra comunica uma única ideia." },
      { title: "Aumentar confiança", description: "Prova social e demonstração visual posicionadas antes de cada pedido de ação." },
      { title: "Incentivar ação", description: "CTAs presentes ao longo de toda a jornada, sempre após um momento de convencimento." },
    ],
  },
  ownership: {
    sectionAriaLabel: "O que eu entreguei",
    eyebrow: "Entrega ponta a ponta",
    title: "Do agente de IA ao vídeo da página, o fluxo inteiro passou por mim.",
    description: "O case não foi só o layout. Eu desenhei e conectei cada peça que o lead encontra, do primeiro clique à conversa com o agente.",
    steps: [
      { tag: "01 · IA", title: "Agente de IA", body: "Desenhei o comportamento do agente que recebe o lead vindo da página: perguntas de qualificação, tom e quando passar para o time." },
      { tag: "02 · Página", title: "Landing page", body: "Estrutura, copy visual e componentes da LP, pensados para levar o visitante até a conversa com o agente." },
      { tag: "03 · Vídeo", title: "Vídeos da LP", body: "Editei os vídeos que aparecem na página, do corte ao ritmo, para explicar o produto em poucos segundos." },
      { tag: "04 · Motion", title: "Animações", body: "Criei as animações da LP, que mostram o produto funcionando em vez de só descrever." },
    ],
    videoTitle: "Vídeo da landing page, editado por mim",
    videoCaption: "Vídeo usado na landing page · edição: Jhon Camilo Rios",
  },
  ch08: {
    sectionAriaLabel: "Construção da experiência",
    eyebrow: "Construção",
    title: "Cada elemento existe por um motivo.",
    paragraph:
      "Os três pilares da estratégia se traduziram dobra a dobra. Nenhum componente foi inserido apenas por estética: cada uma responde a uma objeção específica da jornada.",
    sections: [
      {
        name: "Hero",
        decision:
          "Apresentar primeiro o benefício, não a tecnologia. A headline comunica o resultado que o vendedor quer: fechar mais vendas.",
        hypothesis:
          "Simplificar a Hero e apresentar primeiro o benefício ajudaria mais usuários a entender a proposta de valor em poucos segundos.",
      },
      {
        name: "Benefícios",
        decision:
          "Transformar funcionalidades em resultados percebidos. Nada de jargão técnico: cada benefício descreve um ganho concreto na operação.",
        hypothesis:
          "Resultados percebidos reduzem a carga cognitiva mais do que listas de recursos.",
      },
      {
        name: "Demonstração",
        decision:
          "Mostrar a IA conversando de verdade numa simulação de chat, em vez de explicar em texto como ela funciona.",
        hypothesis:
          "Uma demonstração visual reduziria a carga cognitiva mais do que uma explicação textual.",
      },
      {
        name: "Provas",
        decision:
          "Prova social específica: depoimentos com contexto de negócio, números reais e nomes reais.",
        hypothesis: "Provas sociais específicas aumentariam a percepção de credibilidade.",
      },
      {
        name: "Autoridade",
        decision:
          "Elementos de credibilidade posicionados antes do CTA final: parceiros, resultados e presença de mercado.",
        hypothesis: "Credibilidade percebida reduz o risco da decisão e destrava a ação.",
      },
    ],
    hypothesisLabel: "Hipótese de design",
    sketchFocusSuffix: "em foco",
    closing:
      "Faltava uma última decisão, a que mais pesou no resultado final: o que acontece depois que a confiança já foi construída.",
  },
  ch09: {
    sectionAriaLabel: "A decisão do CTA",
    eyebrow: "Decisão do CTA",
    title: "Reduzindo atrito para aumentar conversões.",
    paragraph:
      "A decisão que mais pesou foi substituir formulários tradicionais por conversas imediatas no WhatsApp. Os botões foram distribuídos estrategicamente ao longo da página, aparecendo sempre após momentos de maior confiança.",
    quote:
      "O usuário nunca precisa procurar um canal de contato. O próximo passo está sempre disponível.",
    journey: [
      { label: "Hero", cta: false },
      { label: "CTA WhatsApp", cta: true },
      { label: "Benefícios", cta: false },
      { label: "CTA WhatsApp", cta: true },
      { label: "Prova Social", cta: false },
      { label: "CTA WhatsApp", cta: true },
      { label: "Autoridade", cta: false },
      { label: "CTA Final", cta: true },
    ],
    journeyCaption: "Cada botão aparece exatamente após um momento de redução de objeções.",
    closing:
      "O clique no WhatsApp era só o início. O que acontecia na conversa em seguida decidia se o lead avançava ou parava por ali.",
  },
  ch10: {
    sectionAriaLabel: "Fluxo conversacional Typebot",
    eyebrow: "Depois do clique",
    title: "A experiência continuava depois do clique.",
    paragraph:
      "O clique não encerrava a jornada. Ele iniciava uma nova etapa: um agente de IA no Typebot conversava com o lead como um SDR, qualificava por perfil, faturamento e necessidade, e enviava a conversa direto para o vendedor certo dentro do CRM.",
    chatHeaderTitle: "Fluxo de qualificação",
    chatHeaderStatus: "Typebot · ativo",
    chat: [
      { from: "bot", text: "Olá! Que bom ter você aqui. Para direcionar ao vendedor certo, qual é o segmento do seu negócio?" },
      { from: "user", text: "Tenho uma clínica odontológica." },
      { from: "bot", text: "Perfeito! E qual o faturamento mensal aproximado da clínica?" },
      { from: "user", text: "Entre R$ 50 mil e R$ 100 mil." },
      { from: "bot", text: "Ótimo. Você busca uma solução para agora ou está pesquisando para o futuro?" },
      { from: "user", text: "Preciso resolver isso o quanto antes." },
      { from: "bot", text: "Entendido! Vou te conectar com o vendedor ideal. Escolha o melhor horário na agenda abaixo." },
    ],
    scheduleTitle: "Agendar reunião",
    scheduleSubtitle: "Calendly · horários do vendedor",
    scheduleCta: "Ver agenda",
    chatCaption: "Exemplo representativo do fluxo real de qualificação.",
    qualifiersLabel: "O que o fluxo identifica em tempo real",
    qualifiers: [
      { label: "Perfil", value: "Saúde · Odontologia" },
      { label: "Faturamento", value: "R$ 50k a R$ 100k / mês" },
      { label: "Necessidade", value: "Resolver o quanto antes" },
      { label: "Vendedor", value: "Definido automaticamente pelo perfil" },
    ],
    pipeline: ["Typebot (SDR de IA)", "Calendly", "Vendedor certo", "CRM"],
    resultParagraph:
      "O resultado: menos atrito para o usuário e oportunidades muito mais qualificadas chegando ao time comercial.",
    screenshotAlt: "Editor visual do Typebot com o fluxo real de qualificação e roteamento por vendedor",
    screenshotCaption:
      "O fluxo real construído no editor visual do Typebot: cada bloco é uma decisão de qualificação ou roteamento para o vendedor certo.",
  },
  ch11: {
    sectionAriaLabel: "Otimização contínua",
    eyebrow: "Otimização contínua",
    title: "O lançamento foi apenas o começo.",
    paragraph:
      "A conversa qualificava o lead; a página em si nunca ficou pronta. Evoluiu continuamente com base em comportamento real dos usuários.",
    gaCardTitle: "Google Analytics",
    gaCardTag: "Conversão",
    gaCardCaption: "Evolução da taxa de conversão ao longo das iterações",
    clarityCardTitle: "Microsoft Clarity",
    clarityCardTag: "Heatmap",
    clarityCardCaption: "Zonas de atenção e cliques mapeadas em sessões reais",
    insights: [
      { tool: "Microsoft Clarity", finding: "Sessões gravadas e heatmaps revelaram padrões de comportamento e pontos de hesitação." },
      { tool: "Google Analytics", finding: "Funis de aquisição mostraram os gargalos reais da jornada, dobra a dobra." },
      { tool: "Iterações guiadas por dados", finding: "Ajustes de copy, reposicionamento de elementos e mudanças de hierarquia visual, sempre a partir de uma hipótese." },
    ],
    cycle: ["Observação", "Hipótese", "Implementação", "Mensuração", "Aprendizado"],
    newHypothesisLabel: "Nova Hipótese",
    closing: "Nenhuma melhoria foi baseada em opinião. Todas foram guiadas por dados.",
  },
  ch12: {
    sectionAriaLabel: "Resultado e aprendizado",
    eyebrow: "Resultado",
    title: "A Landing Page tornou-se o principal ativo de aquisição da operação.",
    bigNumberCaption: "de toda a demanda da operação passou por esta experiência",
    barLabelLeft: "Esta landing page",
    barLabelRight: "Demais canais",
    paragraph:
      "Clareza converteu mais do que complexidade. Cada botão de WhatsApp, posicionado no momento certo, sustentou esse resultado, e o processo de otimização contínua manteve o número subindo depois do lançamento.",
    ctaLabel: "Ver a landing page ao vivo",
  },
  nextCase: {
    eyebrow: "Próximo case",
    title: "02 · Intelligence: projetando experiências de IA para equipes comerciais.",
    description:
      "Como transformar modelos, automações e recomendações em interações compreensíveis e controláveis.",
  },
};
