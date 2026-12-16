import type { SharedCaseDictionary } from "../shared-case";

export const sharedCase: SharedCaseDictionary = {
  clintPrompt: {
    phrases: [
      "¿Qué quieres crear?",
      "Crea un agente para atender leads",
      "Crea un embudo de ventas",
      "Quiero recuperar oportunidades perdidas",
    ],
  },
  clintAiSignature: { lead: "Tú lo piensas,", bold: "Clint lo hace" },
  clintCommandCloud: {
    ariaLabel: "Ejemplos de comandos para la IA de Clint",
    rows: [
      ["crea un agente", "recupera carritos abandonados", "arma un embudo", "crea un indicador"],
      ["analiza las últimas ventas", "¿qué vendedor convierte más?", "segmenta la lista fría", "agenda una reunión"],
      ["arma un follow-up", "mueve un negocio de etapa", "consulta el historial del lead", "genera un dashboard"],
    ],
  },
  clintMeetingIntel: {
    title: "Reunión comercial",
    duration: "32 min · transcripción completa",
    statusAnalyzing: "analizando",
    adherence: "adherencia",
    objections: "objeciones",
    actions: "acciones",
  },
};
