type FlowState = { title: string; description: string };

type ShowcaseStep = { title: string; body: string };
type PdDemo = {
  cols: string[];
  tags: Record<"instagram" | "site" | "mon" | "tue" | "confirmed" | "ret15" | "ret30" | "m8" | "y1", string>;
  task: string; sched: string; clinic: string; crumb: string; patients: string; addPatient: string;
  kpis: [string, string][]; kpiUp: string;
  dash: string; dashChip: string; thisMonth: string; allPros: string;
  chart1: string; scheduled: string; done: string; today: string;
  chart2: string; referral: string; chart3: string; less: string; more: string; days: string[];
  chart4: string; gaugeSub: string; gaugeMeta: string; input: string;
  stepOf: string; capTitle: string; capDesc: string;
  convo: [string, string][];
};

type AgentCopy = { nome: string; faz: string };

type Metric = { value: number; prefix?: string; suffix?: string; label: string };

export type IntelligenceDictionary = {
  ch01: {
    ariaLabel: string;
    eyebrow: string;
    title: string;
    description: string;
    tags: string[];
    teamNote: string;
    heroImageAlt: string;
    crm: { pipeline: string; cols: string[]; moved: string; actions: string[]; agent: string };
  };
  ch02: {
    ariaLabel: string;
    eyebrow: string;
    title: string;
    withoutUxLabel: string;
    withoutUxNodes: string[];
    designedLabel: string;
    designedNodes: string[];
  };
  ch03: {
    ariaLabel: string;
    eyebrow: string;
    title: string;
    description: string;
    states: FlowState[];
  };
  ch04: {
    ariaLabel: string;
    eyebrow: string;
    title: string;
    description: string;
    considerations: string[];
    flow: {
      aiSuggests: string;
      userDecides: string;
      approve: string;
      edit: string;
      reject: string;
      actionExecuted: string;
    };
  };
  ch05: {
    ariaLabel: string;
    eyebrow: string;
    title: string;
    description: string;
    nicheNote: string;
    steps: ShowcaseStep[];
    hint: string;
    demo: PdDemo;
    ctaText: string;
    ctaButton: string;
  };
  ch06: {
    ariaLabel: string;
    eyebrow: string;
    title: string;
    description: string;
    agents: AgentCopy[];
    agentActiveLabel: string;
    recreationCaption: string;
    agentsEyebrow: string;
    rotatingRoleSuffix: string;
    cardDescription: string;
    promptPhrases: string[];
    realAgentImageAlt: string;
    realAgentCaption: string;
    resultLabel: string;
    resultDescription: string;
    metrics: Metric[];
    metricsCaption: string;
  };
  nextCase: { eyebrow: string; title: string; description: string };
};

