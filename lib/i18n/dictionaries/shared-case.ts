/**
 * Strings for components shared across case-study pages that live outside
 * the per-case chapter files (components/case-lp/*). Kept separate from
 * home.ts / acquire.ts / intelligence.ts / scale.ts since these components
 * are reused by more than one case.
 */
export type SharedCaseDictionary = {
  clintPrompt: { phrases: string[] };
  clintAiSignature: { lead: string; bold: string };
  clintCommandCloud: { ariaLabel: string; rows: string[][] };
  clintMeetingIntel: {
    title: string;
    duration: string;
    statusAnalyzing: string;
    adherence: string;
    objections: string;
    actions: string;
  };
};

export const sharedCase: SharedCaseDictionary = {
  clintPrompt: {
    phrases: [
      "O que você deseja criar?",
      "Crie um agente para atender leads",
      "Crie um funil de vendas",
      "Quero recuperar oportunidades perdidas",
    ],
  },
  clintAiSignature: { lead: "Você pensa,", bold: "a Clint faz" },
  clintCommandCloud: {
    ariaLabel: "Exemplos de comandos para a IA da Clint",
    rows: [
      ["crie um agente", "recupere carrinhos abandonados", "monte um funil", "crie um indicador"],
      ["analise as últimas vendas", "qual vendedor mais converte?", "segmente a lista fria", "agende uma reunião"],
      ["monte um follow-up", "mova negócios de etapa", "consulte o histórico do lead", "gere um dashboard"],
    ],
  },
  clintMeetingIntel: {
    title: "Reunião comercial",
    duration: "32 min · transcrição concluída",
    statusAnalyzing: "analisando",
    adherence: "aderência",
    objections: "objeções",
    actions: "ações",
  },
};
