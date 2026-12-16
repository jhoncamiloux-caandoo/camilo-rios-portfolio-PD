import type { AcquireDictionary } from "../acquire";

export const acquire: AcquireDictionary = {
  ch01: {
    sectionAriaLabel: "Acquire case introduction",
    eyebrow: "01 · Acquire",
    headingSegments: [
      { text: "How a single digital product concentrated ", highlight: false },
      { text: "79% of the demand", highlight: true },
      { text: " for the sales operation.", highlight: false },
    ],
    headingAriaLabel:
      "How a single digital product concentrated 79% of the demand for the sales operation.",
    paragraph:
      "More than building a landing page, the goal was to design an experience able to turn paid traffic into qualified conversations.",
    ctaLabel: "See the process",
    metrics: [
      { value: 37, suffix: "%", label: "Conversion" },
      { value: 10722, label: "Conversations" },
      { value: 79, suffix: "%", label: "of demand" },
    ],
    imageAlt: "Clint landing page: AI sales agent for WhatsApp",
    scrollLabel: "Scroll",
  },
  ch02: {
    sectionAriaLabel: "Project impact",
    eyebrow: "Before the process",
    title: "The impact comes before the process.",
    paragraph:
      "These numbers aren't the point of the case, they're the consequence of the Product Design decisions detailed below.",
    funnel: [
      { value: 28967, label: "clicks on paid media campaigns" },
      { value: 10722, label: "conversations started on WhatsApp" },
      { value: 37, suffix: "%", label: "conversion rate" },
      { value: 1.27, prefix: "$", decimals: 2, label: "per conversation started" },
      { value: 79, suffix: "%", label: "of all operation demand" },
    ],
    footnote:
      "Measured via Google Analytics and Meta Ads over one month of a specific WhatsApp AI campaign. Numbers tracked weekly by the traffic manager and reviewed monthly in a real meeting with paid traffic, data, and the designers.",
    title2: "These results didn't happen by chance.",
    paragraph2: "Below is the process that made them possible.",
  },
  ch03: {
    sectionAriaLabel: "Project context",
    eyebrow: "Context",
    title: "Translating technology into understanding.",
    paragraph:
      "Clint operates at the intersection of CRM, sales, marketing, automation, and acquisition. In this context, the digital experience needs to do more than present features: it needs to help the user understand value, recognize relevance, and move to the next action.",
    facts: [
      { label: "Client", value: "Clint" },
      { label: "Area", value: "CRM / Sales / Growth" },
      { label: "Role", value: "Senior Product Designer" },
      { label: "Focus", value: "Product · UX · CRO · Growth" },
      { label: "Team", value: "2 product designers", span: true },
    ],
  },
  ch04: {
    sectionAriaLabel: "The problem",
    eyebrow: "Problem",
    title: "When the value proposition isn't clear, every funnel step has to work harder.",
    intro: "The initial funnel read pointed to four frictions, later confirmed in discovery:",
    frictions: [
      "Too much information before any benefit",
      "Low clarity of the value proposition in the first seconds",
      "Visual hierarchy barely oriented toward the decision",
      "CTA disconnected from the context that builds trust",
    ],
    flowNodes: ["Traffic", "Landing", "Understanding", "Trust", "Action", "Conversion"],
  },
  ch05: {
    sectionAriaLabel: "Discovery",
    eyebrow: "Discovery",
    title: "Every decision started before Figma.",
    paragraph:
      "Before designing any interface, the team's two product designers mapped the context of the product, the market, and the people. The answers defined the entire architecture of the experience.",
    questions: [
      "What stops someone from clicking?",
      "What builds trust?",
      "Which information actually influences the decision?",
      "At what moment should the user be invited to talk?",
    ],
    steps: [
      { title: "ICP and sales team", description: "Interviews to understand the real objections heard every day in sales." },
      { title: "Market benchmark", description: "References from competitors and adjacent categories to identify trust patterns." },
      { title: "Google Analytics", description: "Behavior data from existing campaigns: sources, drop-offs, and funnel bottlenecks." },
      { title: "Microsoft Clarity", description: "Recorded sessions and heatmaps revealing how people actually navigated the page." },
      { title: "Hypotheses", description: "Every insight became a clear, measurable, revisable hypothesis." },
    ],
  },
  ch06: {
    sectionAriaLabel: "Insights",
    eyebrow: "Insight",
    title: "Three principles guided every decision from here on.",
    paragraph:
      "Interviews with the sales team, heatmaps, and campaign data from discovery converged into three principles.",
    insights: [
      { n: "01", title: "Clarity", description: "The user needs to quickly grasp the value before deciding." },
      { n: "02", title: "Hierarchy", description: "Content needs to follow the mental order of the decision, not the technical order of the product." },
      { n: "03", title: "Conversion", description: "The CTA needs to appear as a consequence of information, not as an interruption." },
    ],
  },
  ch07: {
    sectionAriaLabel: "Strategy",
    eyebrow: "Strategy",
    title: "Designing a conversion journey, not a list of sections.",
    paragraph:
      "Every section of the landing page was built to answer a specific objection, in the order it usually surfaces in the decision-maker's mind.",
    flowNodes: ["Acquisition", "Value proposition", "Proof", "Qualification", "Conversion"],
    pillars: [
      { title: "Reduce cognitive effort", description: "Clear visual hierarchy and direct UX writing: each fold communicates a single idea." },
      { title: "Increase trust", description: "Social proof and visual demonstration placed before every call to action." },
      { title: "Encourage action", description: "CTAs present throughout the journey, always after a moment of persuasion." },
    ],
  },
  ownership: {
    sectionAriaLabel: "What I delivered",
    eyebrow: "End-to-end delivery",
    title: "From the AI agent to the page's video, the whole flow went through me.",
    description: "This case wasn't just the layout. I designed and connected every piece the lead encounters, from the first click to the conversation with the agent.",
    steps: [
      { tag: "01 · AI", title: "AI agent", body: "I designed the behavior of the agent that receives leads from the page: qualifying questions, tone, and when to hand off to the team." },
      { tag: "02 · Page", title: "Landing page", body: "Structure, visual copy, and components of the LP, built to take visitors to the conversation with the agent." },
      { tag: "03 · Video", title: "LP videos", body: "I edited the videos on the page, from cuts to pacing, to explain the product in a few seconds." },
      { tag: "04 · Motion", title: "Animations", body: "I created the LP animations, which show the product working instead of just describing it." },
    ],
    videoTitle: "Landing page video, edited by me",
    videoCaption: "Video used on the landing page · editing: Jhon Camilo Rios",
  },
  ch08: {
    sectionAriaLabel: "Building the experience",
    eyebrow: "Construction",
    title: "Every element exists for a reason.",
    paragraph:
      "The three strategy pillars translated fold by fold. No component was added just for aesthetics: each one answers a specific objection in the journey.",
    sections: [
      {
        name: "Hero",
        decision:
          "Lead with the benefit, not the technology. The headline communicates the result the salesperson wants: closing more deals.",
        hypothesis:
          "Simplifying the hero and leading with the benefit would help more users grasp the value proposition within seconds.",
      },
      {
        name: "Benefits",
        decision:
          "Turn features into perceived outcomes. No technical jargon: each benefit describes a concrete gain for the operation.",
        hypothesis:
          "Perceived outcomes reduce cognitive load more than feature lists.",
      },
      {
        name: "Demonstration",
        decision:
          "Show the AI actually conversing in a simulated chat, instead of explaining in text how it works.",
        hypothesis:
          "A visual demonstration would reduce cognitive load more than a text explanation.",
      },
      {
        name: "Proof",
        decision:
          "Specific social proof: testimonials with business context, real numbers, and real names.",
        hypothesis: "Specific social proof would increase perceived credibility.",
      },
      {
        name: "Authority",
        decision:
          "Credibility elements placed before the final CTA: partners, results, and market presence.",
        hypothesis: "Perceived credibility lowers decision risk and unlocks action.",
      },
    ],
    hypothesisLabel: "Design hypothesis",
    sketchFocusSuffix: "in focus",
    closing:
      "One last decision remained, the one that mattered most to the final result: what happens after trust has already been built.",
  },
  ch09: {
    sectionAriaLabel: "The CTA decision",
    eyebrow: "CTA decision",
    title: "Reducing friction to increase conversions.",
    paragraph:
      "The decision that mattered most was replacing traditional forms with immediate WhatsApp conversations. The buttons were strategically distributed across the page, always appearing after moments of higher trust.",
    quote:
      "The user never has to hunt for a contact channel. The next step is always available.",
    journey: [
      { label: "Hero", cta: false },
      { label: "WhatsApp CTA", cta: true },
      { label: "Benefits", cta: false },
      { label: "WhatsApp CTA", cta: true },
      { label: "Social Proof", cta: false },
      { label: "WhatsApp CTA", cta: true },
      { label: "Authority", cta: false },
      { label: "Final CTA", cta: true },
    ],
    journeyCaption: "Each button appears exactly after a moment that reduces objections.",
    closing:
      "The WhatsApp click was only the beginning. What happened in the conversation next decided whether the lead moved forward or stopped there.",
  },
  ch10: {
    sectionAriaLabel: "Typebot conversational flow",
    eyebrow: "After the click",
    title: "The experience continued after the click.",
    paragraph:
      "The click didn't end the journey. It started a new stage: an AI agent in Typebot talked to the lead like an SDR, qualified them by profile, revenue, and need, and sent the conversation straight to the right salesperson inside the CRM.",
    chatHeaderTitle: "Qualification flow",
    chatHeaderStatus: "Typebot · active",
    chat: [
      { from: "bot", text: "Hi! Great to have you here. To route you to the right salesperson, what's your business segment?" },
      { from: "user", text: "I run a dental clinic." },
      { from: "bot", text: "Perfect! And what's the clinic's approximate monthly revenue?" },
      { from: "user", text: "Between $10k and $20k." },
      { from: "bot", text: "Great. Are you looking for a solution now, or researching for the future?" },
      { from: "user", text: "I need to solve this as soon as possible." },
      { from: "bot", text: "Got it! I'll connect you with the right salesperson. Pick the best time on the calendar below." },
    ],
    scheduleTitle: "Schedule a meeting",
    scheduleSubtitle: "Calendly · salesperson's availability",
    scheduleCta: "See calendar",
    chatCaption: "Representative example of the real qualification flow.",
    qualifiersLabel: "What the flow identifies in real time",
    qualifiers: [
      { label: "Profile", value: "Healthcare · Dentistry" },
      { label: "Revenue", value: "$10k to $20k / month" },
      { label: "Need", value: "Solve it as soon as possible" },
      { label: "Salesperson", value: "Automatically assigned by profile" },
    ],
    pipeline: ["Typebot (AI SDR)", "Calendly", "Right salesperson", "CRM"],
    resultParagraph:
      "The result: less friction for the user and much more qualified opportunities reaching the sales team.",
    screenshotAlt: "Typebot visual editor showing the real qualification and salesperson-routing flow",
    screenshotCaption:
      "The real flow built in Typebot's visual editor: every block is a qualification or routing decision for the right salesperson.",
  },
  ch11: {
    sectionAriaLabel: "Continuous optimization",
    eyebrow: "Continuous optimization",
    title: "Launch was only the beginning.",
    paragraph:
      "The conversation qualified the lead; the page itself was never finished. It kept evolving based on real user behavior.",
    gaCardTitle: "Google Analytics",
    gaCardTag: "Conversion",
    gaCardCaption: "Conversion rate evolution across iterations",
    clarityCardTitle: "Microsoft Clarity",
    clarityCardTag: "Heatmap",
    clarityCardCaption: "Attention zones and clicks mapped from real sessions",
    insights: [
      { tool: "Microsoft Clarity", finding: "Recorded sessions and heatmaps revealed behavior patterns and hesitation points." },
      { tool: "Google Analytics", finding: "Acquisition funnels showed the real bottlenecks of the journey, fold by fold." },
      { tool: "Data-driven iterations", finding: "Copy adjustments, element repositioning, and visual hierarchy changes, always starting from a hypothesis." },
    ],
    cycle: ["Observation", "Hypothesis", "Implementation", "Measurement", "Learning"],
    newHypothesisLabel: "New Hypothesis",
    closing: "No improvement was based on opinion. All of them were guided by data.",
  },
  ch12: {
    sectionAriaLabel: "Result and learning",
    eyebrow: "Result",
    title: "The landing page became the operation's main acquisition asset.",
    bigNumberCaption: "of all operation demand passed through this experience",
    barLabelLeft: "This landing page",
    barLabelRight: "Other channels",
    paragraph:
      "Clarity converted more than complexity. Every WhatsApp button, placed at the right moment, sustained this result, and the continuous optimization process kept the number climbing after launch.",
    ctaLabel: "See the live landing page",
  },
  nextCase: {
    eyebrow: "Next case",
    title: "02 · Intelligence: designing AI experiences for sales teams.",
    description:
      "How to turn models, automations, and recommendations into understandable, controllable interactions.",
  },
};