export const intelligence: IntelligenceDictionary = {
  ch01: {
    ariaLabel: "Apresentação do case Intelligence",
    eyebrow: "02 · Intelligence",
    title: "Uma inteligência. Sua operação inteira.",
    description:
      "Como transformar modelos, automações e recomendações em experiências compreensíveis, acionáveis e controláveis pelo usuário.",
    tags: ["AI UX", "Product Design", "Automation", "Growth"],
    teamNote:
      "Time: 2 product designers, definindo o comportamento dos agentes em parceria com o time de engenharia.",
    heroImageAlt: "Plataforma Clint com o copiloto de IA",
    crm: {"pipeline": "Vendas · Funil IA", "cols": ["Prospecção IA", "Qualificação IA", "Follow-up IA", "Ganho"], "moved": "IA moveu {name} para {col}", "actions": ["{name} chegou pelo WhatsApp", "IA qualificou {name} pelo WhatsApp", "IA agendou follow-up com {name}", "IA fechou negócio com {name}"], "agent": "Agente de IA"},
  },
  ch02: {
    ariaLabel: "O problema da IA sem UX",
    eyebrow: "Problema",
    title: "IA não deve adicionar complexidade ao produto que deveria simplificar.",
    withoutUxLabel: "Sem UX",
    withoutUxNodes: ["Usuário", "Prompt", "IA", "?", "Resultado"],
    designedLabel: "Experiência desenhada",
    designedNodes: ["Intenção", "Contexto", "IA", "Recomendação", "Validação humana", "Ação", "Feedback"],
  },
  ch03: {
    ariaLabel: "Arquitetura da experiência de IA",
    eyebrow: "AI Experience Architecture",
    title: "Cada estado do modelo precisa de uma decisão de interface.",
    description:
      "Da intenção do usuário até o feedback que refina o próximo ciclo: oito estados, oito decisões de design.",
    states: [
      { title: "Input", description: "O usuário descreve o que precisa em linguagem natural, sem formulário e sem campos técnicos." },
      { title: "Contexto", description: "O sistema reúne histórico da conversa, dados do CRM e estágio do funil antes de responder." },
      { title: "Processamento", description: "O modelo interpreta a intenção e decide qual ação, agente ou fluxo se aplica." },
      { title: "Resultado", description: "Uma recomendação é gerada, nunca uma ação irreversível tomada sozinha." },
      { title: "Confiança / explicação", description: "A interface mostra por que aquela recomendação apareceu, não só o que fazer." },
      { title: "Validação humana", description: "O vendedor aprova, edita ou rejeita antes de qualquer coisa ir para o cliente." },
      { title: "Ação", description: "Só depois da validação a mensagem é enviada, a reunião é marcada ou o negócio avança." },
      { title: "Feedback", description: "O resultado da ação retroalimenta o modelo, refinando a próxima recomendação." },
    ],
  },
  ch04: {
    ariaLabel: "Human in the loop",
    eyebrow: "Human in the loop",
    title: "A IA recomenda. O usuário decide.",
    description:
      "Nenhuma automação age sozinha em nome do vendedor. A interface foi desenhada para que a IA acelere a decisão, sem nunca substituir o julgamento humano.",
    considerations: ["Controle", "Transparência", "Confiança", "Feedback", "Erro", "Reversibilidade"],
    flow: {
      aiSuggests: "IA sugere",
      userDecides: "Usuário decide",
      approve: "Aprova",
      edit: "Edita",
      reject: "Rejeita",
      actionExecuted: "Ação executada",
    },
  },
  ch05: {
    ariaLabel: "Demo do produto guiada pelo scroll",
    eyebrow: "Da conversa à decisão",
    title: "Um atendimento, do começo ao fim.",
    description: "Role e acompanhe uma paciente dentro da Clint: a conversa no WhatsApp vira card, tarefa, agendamento e indicador, na mesma tela.",
    nicheNote: "Exemplo: uma clínica. O mesmo agente qualifica e agenda em imobiliárias, escolas, academias e outros negócios que vendem pelo WhatsApp.",
    steps: [
      { title: "O paciente chama no WhatsApp", body: "A mensagem chega na mesma tela em que a recepção trabalha. Sem trocar de aba, sem celular na mão." },
      { title: "O card nasce no CRM", body: "Contato, canal e histórico viram um card em Novo contato, automaticamente." },
      { title: "A IA cria a próxima tarefa", body: "A Aura lê a conversa e deixa o próximo passo pronto para a recepção." },
      { title: "O paciente agenda", body: "Horário combinado na conversa, card movido para Agendados." },
      { title: "O indicador atualiza", body: "Um clique em Indicadores e a operação aparece em linguagem simples: quem agendou, quem veio, quem faltou." },
    ],
    hint: "Role para acompanhar",
    demo: {"cols": ["Novo contato", "Agendados", "Confirmados", "Retorno", "Reativação"], "tags": {"instagram": "Instagram", "site": "Site", "mon": "Seg 28/09", "tue": "Ter 29/09", "confirmed": "Confirmou", "ret15": "Retorno 15d", "ret30": "Retorno 30d", "m8": "8 meses", "y1": "1 ano"}, "task": "Enviar horários de avaliação · hoje, 14:00", "sched": "Qui, 01/10 · 10:00", "clinic": "Clínica Sorriso", "crumb": "Pacientes", "patients": "pacientes", "addPatient": "Paciente +", "kpis": [["Consultas agendadas", "Este mês"], ["Pacientes atendidos", "90% compareceram"], ["Faltas", "4 a menos que em agosto"], ["Pacientes reativados", "Voltaram após 6+ meses"]], "kpiUp": "+1 agora · Ana Beatriz", "dash": "Indicadores", "dashChip": "Operação da clínica", "thisMonth": "Este mês", "allPros": "Todos os profissionais", "chart1": "Consultas agendadas x realizadas", "scheduled": "Agendadas", "done": "Realizadas", "today": "Hoje", "chart2": "De onde vêm os pacientes", "referral": "Indicação", "chart3": "Quando os pacientes mais chamam", "less": "menos", "more": "mais", "days": ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"], "chart4": "Taxa de comparecimento", "gaugeSub": "186 de 207 pacientes vieram", "gaugeMeta": "Meta da clínica: 92%", "input": "Escreva uma mensagem…", "stepOf": "Passo {n} de 5", "capTitle": "Um atendimento, do começo ao fim", "capDesc": "Role para acompanhar a jornada de uma paciente dentro da Clint.", "convo": [["Oi, boa tarde! Vi o post de vocês no Instagram sobre clareamento e fiquei curiosa", "13:42"], ["Mas tenho um pouco de sensibilidade nos dentes, será que posso fazer?", "13:42"], ["Oi, Ana! Aqui é a Camila, da Clínica Sorriso. Que bom que você chamou", "13:44"], ["Pode sim. A avaliação serve justamente pra olhar essa sensibilidade com calma e indicar o melhor caminho pra você", "13:45"], ["Ah, que alívio. Confesso que tenho um pouco de medo de doer rs", "13:47"], ["Super entendo. A Dra. Paula é muito cuidadosa e explica tudo antes. Tenho quinta às 10h ou sexta às 16h30, qual fica melhor?", "13:48"], ["Quinta às 10h fica perfeito", "13:50"], ["Prontinho, agendado: quinta, 01/10, às 10h. Um dia antes eu te mando um lembrete por aqui", "13:51"], ["Obrigada, Camila! Até quinta", "13:51"]]},
    ctaText: "Conheça a experiência completa no site feito para clínicas.",
    ctaButton: "Ver o site de clínicas",
  },
  ch06: {
    ariaLabel: "Amplitude e resultado",
    eyebrow: "Mesma arquitetura, mais papéis",
    title: "Um mesmo sistema, dez papéis diferentes na operação.",
    description:
      "O mesmo copiloto que acompanha a conversa de vendas cobre outras nove frentes da operação, cada uma com o nível de autonomia que a situação pede: tarefas de rotina seguem direto, decisões de maior risco continuam passando por uma pessoa.",
    agents: [
      { nome: "Atendente", faz: "Faz o atendimento no WhatsApp e direciona para o que o cliente precisa." },
      { nome: "Pré-vendedor", faz: "Qualifica o lead e agenda com o vendedor certo." },
      { nome: "Vendedor", faz: "Apresenta, contorna objeção, envia o link de pagamento." },
      { nome: "Consultor", faz: "Entende a necessidade antes de recomendar a solução." },
      { nome: "Cobrança", faz: "Lembra do vencimento, envia a segunda via e negocia o atraso." },
      { nome: "Suporte", faz: "Resolve a dúvida do cliente e escala para o time quando precisa." },
      { nome: "Recepção", faz: "Agenda, confirma presença e remarca, sem precisar de alguém disponível para isso." },
      { nome: "Follow-up", faz: "Volta em quem parou de responder, na hora certa, sem esquecer." },
      { nome: "Pós-venda", faz: "Acompanha o cliente novo, colhe feedback e abre recompra." },
      { nome: "Pesquisa", faz: "Faz a pesquisa de satisfação e organiza as respostas." },
    ],
    agentActiveLabel: "agente ativo",
    recreationCaption: "Recriação fiel dos componentes reais de criação de agentes da Clint.",
    agentsEyebrow: "Agentes de IA",
    rotatingRoleSuffix: "agora é um agente de IA.",
    cardDescription:
      "Atende todo contato assim que chega, qualifica e direciona, com o mesmo controle humano em cada decisão.",
    promptPhrases: [
      "Um agente de pré-vendas",
      "Um agente de cobrança",
      "Um agente de suporte",
      "Um agente de recepção",
    ],
    realAgentImageAlt:
      "Tela real da Clint testando e configurando um agente de IA, com comandos em balões de conversa",
    realAgentCaption:
      "Tela real da plataforma: um agente sendo testado e configurado antes de ir para produção.",
    resultLabel: "Resultado na prática",
    resultDescription:
      "Os agentes ajudaram a operação a chegar nesses números. O comportamento de cada um foi desenhado pelos designers, programado pelo time de engenharia, e configurado caso a caso a partir dos dados que cada cliente trazia na implantação.",
    metrics: [
      { value: 21, suffix: "x", label: "mais chance de qualificar" },
      { value: 60, suffix: "%", label: "das vendas após o 5º contato" },
      { value: 30, prefix: "+", suffix: "%", label: "reuniões marcadas na conversa" },
      { value: 10, prefix: "+", suffix: "%", label: "receita que já estava perdida" },
    ],
    metricsCaption: "Médias comunicadas pela própria plataforma Clint a seus clientes.",
  },
  nextCase: {
    eyebrow: "Próximo case",
    title: "03 · Scale: criando um sistema para escalar Growth.",
    description: "Como padrões visuais e operacionais aceleram experimentos sem perder consistência.",
  },
};
