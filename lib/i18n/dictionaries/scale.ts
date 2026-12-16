export type ScaleDictionary = {
  ch01: {
    ariaLabel: string;
    eyebrow: string;
    title: string;
    description: string;
    tags: string[];
    team: string;
    chipSalesFunnel: string;
    chipAttendContacts: string;
    ctaCreateAgent: string;
    ctaBadgeNew: string;
    ctaTalkToConsultant: string;
  };
  ch02: {
    ariaLabel: string;
    eyebrow: string;
    title: string;
    beforeLabel: string;
    beforeItems: string[];
    systemLabel: string;
    systemNodes: string[];
  };
  ch03: {
    ariaLabel: string;
    eyebrow: string;
    title: string;
    description: string;
    nodes: string[];
  };
  ch04: {
    ariaLabel: string;
    eyebrow: string;
    title: string;
    description: string;
    colorsLabel: string;
    colors: { name: string; hex: string }[];
    gradientsLabel: string;
    gradients: { name: string; css: string }[];
    typographyLabel: string;
    typeScale: { label: string; size: string }[];
    systemNote: string;
    spacingLabel: string;
    gridLabel: string;
    grid: { label: string; value: string }[];
    radiusLabel: string;
    radius: { name: string; px: number }[];
    shadowsLabel: string;
    shadows: { name: string; css: string }[];
  };
  ch05: {
    ariaLabel: string;
    eyebrow: string;
    title: string;
    description: string;
    panels: {
      name: string;
      file: string;
      description: string;
    }[];
    ctaCreateAgent: string;
    ctaBadgeNew: string;
    ctaDownloadApp: string;
    chipSalesFunnel: string;
    chipAttendContacts: string;
    chatMessage: string;
    chatTime: string;
  };
  ch06: {
    ariaLabel: string;
    eyebrow: string;
    title: string;
    description: string;
    signatureTitle: string;
    signatureTag: string;
    signatureDescription: string;
    cloudTitle: string;
    cloudTag: string;
    cloudDescription: string;
    meetingTitle: string;
    meetingTag: string;
    meetingDescription: string;
    meetingPoints: string[];
  };
  ch07: {
    ariaLabel: string;
    eyebrow: string;
    title: string;
    description: string;
    statesLabel: string;
    states: { label: string; desc: string }[];
    gateLabel: string;
    gate: string[];
    debtLabel: string;
    debtDescription: string;
    debtTableHeaders: { file: string; hardcodedColors: string; exposedPrimitives: string };
    debtRows: { file: string; colors: number; primitives: number }[];
    experimentNote: string;
  };
  ch08: {
    ariaLabel: string;
    eyebrow: string;
    title: string;
    description: string;
    nodes: string[];
  };
  ch09: {
    ariaLabel: string;
    eyebrow: string;
    title: string;
    description: string;
    nodes: string[];
  };
  tokenLayers: {
    ariaLabel: string;
    eyebrow: string;
    title: string;
    description: string;
    layers: { name: string; hint: string }[];
    contrastLabel: string;
    passLabel: string;
    failLabel: string;
    contrastNote: string;
  };
  playground: {
    ariaLabel: string;
    eyebrow: string;
    title: string;
    description: string;
    componentsLabel: string;
    stateLabel: string;
    variantLabel: string;
    sizeLabel: string;
    anatomyLabel: string;
    codeLabel: string;
    tokensLabel: string;
    states: Record<"default" | "hover" | "focus" | "disabled" | "loading" | "error", string>;
    demo: {
      button: string;
      inputLabel: string;
      inputPlaceholder: string;
      inputHelp: string;
      inputError: string;
      selectLabel: string;
      selectOptions: string[];
      switchLabel: string;
      checkboxLabel: string;
      badges: string[];
      toastTitle: string;
      toastBody: string;
      tabs: string[];
      tooltip: string;
      modalTitle: string;
      modalBody: string;
      modalConfirm: string;
      modalCancel: string;
      emptyTitle: string;
      emptyBody: string;
    };
    ctaTitle: string;
    ctaDescription: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };
  ch10: {
    ariaLabel: string;
    eyebrow: string;
    title: string;
    description: string;
    speedCaption: string;
    speedSource: string;
    timeComparison: { label: string; value: string }[];
    aiTokensCaption: string;
    aiTokensSource: string;
  };
  nextCase: { eyebrow: string; title: string; description: string };
};

