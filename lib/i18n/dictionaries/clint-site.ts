// Regra editorial deste case: nada de travessão. Tudo o que é fato vem do arquivo Figma do projeto
// (objetivos, jornada, anatomia, registro de decisões, motion e rodadas mobile) ou do site publicado.
// Os números de resultado ainda não entraram: o autor vai enviar. Os números do topo são da entrega.

const pt = {
  nav: { label: "Clint · Site 2026" },
  chapters: {
    navLabel: "Capítulos do case",
    items: [
      { id: "problema", label: "Problema" },
      { id: "objetivos", label: "Objetivos" },
      { id: "pessoas", label: "Pessoas" },
      { id: "arquitetura", label: "Arquitetura" },
      { id: "sistema", label: "Sistema" },
      { id: "decisoes", label: "Decisões" },
      { id: "motion", label: "Motion" },
      { id: "celular", label: "Celular" },
      { id: "proximos", label: "Próximos passos" },
    ],
  },
  roleTags: { mine: "Meu papel", joint: "Em conjunto com o time" },
  video: { pause: "Pausar vídeo", play: "Tocar vídeo" },
  hero: {
    ariaLabel: "Apresentação do case do site da Clint",
    eyebrow: "Case · Clint · Site 2026",
    title: "Como vender IA para quem desconfia de IA.",
    subtitle:
      "O novo useclint.com, do porquê ao código publicado. Fiz a estrutura, a pesquisa, os fluxos, o layout, o design system e o motion, e implementei o site sem time de desenvolvimento.",
    stats: [
      { value: 100, prefix: "+", suffix: "", label: "páginas no ar", context: "em 3 idiomas, a partir de 18 páginas desenhadas no Figma" },
      { value: 14, prefix: "", suffix: "", label: "decisões registradas", context: "cada uma com o porquê e a alternativa descartada" },
      { value: 4, prefix: "", suffix: "", label: "rodadas de auditoria mobile", context: "até zerar a checagem automática" },
    ],
    meta: [
      { label: "Meu papel", value: "Senior Product Designer: UX, UI, design system, motion e implementação" },
      { label: "O que fiz", value: "Estrutura, pesquisa, problemas, fluxos, wireframes, layout, sistema e código" },
      { label: "Com quem", value: "Copy do Kaio, analista de marketing. Sem time de desenvolvimento." },
      { label: "Quando", value: "Junho de 2026" },
    ],
    videoAlt: "Topo do useclint.com: a barra de prompt digita pedidos e um celular mostra a Clara, agente de IA, conversando com um cliente no WhatsApp",
    scrollHint: "Ver a história",
  },
  problem: {
    ariaLabel: "O problema",
    eyebrow: "01 · O problema",
    title: "A Clint mudou. O site precisava contar.",
    body1:
      "A Clint nasceu como CRM para quem vende pelo WhatsApp. Em 2026 ela passou a ter agentes de IA que atendem, qualificam, agendam e vendem no WhatsApp e no Instagram, e a Aura, que monta a operação comercial a partir de um pedido.",
    body2:
      "Quem compra é dono de pequena e média empresa, que vende pelo WhatsApp e desconfia de IA. Para essa pessoa, a promessa não basta. Ela precisa ver funcionando e ver o resultado de alguém parecido com ela.",
    facts: [
      { value: "8", label: "produtos para explicar" },
      { value: "3", label: "idiomas: português, espanhol e inglês" },
      { value: "1", label: "ação principal: o teste grátis de 7 dias" },
    ],
    challengeTitle: "O desafio",
    challenges: [
      "Explicar a Clint em 5 segundos.",
      "Provar que a IA funciona para quem desconfia dela.",
      "Levar ao teste grátis sem perder quem prefere falar com alguém.",
      "Montar um sistema que um designer sozinho consiga manter.",
    ],
  },
  objectives: {
    ariaLabel: "Objetivos",
    eyebrow: "02 · Objetivos",
    title: "Seis objetivos. Toda decisão serve a um deles.",
    description:
      "Antes de desenhar qualquer tela, escrevi por que o site estava sendo refeito e como saber se ele estava funcionando. Cada escolha de design no arquivo aponta para um destes objetivos.",
    items: [
      { title: "Gerar testes grátis", body: "Levar o visitante qualificado ao teste de 7 dias. É a ação principal de toda página." },
      { title: "Explicar a Clint em 5 segundos", body: "Posicionar a Clint como CRM com agentes de IA que vendem por você." },
      { title: "Provar com resultado", body: "Cases reais com números em toda página de produto, porque o comprador de PME desconfia de IA." },
      { title: "Gerar demanda para parceiros", body: "Agências, embaixadores e afiliados como segunda via de aquisição." },
      { title: "Ser encontrado no Google", body: "Uma página por produto e por segmento, com SEO completo em português, espanhol e inglês." },
      { title: "Manter fácil de evoluir", body: "Componentes únicos e tokens Light e Dark: muda uma vez e reflete em tudo." },
    ],
    kpiTitle: "Como medir",
    kpis: ["Clique no CTA", "Cadastros no teste", "Uso da barra de prompt", "Cliques no consultor", "Leads de parceiros", "Tráfego orgânico", "LCP abaixo de 2,5 s"],
  },
  people: {
    ariaLabel: "Pessoas e jornada",
    eyebrow: "03 · Pessoas e jornada",
    title: "Para quem é, e como essa pessoa decide.",
    description:
      "Montei proto-personas e a jornada a partir do conteúdo do site e dos cases de clientes. Marquei a confiança como baixa, porque ainda não tinham sido validadas, e deixei um plano para validar.",
    primary: "Primária",
    secondary: "Secundária",
    personas: [
      { tier: "primary", title: "Dono de PME que vende pelo WhatsApp", body: "Quer não perder lead e responder rápido sem contratar mais gente." },
      { tier: "primary", title: "Gestor comercial", body: "Quer funil organizado, time cobrado por números e menos planilha. Chega pelo CRM, pelos Indicadores e pelo Google." },
      { tier: "secondary", title: "Agência ou consultor", body: "Quer um produto para implantar e revender com comissão. Chega pela área de Parceiros." },
    ],
    journeyTitle: "A jornada até virar cliente",
    journeyAlt: "Curva de emoção da jornada: curioso na descoberta, desconfiado na avaliação, inseguro na decisão, animado no teste e confiante na adoção.",
    painLabel: "Dor",
    answerLabel: "Resposta no site",
    stages: [
      { name: "Descoberta", score: 3, feeling: "curioso", pain: "Não entende o que é a Clint.", answer: "Hero de uma frase e o nome do produto logo acima." },
      { name: "Avaliação", score: 3, feeling: "interessado, mas desconfiado", pain: "Ainda não viu o produto funcionando.", answer: "Simulador e demo antes do texto longo." },
      { name: "Decisão", score: 2, feeling: "inseguro com preço e IA", pain: "Não sabe qual plano escolher e tem medo de contrato.", answer: "Cases do mesmo segmento, perguntas frequentes e consultor." },
      { name: "Teste", score: 4, feeling: "animado se der certo rápido", pain: "Conectar o WhatsApp é técnico.", answer: "Levar o pedido da barra de prompt para dentro do app." },
      { name: "Adoção", score: 5, feeling: "confiante se vê resultado", pain: "O time não adota.", answer: "Conteúdo de Academy e ajuda." },
    ],
    lowPoint: "O ponto mais baixo é a decisão. É ali que o site mais precisa de prova.",
    validationTitle: "Plano de validação",
    validation: ["Entrevistar de 8 a 10 clientes recentes.", "Ler o funil de cada página no analytics.", "Testar com 5 pessoas: mais de 80% precisam chegar ao teste em menos de 3 minutos."],
  },
  architecture: {
    ariaLabel: "Arquitetura da informação",
    eyebrow: "04 · Arquitetura",
    title: "Cada dor tem a sua página.",
    description:
      "O visitante chega com uma dor específica: atender, organizar o funil, medir. Cada produto ganhou página própria para responder essa dor e para ser encontrado no Google. As 18 páginas foram numeradas na ordem do menu, para todo mundo falar da mesma página pelo número.",
    home: "Home",
    groups: [
      { title: "Recursos", note: "8 produtos", items: ["CRM", "Conversas", "Automações", "Campanhas", "Indicadores", "Integrações", "Aura", "Agentes de IA"] },
      { title: "Preços e Cases", note: "prova e decisão", items: ["Planos", "Cases de clientes"] },
      { title: "Parceiros", note: "4 programas", items: ["Encontre um parceiro", "Seja um parceiro", "Seja um embaixador", "Seja um afiliado"] },
    ],
    footer: "O rodapé leva o resto: segmentos, ferramentas grátis e páginas legais.",
    flowsTitle: "Os caminhos que o site precisa sustentar",
    flows: [
      { title: "Visitante até o teste", steps: ["Anúncio ou Google", "Página do produto", "Teste grátis", "Aura monta o funil"] },
      { title: "Barra de prompt", steps: ["Pedido na barra", "Janela da IA", "Cadastro com o pedido salvo", "Aura monta o funil"] },
      { title: "Consultor", steps: ["Botão de WhatsApp", "A Clara qualifica", "Conversa com o consultor"] },
      { title: "Prova social", steps: ["Desconfia da IA", "Case do mesmo segmento", "Teste grátis"] },
    ],
    pagesTitle: "Algumas das páginas publicadas",
    pages: [
      { src: "page-crm", label: "CRM" },
      { src: "page-conversas", label: "Conversas" },
      { src: "page-automacoes", label: "Automações" },
      { src: "page-clint-ia", label: "Aura" },
      { src: "page-agentes", label: "Agentes de IA" },
      { src: "page-planos", label: "Planos" },
    ],
    pageAlt: "Topo da página {label} do useclint.com",
  },
  system: {
    ariaLabel: "Sistema e anatomia de página",
    eyebrow: "05 · Sistema",
    title: "Uma anatomia para todas as páginas.",
    description:
      "Toda página de produto segue a ordem em que o comprador decide: entender, confiar, ver funcionando, ver valor, acreditar e agir. Repetir a mesma ordem reduz o esforço de quem lê e acelera a produção de cada página nova.",
    anatomyLabel: "Página do CRM",
    anatomyAlt: "Página inteira do CRM no useclint.com, rolando de cima a baixo",
    scrollTip: "Role para descer a página",
    steps: [
      { name: "Hero com barra de prompt", why: "entender" },
      { name: "Logos de clientes", why: "confiar" },
      { name: "Demo em vídeo", why: "ver funcionando" },
      { name: "Benefícios alternados", why: "ver valor" },
      { name: "Módulos e recursos", why: "ver valor" },
      { name: "App", why: "ver valor" },
      { name: "Cases com números", why: "acreditar" },
      { name: "CTA final", why: "agir" },
    ],
    layersTitle: "Do token à página publicada",
    layersBody: "O arquivo segue a ordem real do trabalho. Primeiro estrutura e texto, depois o sistema visual, depois as telas e, por fim, a entrega.",
    layers: [
      { name: "Fundamentals", ex: "cores, tipografia, grid e movimento" },
      { name: "Átomos", ex: "botão, ícone, chip" },
      { name: "Moléculas", ex: "barra de prompt, card de case" },
      { name: "Slots", ex: "hero, depoimento, placeholder" },
      { name: "Páginas", ex: "18 páginas em Light e Dark" },
      { name: "Handoff", ex: "guia, assets em webp e regras" },
    ],
  },
  decisions: {
    ariaLabel: "Registro de decisões",
    eyebrow: "06 · Decisões",
    title: "Cada escolha com o porquê e o que ficou de fora.",
    description:
      "O registro de decisões tem 14 linhas. Cada uma diz o motivo, a alternativa descartada e onde ela aparece no arquivo. Estas seis definem o site.",
    whyLabel: "Por quê",
    discardedLabel: "Descartei",
    afterLabel: "Depois do lançamento",
    items: [
      { title: "Barra de prompt no hero", why: "Mostra na hora que a Clint é IA: o visitante pede e vê o que ela faria.", discarded: "Só o botão Teste grátis" },
      { title: "Teste grátis como ação única", why: "Uma ação principal clara converte mais. O consultor fica como caminho secundário.", discarded: "Vários CTAs disputando atenção", after: "O botão de maior destaque no menu passou a ser \"Falar com um consultor\". O teste grátis continua ao lado dele e na barra de prompt." },
      { title: "Prints grandes que sangram a borda", why: "Produto real gera confiança, o tamanho mostra detalhe e a sangria dá movimento.", discarded: "Mockups pequenos em moldura de notebook" },
      { title: "Cases com número em toda página", why: "Prova social específica derruba a desconfiança de IA.", discarded: "Depoimento só com texto" },
      { title: "Light como padrão, Dark como variante", why: "Fundo branco passa clareza e confiança para PME. O Dark continua como tema por tokens.", discarded: "Só Dark, como na versão anterior" },
      { title: "Uma única família: Poppins", why: "Legível, geométrica e amigável como a marca. Uma família pesa menos e dá mais consistência.", discarded: "Sora nos títulos e Inter no corpo" },
    ],
  },
  motion: {
    ariaLabel: "Motion e microinterações",
    eyebrow: "07 · Motion",
    title: "Movimento que explica, não que enfeita.",
    description:
      "Uma curva para o site inteiro, animação só de posição e opacidade, revelação que acontece uma vez e loops que pausam quando o mouse passa. Documentei 9 microinterações e o inventário de movimento de cada página.",
    curveTitle: "A curva do site",
    curveLinear: "linear",
    curveSite: "a curva do site",
    curveAlt: "Duas bolinhas percorrem a mesma distância: a linear anda sempre igual; a da curva do site sai rápido e chega suave.",
    rules: ["Uma curva só: cubic-bezier(0.22, 1, 0.36, 1)", "Só transform e opacity", "A revelação acontece uma vez", "Loops pausam no hover"],
    clips: [
      { src: "hero", alt: "A barra de prompt digita pedidos reais e as conversas entram como num WhatsApp", caption: "Hero: a barra de prompt digita pedidos reais enquanto a Clara conversa com um cliente." },
      { src: "agentes", alt: "O agente troca de função e o celular mostra a conversa daquela função", caption: "Agentes: a função troca a cada 3,2 segundos e o celular acompanha com a conversa certa." },
    ],
    patternsTitle: "As 9 microinterações",
    patterns: ["Hover de botão", "Hover de card", "Revelação no scroll", "Entrada do hero", "Balão de chat", "Digitando…", "Faixa de chips", "Flutuação", "Janela da IA"],
  },
  mobile: {
    ariaLabel: "Celular",
    eyebrow: "08 · Celular",
    title: "O celular não é o desktop espremido.",
    description:
      "Redesenhei cada seção em 390 px com auto layout e passei por 4 rodadas de auditoria até a checagem automática não encontrar nenhum problema. O botão de WhatsApp foi para a zona do polegar.",
    videoAlt: "Topo do useclint.com no celular, com a barra de prompt e o botão de falar com um consultor",
    specTitle: "Especificação",
    spec: [
      { k: "Largura", v: "390 px" },
      { k: "Margens", v: "20 px" },
      { k: "Colunas", v: "4" },
      { k: "Título H1", v: "32 px" },
      { k: "Título H2", v: "28 px" },
      { k: "Corpo", v: "16 px" },
    ],
    roundsTitle: "4 rodadas de auditoria",
    rounds: ["Escala tipográfica", "Auto layout", "Áreas de toque de 44 px", "Contraste e texto mínimo de 12 px"],
    checksTitle: "Checagem automática em 360, 390 e 430 px",
    checks: ["textos abaixo de 12 px", "problemas de contraste", "áreas de toque menores que 44 px"],
    shots: [
      { src: "m-crm", alt: "Página do CRM no celular" },
      { src: "m-planos", alt: "Página de planos no celular" },
    ],
  },
  next: {
    ariaLabel: "Próximos passos",
    eyebrow: "09 · Próximos passos",
    title: "O que a auditoria do site publicado mostrou.",
    description:
      "Depois de publicar, auditei o site contra o próprio Figma. O processo estava certo, mas o código ainda não alcançou tudo o que o arquivo decidiu. Estes são os próximos passos, em ordem de prioridade.",
    items: [
      { title: "Barra de prompt de verdade", body: "Hoje ela parece um campo, mas não recebe texto. O próximo passo é levar o pedido até o cadastro do teste, como no fluxo desenhado." },
      { title: "Menus pelo teclado", body: "Recursos, Segmentos e Parceiros precisam abrir sem mouse, com o estado aberto e fechado anunciado." },
      { title: "Teste grátis no topo do celular", body: "No celular, a primeira chamada para o teste aparece só no fim da página. As duas ações precisam estar no topo." },
      { title: "Movimento reduzido em todas as páginas", body: "O próprio inventário de motion marca as páginas que ainda não respeitam essa preferência." },
      { title: "Uma home mais leve", body: "Carregar menos para manter o LCP abaixo de 2,5 s, a meta definida nos objetivos." },
    ],
  },
  learning: {
    ariaLabel: "Aprendizado",
    eyebrow: "O que aprendi",
    title: "Num site que vende IA, a prova vale mais que a promessa.",
    body: "O dono de uma pequena empresa não compra o algoritmo. Compra a certeza de que vai funcionar com ele. Escrever o porquê de cada escolha foi o que deixou um designer sozinho desenhar, construir e auditar o site inteiro sem perder o fio.",
  },
  nextCase: {
    eyebrow: "Próximo case",
    title: "Servientrega",
    description: "A jornada de uma encomenda contada com scroll, WebGL e direção de arte apoiada por IA.",
  },
};

export type ClintSiteDictionary = typeof pt;

export const clintSite: ClintSiteDictionary = pt;
