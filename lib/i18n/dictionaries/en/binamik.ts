import type { BinamikDictionary } from "../binamik";

export const binamik: BinamikDictionary = {
  nav: { label: "Binamik · Xpert & Orb" },
  chapters: {
    navLabel: "Case chapters",
    items: [
      { id: "problema", label: "Problem" },
      { id: "pesquisa", label: "Research" },
      { id: "xpert", label: "Xpert" },
      { id: "alerta", label: "Age alert" },
      { id: "orb", label: "Orb" },
      { id: "sistema", label: "Design system" },
      { id: "plataforma", label: "Platform" },
      { id: "resultado", label: "Results" },
    ],
  },
  roleTags: { mine: "My role", joint: "Together with the team", project: "Project result" },
  video: { pause: "Pause video", play: "Play video" },
  hero: {
    ariaLabel: "Binamik case introduction",
    eyebrow: "Case · Binamik · 2023",
    title: "The AI that keeps travelers from missing their tours.",
    subtitle:
      "Binamik's Xpert and Orb: the e-commerce that builds itineraries with no schedule conflicts and the platform that runs the operation behind it.",
    stats: [
      { value: 22, prefix: "+", suffix: "%", label: "in online sales for a travel agency", context: "in the 3 months after launch" },
      { value: 30, prefix: "−", suffix: "%", label: "in post-sale issues", context: "in the 3 months after launch" },
      { value: 46, prefix: "−", suffix: "%", label: "in task time on the availability map", context: "in a test with 8 travel agents" },
    ],
    meta: [
      { label: "My role", value: "UX/UI Designer on the design team led by Juan H. Ramirez" },
      { label: "What I did", value: "User research, information architecture, prototypes, UI, user testing, design system and brand design" },
      { label: "Products", value: "Binamik Xpert (AI e-commerce) and Binamik Orb (B2B management SaaS)" },
    ],
    heroAlt: "Binamik Orb on desktop and mobile, with the availability map and the experience list",
    scrollHint: "See the story",
  },
  problem: {
    ariaLabel: "The problem",
    eyebrow: "01 · The problem",
    title: "A missed tour doesn't come back.",
    body1:
      "Bonito, in Brazil, runs on scheduled experiences: river floating, waterfalls, caves. If one tour runs late, the next one is lost. Bonitour, with 30 years in the market and more than 1 million customers, created Roteiro Fácil in 2017, an AI that arranges the itinerary by each activity's duration and the travel time between them.",
    body2:
      "I knew this problem from the inside: I worked at Bonitour from 2017 to 2023. At Binamik, that AI became a product. Xpert was born, sold to tourism companies and to people who want to offer experiences in their own city.",
    facts: [
      { value: "30 years", label: "of Bonitour in the market" },
      { value: "1M+", label: "customers served" },
      { value: "2017", label: "Roteiro Fácil is born" },
    ],
    challengeTitle: "The challenge was twofold",
    challenges: ["Rebuild the e-commerce where travelers build and buy their itinerary.", "Create the platform for sellers: operations, bookings and finances."],
  },
  research: {
    ariaLabel: "Research",
    eyebrow: "02 · Research",
    title: "Why did people give up before buying?",
    description:
      "We ran interviews with travelers and travel agents, a heuristic evaluation, a review of support tickets, Hotjar heatmaps and Google Analytics funnels.",
    methods: ["Interviews", "Heuristic evaluation", "Support tickets", "Hotjar", "Google Analytics", "Card sorting"],
    groups: [
      { title: "Travelers", items: ["Didn't trust the price.", "Struggled to add experiences.", "Got confused by the summary.", "Didn't understand the dates of experiences already added."] },
      { title: "Travel agents", items: ["Lunch and transport were hidden in the price.", "Weight and height restrictions didn't show.", "Minimum age was the top cause of complaints and itinerary changes."] },
    ],
    compareAlt: "Comparison between Roteiro Fácil, from 2017, and the new Xpert",
    compareCaption: "From Roteiro Fácil (2017) to Xpert: the same intelligence, now with a visible, editable itinerary.",
    boardAlt: "Card sorting board organizing the platform's information",
    boardCaption: "Card sorting to organize what travelers need to see before deciding.",
  },
  xpert: {
    ariaLabel: "The heart of Xpert",
    eyebrow: "03 · The heart of Xpert",
    title: "The itinerary rearranges itself with every tour.",
    description:
      "Every experience added reorganizes the itinerary in real time: duration, travel time and order by day and hour. Cards show restrictions and what's included, and the price is itemized.",
    figureAlt: "Illustrative example: three tours enter the itinerary, a schedule conflict appears and Xpert rearranges everything across two days.",
    figureCaption: "Illustrative example of how Xpert resolves a schedule conflict.",
    testsTitle: "What usability testing changed",
    tests: ["Clearer alerts, right where the decision happens.", "An easier-to-read timeline.", "Options to save, share and clear the itinerary, requested in interviews."],
    storeAlt: "Xpert store with the experience list and the itinerary built alongside",
    cardsAlt: "Experience cards with restrictions, included services and alerts",
    alert: {
      eyebrow: "04 · A child left out of the tour",
      title: "Warn before the mistake, not after the purchase.",
      body: "Many parents bought activities with a minimum age without noticing. The answer was to warn at 4 moments, always in yellow, with the same language.",
      steps: ["On the experience card", "When adding to the itinerary", "In the itinerary summary", "At purchase confirmation"],
      badge: "Minimum age: 8",
    },
  },
  orb: {
    ariaLabel: "Binamik Orb",
    eyebrow: "05 · Orb",
    title: "The operation behind the sale.",
    intro: "This is the part I owned: the availability map, bookings and invoices.",
    mapTitle: "Availability map",
    mapBody:
      "The capacity of every time slot on a single screen, white for available and purple for booked, with rows that expand to show details without losing context.",
    mapStat: { value: 46, prefix: "−", suffix: "%", label: "in average task time", context: "in a usability test with 8 travel agents" },
    mapAlt: "Orb availability map showing each time slot's occupancy and an expanded row with details",
    items: [
      { title: "Bookings", body: "Every booking gets a unique code that ties together customer, products and payment, so support finds everything instantly." },
      { title: "Invoices", body: "Sales, partial payments and debts in one dashboard, broken down by payment method, taxes and fees, with each invoice linked to its booking." },
    ],
    tablesAlt: "Orb booking and invoice screens",
  },
  system: {
    ariaLabel: "Design system",
    eyebrow: "06 · Design system",
    title: "One system for two products.",
    body:
      "Both products had to speak the same language. I built and maintained the design system in Figma, with tokens, auto-layout and grids for desktop, tablet and mobile. Every component we created was standardized and published in Storybook, and the same component came to serve the e-commerce, the back office and Orb.",
    points: [
      { title: "Figma", body: "Color, typography and spacing tokens, with auto-layout and responsive grids." },
      { title: "Storybook", body: "Every component created, standardized and documented for the development team." },
      { title: "Handoff", body: "Less time between design and code, because the piece already existed on both sides." },
    ],
    imageAlt: "Xpert white-label store across screens, built with the same design system",
  },
  platform: {
    ariaLabel: "From product to platform",
    eyebrow: "07 · Platform",
    title: "From product to platform.",
    description: "For partners, the back office became the place to sell.",
    items: [
      { title: "No-code white-label store", body: "Colors, logo, languages (Portuguese, English and Spanish), Google Analytics, Pixel and WhatsApp." },
      { title: "Experiences by status", body: "With a safeguard that prevents deactivating an experience still in active itineraries." },
      { title: "Adjustable itinerary engine", body: "Simple controls to tune the AI, with a real-time preview." },
    ],
    images: [
      { src: "backoffice-dashboard", alt: "Back office dashboard with traffic, cart abandonment and best-selling experiences" },
      { src: "backoffice-experiencias", alt: "Back office experience management organized by status" },
      { src: "backoffice-roteirizacao", alt: "Xpert itinerary engine settings with simple controls" },
    ],
    flowsAlt: "Map of the back office and e-commerce areas",
  },
  results: {
    ariaLabel: "Results",
    eyebrow: "08 · Results",
    title: "What changed.",
    cards: [
      { kind: "growth", value: 22, prefix: "+", suffix: "%", label: "in online sales for a travel agency", context: "in the 3 months after launch", before: "before", after: "after" },
      { kind: "tickets", value: 30, prefix: "−", suffix: "%", label: "in post-sale issues", context: "in the 3 months after launch" },
      { kind: "timer", value: 46, prefix: "−", suffix: "%", label: "in average task time", context: "on the availability map, tested with 8 agents", before: "before", after: "after" },
      { kind: "system", label: "Faster handoff", context: "every component standardized and published in Storybook", grid: "Storybook" },
    ],
  },
  learning: {
    ariaLabel: "Learning",
    eyebrow: "What I learned",
    title: "In an AI product, design isn't in the algorithm.",
    body: "It's in making people trust what it decides: showing why, warning before the mistake and leaving the final decision to the buyer.",
  },
  nextCase: {
    eyebrow: "Next case",
    title: "Clint Website 2026",
    description: "Selling AI to people who distrust AI: from goals and journey to shipped code.",
  },
};