export const scale: ScaleDictionary = {
  ch01: {
    ariaLabel: "Apresentação do case Scale",
    eyebrow: "03 · Scale",
    title: "Criando um sistema para escalar Growth.",
    description:
      "Como transformar padrões visuais e operacionais em uma infraestrutura compartilhada para acelerar experimentos sem perder consistência.",
    tags: ["Design System", "Growth", "UX/UI", "Figma", "Storybook"],
    team: "Time: 2 product designers.",
    chipSalesFunnel: "Crie um funil de vendas",
    chipAttendContacts: "Atender contatos",
    ctaCreateAgent: "Crie seu agente",
    ctaBadgeNew: "novo",
    ctaTalkToConsultant: "Falar com um consultor",
  },
  ch02: {
    ariaLabel: "O problema da escala sem sistema",
    eyebrow: "Problema",
    title:
      "Crescimento aumenta o número de experiências. Sem sistema, também aumenta o retrabalho.",
    beforeLabel: "Antes",
    beforeItems: ["Botão A", "Botão B", "Botão C", "Card A", "Card B", "Card C"],
    systemLabel: "Sistema",
    systemNodes: ["Token", "Componente", "Padrão", "Tela", "Experimento"],
  },
  ch03: {
    ariaLabel: "Arquitetura do design system",
    eyebrow: "Arquitetura do design system",
    title: "Uma decisão no token, herdada por todo o produto.",
    description:
      "Cada camada existe para que a de cima nunca precise pensar na de baixo. O designer escolhe um token; o produto inteiro herda a decisão.",
    nodes: ["Tokens", "Componentes", "Telas", "Produto"],
  },
  ch04: {
    ariaLabel: "Tokens reais do design system",
    eyebrow: "Tokens",
    title: "A fonte única de verdade do produto.",
    description:
      "Estes são os valores reais em produção: a mesma paleta e escala tipográfica (Poppins) usadas em todas as páginas da Clint.",
    colorsLabel: "Cores",
    colors: [
      { name: "Fundo", hex: "#060309" },
      { name: "Painel escuro", hex: "#0d0d12" },
      { name: "Roxo CTA", hex: "#2d1c7f" },
      { name: "Magenta selo", hex: "#a600ff" },
      { name: "Roxo ícone", hex: "#8800ff" },
      { name: "Azul badge", hex: "#3739ad" },
      { name: "Lilás stat", hex: "#d1a6ff" },
      { name: "Lilás número", hex: "#a787ff" },
      { name: "Verde ícone", hex: "#B6FFC1" },
      { name: "Verde chip", hex: "#43d97b" },
    ],
    gradientsLabel: "Gradientes",
    gradients: [
      { name: "barra hero", css: "linear-gradient(90deg, #CF75FF 0%, #A1D8FF 50%, #E95BFF 100%)" },
      { name: "barra padrão", css: "linear-gradient(100deg, #CF75FF 0%, #FF9D5C 30%, #A1D8FF 70%, #7B9BFF 100%)" },
      { name: "moldura seção 3", css: "linear-gradient(115deg, #A85FFF 0%, #E95BFF 40%, #8FB4FF 75%, #6AA6FF 100%)" },
    ],
    typographyLabel: "Tipografia · Poppins",
    typeScale: [
      { label: "H1 Hero", size: "52px" },
      { label: "H2 Seção", size: "39px" },
      { label: "H3 Bloco", size: "24px" },
      { label: "Subtítulo", size: "17.5px" },
      { label: "Corpo", size: "13–15px" },
      { label: "Eyebrow / selo", size: "12px caps" },
    ],
    systemNote:
      "Além da identidade visual da Clint, esta é a camada que todo Design System bem estruturado adiciona: uma escala sistemática de espaçamento, raio e sombra para que qualquer página nova nasça consistente, sem decisão ad-hoc.",
    spacingLabel: "Espaçamento",
    gridLabel: "Grid e container",
    grid: [
      { label: "Container máximo", value: "1200px" },
      { label: "Gutter", value: "24px" },
      { label: "Respiro entre seções", value: "96px (72px em blocos compactos)" },
    ],
    radiusLabel: "Raios",
    radius: [
      { name: "xs", px: 8 },
      { name: "sm", px: 12 },
      { name: "md (icon-box)", px: 16 },
      { name: "lg (card)", px: 20 },
      { name: "xl (bloco escuro)", px: 24 },
      { name: "2xl (full-width)", px: 28 },
      { name: "pill (CTA)", px: 999 },
    ],
    shadowsLabel: "Sombras",
    shadows: [
      { name: "sm", css: "0 1px 3px rgba(0,0,0,.3), 0 4px 16px rgba(0,0,0,.35)" },
      { name: "md", css: "0 14px 40px -14px rgba(0,0,0,.5)" },
      { name: "lg", css: "0 34px 80px -24px rgba(0,0,0,.6)" },
      { name: "brand", css: "0 8px 28px -10px rgba(166,0,255,.5)" },
    ],
  },
  ch05: {
    ariaLabel: "Componentes do design system",
    eyebrow: "Componentes",
    title: "Um componente, todas as páginas.",
    description:
      "Edite um arquivo em componentes/ e a mudança aparece em toda página que o usa. Estas são recriações fiéis dos componentes reais em produção, mesma paleta, mesmo comportamento, e cada campanha nova herda isso sem esperar handoff.",
    panels: [
      {
        name: "BotaoCTA",
        file: "componentes/BotaoCTA.dc.html",
        description:
          "Props: rótulo, selo, variante (primário | contorno). O primário usa gradiente roxo com glow; o contorno é reservado para ações secundárias.",
      },
      {
        name: "BarraPrompt",
        file: "componentes/BarraPrompt.dc.html",
        description:
          "Barra de prompt com borda em gradiente e digitação animada: a mesma peça se repete no hero e dentro do produto.",
      },
      {
        name: "ChipAgente",
        file: "componentes/ChipAgente.dc.html",
        description:
          "Props: rótulo, variante (compacto | grande), ícone. Usado para sugestões rápidas de ação em toda a plataforma.",
      },
      {
        name: "BalaoChat",
        file: "componentes/BalaoChat.dc.html",
        description:
          "Balão de conversa com avatar circular ou quadrado: a peça visual que sustenta toda a narrativa de produto em torno do WhatsApp.",
      },
    ],
    ctaCreateAgent: "Crie um agente de Pré-vendas",
    ctaBadgeNew: "novo",
    ctaDownloadApp: "Baixar app",
    chipSalesFunnel: "Crie um funil de vendas",
    chipAttendContacts: "Atender contatos",
    chatMessage: "Quero saber como funciona",
    chatTime: "22:45",
  },
  ch06: {
    ariaLabel: "Componentes de IA do design system",
    eyebrow: "Componentes de IA",
    title: "Um vocabulário próprio para explicar IA sem virar chatbot genérico.",
    description:
      "Cada produto de IA da Clint precisa comunicar a mesma promessa de formas diferentes. Em vez de reinventar a cada página, o sistema tem três peças reutilizáveis para isso.",
    signatureTitle: "Assinatura de IA",
    signatureTag: "data-ai-intro",
    signatureDescription:
      "A frase que resume a promessa do produto antes de qualquer prova: pessoa descreve, a Clint executa.",
    cloudTitle: "Nuvem de comandos",
    cloudTag: "CSS puro · sem JS",
    cloudDescription:
      "Mostra a amplitude da IA sem empilhar cards: três trilhas de comandos reais atravessam a marca, pausando no hover.",
    meetingTitle: "Inteligência de reuniões",
    meetingTag: "texto + produto",
    meetingDescription:
      'Transforma uma promessa abstrata ("a IA analisa suas reuniões") em produto visível: transcrição, score e insight juntos, sem depender de vídeo.',
    meetingPoints: [
      "A objeção que mais aparece e derruba a venda.",
      "Os próximos passos combinados com cada lead.",
      "O padrão das calls que mais convertem.",
    ],
  },
  ch07: {
    ariaLabel: "Governança do design system",
    eyebrow: "Governança",
    title: "Um Design System não é só UI. É a regra de quem pode mudar o quê.",
    description:
      "No sistema da Clint, cada componente carrega um estado, uma fonte da verdade e uma auditoria automática. É essa disciplina, não a paleta em si, que se estende a qualquer produto novo.",
    statesLabel: "Estados de um componente",
    states: [
      { label: "experimental", desc: "Pode mudar. Não usar como dependência central sem avisar." },
      { label: "stable", desc: "Contrato público. Mudança incompatível exige versão major." },
      { label: "deprecated", desc: "Continua funcionando durante a migração e aponta o substituto." },
      { label: "removed", desc: "Não existe mais na implementação; permanece só no changelog." },
    ],
    gateLabel: "Definition of Done para qualquer mudança",
    gate: [
      "Usa tokens e componentes existentes, ou documenta por que um novo contrato é necessário.",
      "Atualiza a implementação canônica, nunca só a demonstração.",
      "Atualiza o registro ao adicionar, renomear ou remover componente.",
      "Atualiza a vitrine quando aparência, anatomia ou uso muda.",
      "Atualiza o changelog quando afeta quem consome o sistema.",
      "Passa na auditoria automática de sincronização.",
    ],
    debtLabel: "Dívida técnica só pode diminuir",
    debtDescription:
      "Cor escrita à mão em vez de token é dívida. Em vez de fingir que não existe, uma baseline congela o número atual: ele nunca pode aumentar, e cada redução vira uma linha no changelog.",
    debtTableHeaders: {
      file: "Arquivo",
      hardcodedColors: "Cores hardcoded",
      exposedPrimitives: "Primitivas expostas",
    },
    debtRows: [
      { file: "components.css", colors: 15, primitives: 23 },
      { file: "effects.css", colors: 9, primitives: 0 },
      { file: "lp.js", colors: 2, primitives: 0 },
    ],
    experimentNote:
      'Nem todo experimento sobrevive. Uma versão inicial de "integrações" foi testada na vitrine, marcada para substituição e nunca chegou a entrar no registro oficial. O sistema documentou a troca em vez de esconder a tentativa.',
  },
  ch08: {
    ariaLabel: "Design System conectado ao Growth",
    eyebrow: "Design System conectado ao Growth",
    title: "Um Design System só importa se acelera o próximo experimento.",
    description:
      "Essa é a diferença entre um case genérico de Design System e um case alinhado ao posicionamento de Growth: o sistema existe para que cada campanha nova comece na metade do caminho.",
    nodes: ["Design System", "Componentes reutilizáveis", "Landing / Campanha", "Experimento", "Aprendizado", "Iteração"],
  },
  ch09: {
    ariaLabel: "Ponte entre design e desenvolvimento",
    eyebrow: "Figma → Storybook",
    title: "A ponte entre design e desenvolvimento.",
    description:
      "Tokens e variantes nascem no Figma e se tornam a referência que o time de desenvolvimento consulta para implementar cada componente. O objetivo é colaboração, não uma integração automatizada entre as ferramentas.",
    nodes: ["Figma", "Tokens", "Componente", "Storybook", "Produto"],
  },
  tokenLayers: {
    ariaLabel: "Camadas de tokens",
    eyebrow: "Arquitetura de tokens",
    title: "Três camadas, uma decisão por vez.",
    description: "Primitivos guardam o valor bruto, semânticos dizem para que servem e os de componente amarram tudo na peça. Trocar o tema é mudar uma camada, não caçar hex no código.",
    layers: [{ name: "Primitivo", hint: "valor bruto" }, { name: "Semântico", hint: "intenção de uso" }, { name: "Componente", hint: "aplicado na peça" }],
    contrastLabel: "Contraste WCAG",
    passLabel: "Passa AA",
    failLabel: "Reprova",
    contrastNote: "Calculado ao vivo a partir dos tokens. O roxo da marca não passa como texto no escuro, por isso existe um token de texto separado.",
  },
  playground: {
    ariaLabel: "Playground de componentes",
    eyebrow: "Playground",
    title: "Componentes vivos, em todos os estados.",
    description: "Não é print: cada peça abaixo é código rodando. Troque estado, variante e tamanho, veja a anatomia e o código que o time de engenharia recebe.",
    componentsLabel: "Componentes",
    stateLabel: "Estado",
    variantLabel: "Variante",
    sizeLabel: "Tamanho",
    anatomyLabel: "Mostrar anatomia",
    codeLabel: "Código",
    tokensLabel: "Tokens usados",
    states: {"default": "Padrão", "hover": "Hover", "focus": "Foco", "disabled": "Desabilitado", "loading": "Carregando", "error": "Erro"},
    demo: {"button": "Criar agente", "inputLabel": "E-mail de trabalho", "inputPlaceholder": "voce@empresa.com", "inputHelp": "Usado para enviar o convite.", "inputError": "Informe um e-mail válido.", "selectLabel": "Etapa do funil", "selectOptions": ["Prospecção", "Qualificação", "Negociação"], "switchLabel": "Atendimento por IA", "checkboxLabel": "Notificar o vendedor", "badges": ["Ativo", "Rascunho", "Pausado", "Erro"], "toastTitle": "Agente publicado", "toastBody": "A Clara já está atendendo no WhatsApp.", "tabs": ["Resumo", "Configurar", "Testar"], "tooltip": "Duplicar agente", "modalTitle": "Pausar automação?", "modalBody": "O agente para de responder e as conversas voltam para o time.", "modalConfirm": "Pausar", "modalCancel": "Cancelar", "emptyTitle": "Nenhum agente ainda", "emptyBody": "Crie o primeiro e ele começa a atender em minutos."},
    ctaTitle: "Quer ver o sistema por dentro?",
    ctaDescription: "Mostro o arquivo do Figma, a documentação e como o time usa no dia a dia numa conversa rápida.",
    ctaPrimary: "Agendar conversa",
    ctaSecondary: "Baixar currículo",
  },
  ch10: {
    ariaLabel: "Resultado do sistema",
    eyebrow: "Resultado",
    title: "Um sistema compartilhado torna cada página nova mais rápida de nascer.",
    description:
      "Tokens e componentes prontos removem a decisão visual repetida de cada nova página, e isso também muda como agentes de IA trabalham dentro do projeto.",
    speedCaption: "mais rápido para construir a mesma página",
    speedSource:
      "Estudo controlado da Sparkbox: 8 desenvolvedores construíram o mesmo formulário duas vezes, uma do zero e outra reutilizando o Design System Carbon da IBM.",
    timeComparison: [
      { label: "Do zero", value: "4h12" },
      { label: "Com Design System", value: "2h" },
    ],
    aiTokensCaption: "menos tokens para um agente de IA gerar a mesma interface",
    aiTokensSource:
      "Estimativa própria, não um estudo publicado: escrever uma seção do zero (cores, espaçamento, estados, responsivo) custa 1.200–2.000 tokens; importar um componente já pronto custa 150–300.",
  },
  nextCase: {
    eyebrow: "Ver outro case",
    title: "01 · Acquire: projetando a jornada de aquisição da Clint.",
    description: "CRO e Product Design transformando pontos de contato em conversão.",
  },
};
