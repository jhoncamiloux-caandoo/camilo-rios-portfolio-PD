import type { IntelligenceDictionary } from "../intelligence";

export const intelligence: IntelligenceDictionary = {
  ch01: {
    ariaLabel: "Introduction to the Intelligence case",
    eyebrow: "02 · Intelligence",
    title: "One intelligence. Your entire operation.",
    description:
      "How to turn models, automations, and recommendations into experiences that are understandable, actionable, and controllable by the user.",
    tags: ["AI UX", "Product Design", "Automation", "Growth"],
    teamNote:
      "Team: 2 product designers, defining agent behavior in partnership with the engineering team.",
    heroImageAlt: "Clint platform with the AI copilot",
    crm: {"pipeline": "Sales · AI funnel", "cols": ["AI prospecting", "AI qualification", "AI follow-up", "Won"], "moved": "AI moved {name} to {col}", "actions": ["{name} arrived via WhatsApp", "AI qualified {name} on WhatsApp", "AI scheduled a follow-up with {name}", "AI closed the deal with {name}"], "agent": "AI agent"},
  },
  ch02: {
    ariaLabel: "The problem with AI without UX",
    eyebrow: "Problem",
    title: "AI shouldn't add complexity to a product that's supposed to simplify.",
    withoutUxLabel: "Without UX",
    withoutUxNodes: ["User", "Prompt", "AI", "?", "Result"],
    designedLabel: "Designed experience",
    designedNodes: ["Intent", "Context", "AI", "Recommendation", "Human validation", "Action", "Feedback"],
  },
  ch03: {
    ariaLabel: "AI experience architecture",
    eyebrow: "AI Experience Architecture",
    title: "Every state of the model needs an interface decision.",
    description:
      "From the user's intent to the feedback that refines the next cycle: eight states, eight design decisions.",
    states: [
      { title: "Input", description: "The user describes what they need in natural language, with no form and no technical fields." },
      { title: "Context", description: "The system gathers conversation history, CRM data, and funnel stage before responding." },
      { title: "Processing", description: "The model interprets the intent and decides which action, agent, or flow applies." },
      { title: "Result", description: "A recommendation is generated, never an irreversible action taken alone." },
      { title: "Confidence / explanation", description: "The interface shows why that recommendation appeared, not just what to do." },
      { title: "Human validation", description: "The salesperson approves, edits, or rejects before anything reaches the customer." },
      { title: "Action", description: "Only after validation is the message sent, the meeting booked, or the deal moved forward." },
      { title: "Feedback", description: "The outcome of the action feeds back into the model, refining the next recommendation." },
    ],
  },
  ch04: {
    ariaLabel: "Human in the loop",
    eyebrow: "Human in the loop",
    title: "AI recommends. The user decides.",
    description:
      "No automation acts alone on a salesperson's behalf. The interface was designed so AI speeds up the decision, without ever replacing human judgment.",
    considerations: ["Control", "Transparency", "Trust", "Feedback", "Error", "Reversibility"],
    flow: {
      aiSuggests: "AI suggests",
      userDecides: "User decides",
      approve: "Approve",
      edit: "Edit",
      reject: "Reject",
      actionExecuted: "Action executed",
    },
  },
  ch05: {
    ariaLabel: "Scroll-guided product demo",
    eyebrow: "From conversation to decision",
    title: "One patient, from first message to dashboard.",
    description: "Scroll and follow a patient inside Clint: the WhatsApp conversation becomes a card, a task, an appointment, and a metric, on the same screen.",
    nicheNote: "Example: a clinic. The same agent qualifies and books in real estate, schools, gyms, and any business that sells through WhatsApp.",
    steps: [
      { title: "The patient messages on WhatsApp", body: "The message lands on the same screen the front desk works on. No switching tabs, no phone in hand." },
      { title: "The card is created in the CRM", body: "Contact, channel, and history become a card in New contact, automatically." },
      { title: "AI creates the next task", body: "Aura reads the conversation and leaves the next step ready for the front desk." },
      { title: "The patient books", body: "Time agreed in the chat, card moved to Booked." },
      { title: "The dashboard updates", body: "One click on Dashboard and the operation shows up in plain language: who booked, who came, who missed." },
    ],
    hint: "Scroll to follow",
    demo: {"cols": ["New contact", "Booked", "Confirmed", "Follow-up", "Reactivation"], "tags": {"instagram": "Instagram", "site": "Website", "mon": "Mon 09/28", "tue": "Tue 09/29", "confirmed": "Confirmed", "ret15": "Follow-up 15d", "ret30": "Follow-up 30d", "m8": "8 months", "y1": "1 year"}, "task": "Send assessment times · today, 2:00 pm", "sched": "Thu, 10/01 · 10:00 am", "clinic": "Smile Clinic", "crumb": "Patients", "patients": "patients", "addPatient": "Patient +", "kpis": [["Appointments booked", "This month"], ["Patients seen", "90% showed up"], ["No-shows", "4 fewer than August"], ["Patients reactivated", "Back after 6+ months"]], "kpiUp": "+1 now · Ana Beatriz", "dash": "Dashboard", "dashChip": "Clinic operations", "thisMonth": "This month", "allPros": "All professionals", "chart1": "Appointments booked vs. completed", "scheduled": "Booked", "done": "Completed", "today": "Today", "chart2": "Where patients come from", "referral": "Referral", "chart3": "When patients message most", "less": "less", "more": "more", "days": ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], "chart4": "Attendance rate", "gaugeSub": "186 of 207 patients came", "gaugeMeta": "Clinic goal: 92%", "input": "Type a message…", "stepOf": "Step {n} of 5", "capTitle": "One patient, start to finish", "capDesc": "Scroll to follow a patient's journey inside Clint.", "convo": [["Hi, good afternoon! I saw your Instagram post about whitening and got curious", "1:42 pm"], ["But my teeth are a bit sensitive, can I still do it?", "1:42 pm"], ["Hi, Ana! This is Camila from Smile Clinic. So glad you reached out", "1:44 pm"], ["Yes, you can. The assessment is exactly for looking at that sensitivity carefully and finding the best path for you", "1:45 pm"], ["Oh, what a relief. I'll admit I'm a little afraid it'll hurt haha", "1:47 pm"], ["Totally understand. Dr. Paula is very gentle and explains everything first. I have Thursday at 10 am or Friday at 4:30 pm, which works better?", "1:48 pm"], ["Thursday at 10 is perfect", "1:50 pm"], ["All set: Thursday, 10/01, at 10 am. I'll send you a reminder here the day before", "1:51 pm"], ["Thank you, Camila! See you Thursday", "1:51 pm"]]},
    ctaText: "See the full experience on the site built for clinics.",
    ctaButton: "See the clinics site",
  },
  ch06: {
    ariaLabel: "Reach and results",
    eyebrow: "Same architecture, more roles",
    title: "One system, ten different roles in the operation.",
    description:
      "The same copilot that follows the sales conversation covers nine other fronts of the operation, each with the level of autonomy the situation calls for: routine tasks go straight through, higher-risk decisions still pass through a person.",
    agents: [
      { nome: "Service agent", faz: "Handles WhatsApp support and routes the customer to what they need." },
      { nome: "Pre-sales", faz: "Qualifies the lead and books it with the right salesperson." },
      { nome: "Salesperson", faz: "Presents, handles objections, sends the payment link." },
      { nome: "Consultant", faz: "Understands the need before recommending the solution." },
      { nome: "Collections", faz: "Reminds about due dates, resends the invoice, and negotiates late payments." },
      { nome: "Support", faz: "Resolves the customer's question and escalates to the team when needed." },
      { nome: "Reception", faz: "Books, confirms attendance, and reschedules, without needing someone available for it." },
      { nome: "Follow-up", faz: "Comes back to whoever stopped responding, at the right time, without forgetting." },
      { nome: "Post-sale", faz: "Follows up with the new customer, gathers feedback, and opens up repurchase." },
      { nome: "Research", faz: "Runs the satisfaction survey and organizes the responses." },
    ],
    agentActiveLabel: "active agent",
    recreationCaption: "Faithful recreation of Clint's real agent-creation components.",
    agentsEyebrow: "AI Agents",
    rotatingRoleSuffix: "is now an AI agent.",
    cardDescription:
      "Handles every contact as soon as it arrives, qualifies and routes it, with the same human control over every decision.",
    promptPhrases: [
      "A pre-sales agent",
      "A collections agent",
      "A support agent",
      "A reception agent",
    ],
    realAgentImageAlt:
      "Real Clint screen testing and configuring an AI agent, with commands in chat bubbles",
    realAgentCaption:
      "Real platform screen: an agent being tested and configured before going into production.",
    resultLabel: "Results in practice",
    resultDescription:
      "The agents helped the operation reach these numbers. Each one's behavior was designed by the designers, built by the engineering team, and configured case by case from the data each customer brought during rollout.",
    metrics: [
      { value: 21, suffix: "x", label: "more likely to qualify" },
      { value: 60, suffix: "%", label: "of sales after the 5th contact" },
      { value: 30, prefix: "+", suffix: "%", label: "more meetings booked in-chat" },
      { value: 10, prefix: "+", suffix: "%", label: "revenue that was already being lost" },
    ],
    metricsCaption: "Averages reported by the Clint platform itself to its customers.",
  },
  nextCase: {
    eyebrow: "Next case",
    title: "03 · Scale: building a system to scale Growth.",
    description: "How visual and operational standards speed up experiments without losing consistency.",
  },
};
