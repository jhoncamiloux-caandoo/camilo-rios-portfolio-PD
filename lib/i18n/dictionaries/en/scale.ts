import type { ScaleDictionary } from "../scale";

export const scale: ScaleDictionary = {
  ch01: {
    ariaLabel: "Introduction to the Scale case study",
    eyebrow: "03 · Scale",
    title: "Building a system to scale Growth.",
    description:
      "How to turn visual and operational patterns into shared infrastructure that speeds up experiments without losing consistency.",
    tags: ["Design System", "Growth", "UX/UI", "Figma", "Storybook"],
    team: "Team: 2 product designers.",
    chipSalesFunnel: "Build a sales funnel",
    chipAttendContacts: "Reply to contacts",
    ctaCreateAgent: "Create your agent",
    ctaBadgeNew: "new",
    ctaTalkToConsultant: "Talk to a consultant",
  },
  ch02: {
    ariaLabel: "The problem with scale without a system",
    eyebrow: "Problem",
    title:
      "Growth multiplies the number of experiences. Without a system, it multiplies rework too.",
    beforeLabel: "Before",
    beforeItems: ["Button A", "Button B", "Button C", "Card A", "Card B", "Card C"],
    systemLabel: "System",
    systemNodes: ["Token", "Component", "Pattern", "Screen", "Experiment"],
  },
  ch03: {
    ariaLabel: "Design system architecture",
    eyebrow: "Design system architecture",
    title: "One decision at the token, inherited by the whole product.",
    description:
      "Every layer exists so the one above never has to think about the one below. The designer picks a token; the entire product inherits the decision.",
    nodes: ["Tokens", "Components", "Screens", "Product"],
  },
  ch04: {
    ariaLabel: "The design system's real tokens",
    eyebrow: "Tokens",
    title: "The product's single source of truth.",
    description:
      "These are the real values in production: the same palette and type scale (Poppins) used across every page at Clint.",
    colorsLabel: "Colors",
    colors: [
      { name: "Background", hex: "#060309" },
      { name: "Dark panel", hex: "#0d0d12" },
      { name: "CTA purple", hex: "#2d1c7f" },
      { name: "Magenta badge", hex: "#a600ff" },
      { name: "Icon purple", hex: "#8800ff" },
      { name: "Badge blue", hex: "#3739ad" },
      { name: "Stat lilac", hex: "#d1a6ff" },
      { name: "Number lilac", hex: "#a787ff" },
      { name: "Icon green", hex: "#B6FFC1" },
      { name: "Chip green", hex: "#43d97b" },
    ],
    gradientsLabel: "Gradients",
    gradients: [
      { name: "hero bar", css: "linear-gradient(90deg, #CF75FF 0%, #A1D8FF 50%, #E95BFF 100%)" },
      { name: "standard bar", css: "linear-gradient(100deg, #CF75FF 0%, #FF9D5C 30%, #A1D8FF 70%, #7B9BFF 100%)" },
      { name: "section 3 frame", css: "linear-gradient(115deg, #A85FFF 0%, #E95BFF 40%, #8FB4FF 75%, #6AA6FF 100%)" },
    ],
    typographyLabel: "Typography · Poppins",
    typeScale: [
      { label: "H1 Hero", size: "52px" },
      { label: "H2 Section", size: "39px" },
      { label: "H3 Block", size: "24px" },
      { label: "Subtitle", size: "17.5px" },
      { label: "Body", size: "13–15px" },
      { label: "Eyebrow / badge", size: "12px caps" },
    ],
    systemNote:
      "Beyond Clint's visual identity, this is the layer every well-built Design System adds: a systematic scale of spacing, radius, and shadow so any new page is born consistent, with no ad-hoc decisions.",
    spacingLabel: "Spacing",
    gridLabel: "Grid & container",
    grid: [
      { label: "Max container", value: "1200px" },
      { label: "Gutter", value: "24px" },
      { label: "Breathing room between sections", value: "96px (72px in compact blocks)" },
    ],
    radiusLabel: "Radius",
    radius: [
      { name: "xs", px: 8 },
      { name: "sm", px: 12 },
      { name: "md (icon-box)", px: 16 },
      { name: "lg (card)", px: 20 },
      { name: "xl (dark block)", px: 24 },
      { name: "2xl (full-width)", px: 28 },
      { name: "pill (CTA)", px: 999 },
    ],
    shadowsLabel: "Shadows",
    shadows: [
      { name: "sm", css: "0 1px 3px rgba(0,0,0,.3), 0 4px 16px rgba(0,0,0,.35)" },
      { name: "md", css: "0 14px 40px -14px rgba(0,0,0,.5)" },
      { name: "lg", css: "0 34px 80px -24px rgba(0,0,0,.6)" },
      { name: "brand", css: "0 8px 28px -10px rgba(166,0,255,.5)" },
    ],
  },
  ch05: {
    ariaLabel: "Design system components",
    eyebrow: "Components",
    title: "One component, every page.",
    description:
      "Edit a file in components/ and the change shows up on every page that uses it. These are faithful recreations of the real components in production, same palette, same behavior, and every new campaign inherits it without waiting on handoff.",
    panels: [
      {
        name: "CTAButton",
        file: "components/CTAButton.dc.html",
        description:
          "Props: label, badge, variant (primary | outline). Primary uses a purple gradient with glow; outline is reserved for secondary actions.",
      },
      {
        name: "PromptBar",
        file: "components/PromptBar.dc.html",
        description:
          "A prompt bar with a gradient border and animated typing: the same piece repeats in the hero and inside the product.",
      },
      {
        name: "AgentChip",
        file: "components/AgentChip.dc.html",
        description:
          "Props: label, variant (compact | large), icon. Used for quick action suggestions across the whole platform.",
      },
      {
        name: "ChatBubble",
        file: "components/ChatBubble.dc.html",
        description:
          "A conversation bubble with a circular or square avatar: the visual piece that carries the entire product narrative around WhatsApp.",
      },
    ],
    ctaCreateAgent: "Create a Pre-sales agent",
    ctaBadgeNew: "new",
    ctaDownloadApp: "Download app",
    chipSalesFunnel: "Build a sales funnel",
    chipAttendContacts: "Reply to contacts",
    chatMessage: "I want to know how it works",
    chatTime: "10:45 PM",
  },
  ch06: {
    ariaLabel: "Design system AI components",
    eyebrow: "AI Components",
    title: "A vocabulary of its own for explaining AI without turning into a generic chatbot.",
    description:
      "Every AI product at Clint needs to communicate the same promise in different ways. Instead of reinventing it on every page, the system has three reusable pieces for that.",
    signatureTitle: "AI Signature",
    signatureTag: "data-ai-intro",
    signatureDescription:
      "The line that sums up the product's promise before any proof: a person describes it, Clint executes it.",
    cloudTitle: "Command Cloud",
    cloudTag: "pure CSS · no JS",
    cloudDescription:
      "Shows the breadth of the AI without stacking cards: three lanes of real commands drift across the brand, pausing on hover.",
    meetingTitle: "Meeting Intelligence",
    meetingTag: "text + product",
    meetingDescription:
      'Turns an abstract promise ("AI analyzes your meetings") into a visible product: transcript, score, and insight together, with no video required.',
    meetingPoints: [
      "The objection that comes up most and kills the sale.",
      "The next steps agreed on with each lead.",
      "The pattern behind the calls that convert best.",
    ],
  },
  ch07: {
    ariaLabel: "Design system governance",
    eyebrow: "Governance",
    title: "A Design System isn't just UI. It's the rule for who can change what.",
    description:
      "In Clint's system, every component carries a state, a source of truth, and an automated audit. It's that discipline, not the palette itself, that extends to any new product.",
    statesLabel: "A component's states",
    states: [
      { label: "experimental", desc: "Can change. Don't treat it as a core dependency without a heads-up." },
      { label: "stable", desc: "A public contract. A breaking change requires a major version." },
      { label: "deprecated", desc: "Keeps working during migration and points to its replacement." },
      { label: "removed", desc: "No longer exists in the implementation; lives on only in the changelog." },
    ],
    gateLabel: "Definition of Done for any change",
    gate: [
      "Uses existing tokens and components, or documents why a new contract is needed.",
      "Updates the canonical implementation, never just the demo.",
      "Updates the registry when a component is added, renamed, or removed.",
      "Updates the showcase when appearance, anatomy, or usage changes.",
      "Updates the changelog when it affects anyone consuming the system.",
      "Passes the automated sync audit.",
    ],
    debtLabel: "Technical debt can only go down",
    debtDescription:
      "A hand-written color instead of a token is debt. Instead of pretending it doesn't exist, a baseline freezes the current number: it can never go up, and every reduction becomes a line in the changelog.",
    debtTableHeaders: {
      file: "File",
      hardcodedColors: "Hardcoded colors",
      exposedPrimitives: "Exposed primitives",
    },
    debtRows: [
      { file: "components.css", colors: 15, primitives: 23 },
      { file: "effects.css", colors: 9, primitives: 0 },
      { file: "lp.js", colors: 2, primitives: 0 },
    ],
    experimentNote:
      'Not every experiment survives. An early version of "integrations" was tested in the showcase, flagged for replacement, and never made it into the official registry. The system documented the swap instead of hiding the attempt.',
  },
  ch08: {
    ariaLabel: "Design System connected to Growth",
    eyebrow: "Design System connected to Growth",
    title: "A Design System only matters if it speeds up the next experiment.",
    description:
      "That's the difference between a generic Design System case study and one aligned with a Growth positioning: the system exists so every new campaign starts halfway there.",
    nodes: ["Design System", "Reusable components", "Landing page / Campaign", "Experiment", "Learning", "Iteration"],
  },
  ch09: {
    ariaLabel: "Bridge between design and development",
    eyebrow: "Figma → Storybook",
    title: "The bridge between design and development.",
    description:
      "Tokens and variants are born in Figma and become the reference the development team consults to implement each component. The goal is collaboration, not an automated integration between tools.",
    nodes: ["Figma", "Tokens", "Component", "Storybook", "Product"],
  },
  tokenLayers: {
    ariaLabel: "Token layers",
    eyebrow: "Token architecture",
    title: "Three layers, one decision at a time.",
    description: "Primitives hold the raw value, semantics say what they're for, and component tokens bind it all to the piece. Changing the theme means changing one layer, not hunting hex codes.",
    layers: [{ name: "Primitive", hint: "raw value" }, { name: "Semantic", hint: "usage intent" }, { name: "Component", hint: "applied to the piece" }],
    contrastLabel: "WCAG contrast",
    passLabel: "Passes AA",
    failLabel: "Fails",
    contrastNote: "Computed live from the tokens. The brand purple fails as text on dark, which is why a separate text token exists.",
  },
  playground: {
    ariaLabel: "Component playground",
    eyebrow: "Playground",
    title: "Live components, in every state.",
    description: "Not screenshots: every piece below is running code. Switch state, variant, and size, inspect the anatomy and the code engineering receives.",
    componentsLabel: "Components",
    stateLabel: "State",
    variantLabel: "Variant",
    sizeLabel: "Size",
    anatomyLabel: "Show anatomy",
    codeLabel: "Code",
    tokensLabel: "Tokens used",
    states: {"default": "Default", "hover": "Hover", "focus": "Focus", "disabled": "Disabled", "loading": "Loading", "error": "Error"},
    demo: {"button": "Create agent", "inputLabel": "Work email", "inputPlaceholder": "you@company.com", "inputHelp": "Used to send the invite.", "inputError": "Enter a valid email.", "selectLabel": "Funnel stage", "selectOptions": ["Prospecting", "Qualification", "Negotiation"], "switchLabel": "AI support", "checkboxLabel": "Notify the rep", "badges": ["Active", "Draft", "Paused", "Error"], "toastTitle": "Agent published", "toastBody": "Clara is already answering on WhatsApp.", "tabs": ["Overview", "Configure", "Test"], "tooltip": "Duplicate agent", "modalTitle": "Pause automation?", "modalBody": "The agent stops replying and conversations go back to the team.", "modalConfirm": "Pause", "modalCancel": "Cancel", "emptyTitle": "No agents yet", "emptyBody": "Create the first one and it starts answering in minutes."},
    ctaTitle: "Want to see the system from the inside?",
    ctaDescription: "I'll walk you through the Figma file, the docs, and how the team uses it day to day in a quick call.",
    ctaPrimary: "Book a call",
    ctaSecondary: "Download résumé",
  },
  ch10: {
    ariaLabel: "Result of the system",
    eyebrow: "Result",
    title: "A shared system makes every new page faster to build.",
    description:
      "Ready-made tokens and components remove the repeated visual decisions on every new page, and that also changes how AI agents work inside the project.",
    speedCaption: "faster to build the same page",
    speedSource:
      "Controlled study by Sparkbox: 8 developers built the same form twice, once from scratch and once reusing IBM's Carbon Design System.",
    timeComparison: [
      { label: "From scratch", value: "4h12m" },
      { label: "With a Design System", value: "2h" },
    ],
    aiTokensCaption: "fewer tokens for an AI agent to generate the same interface",
    aiTokensSource:
      "Our own estimate, not a published study: writing a section from scratch (colors, spacing, states, responsive) costs 1,200–2,000 tokens; importing a ready-made component costs 150–300.",
  },
  nextCase: {
    eyebrow: "See another case",
    title: "01 · Acquire: designing Clint's acquisition journey.",
    description: "CRO and Product Design turning touchpoints into conversion.",
  },
};
