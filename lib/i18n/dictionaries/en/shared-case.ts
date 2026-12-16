import type { SharedCaseDictionary } from "../shared-case";

export const sharedCase: SharedCaseDictionary = {
  clintPrompt: {
    phrases: [
      "What do you want to create?",
      "Create an agent to handle leads",
      "Build a sales funnel",
      "I want to recover lost opportunities",
    ],
  },
  clintAiSignature: { lead: "You think it,", bold: "Clint builds it" },
  clintCommandCloud: {
    ariaLabel: "Example prompts for Clint's AI",
    rows: [
      ["create an agent", "recover abandoned carts", "build a funnel", "create a dashboard metric"],
      ["analyze recent sales", "which rep converts most?", "segment the cold list", "schedule a meeting"],
      ["build a follow-up", "move a deal to another stage", "check the lead's history", "generate a dashboard"],
    ],
  },
  clintMeetingIntel: {
    title: "Sales call",
    duration: "32 min · transcription complete",
    statusAnalyzing: "analyzing",
    adherence: "adherence",
    objections: "objections",
    actions: "actions",
  },
};
