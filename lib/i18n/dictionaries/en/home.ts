import type { HomeDictionary } from "../home";

export const home: HomeDictionary = {
  common: {
    backToPortfolio: "Portfolio",
    backToPortfolioAria: "Go to Jhon Camilo Rios's portfolio",
    skipToContent: "Skip to content",
  },
  header: {
    navLinks: { impact: "Impact", cases: "Cases", blog: "Blog", contact: "Contact" },
    logoAria: "Back to Jhon Camilo Rios's portfolio home",
    navAriaDesktop: "Main navigation",
    navAriaMobile: "Mobile navigation",
    menuOpenAria: "Open menu",
    menuCloseAria: "Close menu",
  },
  hero: {
    eyebrow: "Senior Product Designer · UX, Growth & AI",
    title: "I design products people understand and businesses can measure.",
    subtitle: "10 years bringing research, interface, data and AI together to turn complex problems into simple experiences.",
    ctaCases: "View projects",
    ctaContact: "Get in touch",
    ctaResume: "Resume",
    ctaJourneyShort: "Journey",
    ctaJourneyFull: "See My Journey",
  },
  resultsList: {
    detailsAriaPrefix: "View details",
    hint: "Click to see the context",
    hintTouch: "Tap to see the context",
    caseLink: "View the case",
    items: [
      {
        metric: "+22%",
        title: "Online sales in 3 months",
        desc: "Binamik Xpert: I redesigned the AI e-commerce that builds travel itineraries with no schedule conflicts. In the 3 months after launch, a travel agency's online sales grew 22%.",
      },
      {
        metric: "−46%",
        title: "Team task time",
        desc: "Binamik Orb: the availability map shows each time slot's capacity on one screen. In a usability test with 8 travel agents, average task time dropped 46%.",
      },
      {
        metric: "7s → 18s",
        title: "Average engagement on WhatsApp Next",
        desc: "Identity, blog, landing page and ads connected in a single journey. Average engagement time went from 7 to 18 seconds, according to analytics.",
      },
    ],
  },
  companies: {
    eyebrow: "Focus areas",
    title: "The disciplines behind the work.",
    items: [
      { name: "Product" },
      { name: "Research" },
      { name: "Design Systems" },
      { name: "Prototyping" },
      { name: "AI Automation" },
      { name: "UX Writing" },
    ],
  },
  impact: {
    eyebrow: "Impact & Business",
    title: "Design as a growth engine.",
    description:
      "The work combines sharp product strategy, robust visual systems, and detailed technical execution to turn ambitious problems into product journeys that are extremely clean, measurable, and scalable.",
    pillars: [
      {
        title: "Growth",
        desc: "Architecture driven by conversion data. Building engagement loops based on structured A/B testing and analytical funnel reading to scale traction channels.",
      },
      {
        title: "AI",
        desc: "AI agents integrated into support and sales flows, qualifying leads and automating repetitive tasks without losing the context of the conversation.",
      },
      {
        title: "CRO",
        desc: "Systematic elimination of friction across checkouts and acquisition funnels. Journeys redesigned based on tests and real behavioral data, not opinion.",
      },
      {
        title: "SaaS",
        desc: "Building Design Systems and consistent, high-fidelity ecosystems. Structures built to sustain technical scalability and intense daily use.",
      },
    ],
  },
  metrics: {
    eyebrow: "By the numbers",
    title: "Every number has a case behind it.",
    caseLink: "View the case",
    items: [
      { label: "Building digital products", suffix: " years", context: "Research, interface, data and AI" },
      { label: "Post-sale issues", context: "Binamik · 3 months after launch" },
      { label: "Pages live on the new Clint website", context: "Clint Website 2026 · from Figma to code" },
    ],
  },
  cases: {
    eyebrow: "Cases",
    title: "From problem to result, in four projects.",
    ariaPrefix: "View case",
    more: "See 3 more projects",
    less: "Show less",
    moreTitle: "More projects, told as articles",
    labels: { role: "Role", challenge: "Challenge", result: "Result", delivery: "Delivered", roleValue: "Senior Product Designer" },
    items: [
      {
        project: "Clint Acquire",
        company: "Clint",
        specialty: "CRO · PRODUCT · UX",
        body: "Reorganizing narrative, value hierarchy, and decision points to bring more clarity to acquisition journeys.",
        stats: ["of demand", "conversion", "conversations"],
      },
      {
        project: "Clint Intelligence",
        company: "Clint",
        specialty: "AI · UX · PRODUCT",
        body: "Designing flows where models, automation, and human feedback work together without turning technical complexity into cognitive load.",
        stats: ["qualification", "after 5th contact", "AI roles"],
      },
      {
        project: "Clint Scale",
        company: "Clint",
        specialty: "DESIGN SYSTEM · GROWTH · AI",
        body: "Creating visual and operational standards that speed up experiments without compromising consistency or perceived quality.",
        stats: ["faster", "fewer tokens", "components"],
      },
      {
        project: "WhatsApp Next",
        company: "Clint",
        specialty: "GROWTH · CONTENT · LEAD GENERATION",
        body: "Turning WhatsApp's technical changes into identity, blog, landing page, and lead capture connected in one journey.",
        imageAlt: "WhatsApp Next landing page with the live sign-up form",
        stats: ["average engagement", "sign-ups in 4 days", "LP conversion"],
      },
      {
        project: "Servientrega",
        company: "Concept project",
        specialty: "UI · AI · MOTION · CREATIVE TECHNOLOGY",
        body: "Turning a parcel's journey into an interactive story with scroll, WebGL, and AI-assisted art direction.",
        imageAlt: "Servientrega hero with the courier and the title Every delivery carries a story",
        stats: ["stages", "WebGL scene", "languages"],
      },
      {
        project: "Binamik Xpert & Orb",
        company: "Binamik",
        role: "UX/UI Designer",
        specialty: "UX RESEARCH · AI · DESIGN SYSTEM",
        body: "Designing the AI e-commerce that builds tourism itineraries with no schedule conflicts, and the platform that runs the operation behind the sale.",
        imageAlt: "Binamik Xpert store with Bonito tours and the itinerary summary organized by day",
        stats: ["online sales", "post-sale issues", "task time"],
      },
      {
        project: "Clint Website 2026",
        company: "Clint",
        specialty: "UX · UI · DESIGN SYSTEM · MOTION",
        body: "Rebuild Clint's website to sell AI to people who distrust AI, from goals and journey to shipped code.",
        imageAlt: "Home of the new Clint website with the AI prompt bar",
        stats: ["live pages", "logged decisions", "mobile rounds"],
      },
    ],
  },
  aiProcess: {
    eyebrow: "AI in my design process",
    title: "AI expands, I decide.",
    message: "AI expands my ability to explore possibilities, create alternatives and speed up prototyping. I set the direction, send the references and do the refinement. AI does not replace the design process: curation, direction and validation are still mine.",
    legendAi: "I direct, AI speeds up",
    legendMe: "I decide",
    steps: [
      { title: "Research", body: "I define the questions; AI speeds up interview synthesis and data reading." },
      { title: "Exploration", body: "I send the references; AI opens more paths in less time." },
      { title: "Ideation", body: "From my direction, variations of concept, copy and structure." },
      { title: "Generation", body: "Images and drafts generated from my references, then refined by me." },
      { title: "Curation", body: "I pick what makes sense for users and the business." },
      { title: "Art Direction", body: "I set visual language, tone and consistency." },
      { title: "Prototype", body: "I design the flow; AI helps make the prototype clickable faster." },
      { title: "Build", body: "From prototype to real code, with my review and refinement." },
      { title: "Test", body: "I test with real people and real data." },
      { title: "Product", body: "What ships has judgment behind it, not just speed." },
    ],
    proofTitle: "Where it shows up in the cases",
    proofs: [
      { case: "Servientrega", body: "AI-assisted art direction in a scroll and WebGL experience." },
      { case: "Binamik Xpert & Orb", body: "An AI e-commerce that builds itineraries with no schedule conflicts." },
      { case: "Clint Website 2026", body: "A website that shows AI agents at work to people who distrust them." },
    ],
  },
  process: {
    eyebrow: "How I work",
    title: "From context to measured impact.",
    stepLabel: "Step",
    intro: "A simple process that scales with the size of the problem. What never changes: understand before designing, measure after shipping.",
    steps: [
      { title: "Understand", body: "Users, business and context. Before opening Figma, I look at funnel data and session recordings, and I talk to the people who use and sell the product. The goal is to find where the experience gets stuck." },
      { title: "Define", body: "Problem, opportunity and hypothesis. I turn what I learned into a testable statement: what we will change, what we expect to happen and how we will measure it." },
      { title: "Explore", body: "Architecture, flows and prototypes. I design the whole journey before the screens and use AI to explore more alternatives in less time.", example: "Servientrega: the parcel journey organized in 6 stages." },
      { title: "Validate", body: "Tests, data and feedback. Prototypes go through user tests and A/B experiments. Decisions come from behavior, not from the loudest opinion in the room.", example: "Binamik: usability test with 8 travel agents." },
      { title: "Build", body: "UI, design system and development. Tokens, components and documentation so the team can build fast and consistently. When it makes sense, I take it to code myself.", example: "Clint Website 2026: design system and code, with no development team." },
      { title: "Measure", body: "Metrics, behavior and impact. After shipping, I follow the numbers and real behavior. What I learn becomes the starting point of the next cycle.", example: "WhatsApp Next: 25% landing page conversion." },
    ],
  },
  expertiseStack: {
    eyebrow: "Areas of practice",
    title: "One designer, many layers of product.",
    items: [
      { title: "Discovery & research" },
      { title: "Information architecture" },
      { title: "UI & visual design" },
      { title: "Design systems" },
      { title: "Growth & CRO" },
      { title: "AI applied to product" },
      { title: "Prototyping" },
      { title: "User testing" },
      { title: "Data & metrics" },
      { title: "Workflow automation" },
      { title: "Engineering handoff" },
      { title: "Stakeholder communication" },
    ],
  },
  journey: {
    eyebrow: "Journey",
    title: "Ten years turning products into growth.",
    roles: [
      {
        company: "Clint · CRM & Sales Platform",
        role: "Senior Product Designer · Growth",
        period: "2025 - Present",
        highlight:
          "Built +15 digital products and AI diagnostics for demand generation and lead qualification.",
      },
      {
        company: "e-Saúde Marketing",
        role: "UI Designer",
        period: "2023 - 2024",
        highlight:
          "Responsive interfaces for websites and email marketing, driving a +15% lead conversion rate.",
      },
      {
        company: "Binamik Tecnologia",
        role: "UX/UI Designer",
        period: "2023",
        highlight:
          "Managed Design Systems and UX Research, driving a +20% campaign open rate.",
      },
      {
        company: "Bonitour Viagens e Turismo",
        role: "Web Designer",
        period: "2017 - 2023",
        highlight:
          "Full rebranding and marketing automation, driving +40% brand recognition.",
      },
      {
        company: "Telemark Spain",
        role: "Graphic Web Designer",
        period: "2015 - 2016",
        highlight:
          "Websites for LATAM and Spain with culturally adapted design and international collaboration.",
      },
    ],
  },
  stack: {
    eyebrow: "Stack & Tools",
    title: "From discovery to handoff, with AI speeding up every step.",
  },
  testimonials: {
    eyebrow: "Recommendations · LinkedIn",
    titleLine1: "People who've built",
    titleLine2: "alongside me.",
    prevAria: "Previous",
    nextAria: "Next",
    dotAriaPrefix: "Recommendation from",
    navAriaLabel: "Navigate between recommendations",
    items: [
      {
        id: "juan",
        name: "Juan José H. Ramirez",
        role: "Senior Experience Designer",
        company: "Thoughtworks",
        photo: "/testimonials/juan.jpg",
        quote:
          "A dedicated, creative professional who was always up to date on design trends and methodologies, contributing to projects with critical thinking.",
      },
      {
        id: "camila",
        name: "Camila Meneghetti",
        role: "Senior Product Manager",
        photo: "/testimonials/camila.jpg",
        quote:
          "Always interested in understanding user motivations and how they connect to business goals. Moves fluidly between product, design, and technology.",
      },
      {
        id: "marcos",
        name: "Marcos Gabriel Moreira",
        role: "Product Designer",
        photo: "/testimonials/marcos.jpg",
        quote:
          "Combines technical rigor with a sharp eye to create high-impact work, integrating AI into the workflow without giving up aesthetic excellence. Raises the bar for any team.",
      },
      {
        id: "felippe",
        name: "Felippe Yann Machado",
        role: "RevOps & AI Integration",
        photo: "/testimonials/felippe.jpg",
        quote:
          "The most versatile designer I've worked with. Uses a wide range of tools to land on a final product that's concise, communicative, and polished.",
      },
      {
        id: "maria",
        name: "Maria Augusta Larré Lemos",
        role: "Market Intelligence Analyst",
        photo: "/testimonials/maria.jpg",
        quote:
          "I'd hand off UX/UI needs from brief to handoff, and he always delivered with autonomy, skill, and ownership.",
      },
      {
        id: "isaque",
        name: "Isaque Fontinele",
        role: "Android Specialist",
        photo: "/testimonials/isaque.jpg",
        quote:
          "Camilo is an incredible professional. He produces fantastic audiovisual work and can design interfaces for systems that are easy for users to navigate. Great to work with, brings lightness to the room.",
      },
      {
        id: "luisa",
        name: "Luisa Oliveira",
        role: "Software Engineer",
        company: "TotalPass",
        photo: "/testimonials/luisa.jpg",
        quote:
          "We worked on the same team, me as a developer and him as a designer. Always committed, creative, and collaborative, he delivered quality work quickly and carefully. A reliable partner who brought lightness to the day-to-day.",
      },
    ],
  },
  blog: {
    eyebrow: "Blog",
    title: "Writing on Product Design, AI, and Growth.",
    descriptionPrefix: "",
    descriptionSuffix: "articles on product, UX, data and AI (in Portuguese). Drag or use the arrows to browse.",
    viewAllLabel: "See all on the blog",
    readArticleLabel: "Read article",
    prevAria: "Previous articles",
    nextAria: "Next articles",
  },
  contact: {
    eyebrow: "Contact",
    title: "Let's design the product's next leap forward.",
    availability: "Available for hybrid or remote work · Florianópolis, Brazil",
    startConversation: "Start a conversation",
    downloadResume: "Download resume",
    modal: {
      description:
        "Pick a time on the calendar to talk about your product, challenge, or growth opportunity.",
      scheduleCta: "Schedule a call",
    },
  },
  footer: {
    tagline: "Digital products built to drive growth.",
    linkedinAria: "Jhon Camilo Rios's LinkedIn",
    behanceAria: "Jhon Camilo Rios's Behance",
    mediumAria: "Jhon Camilo Rios's Medium",
  },
  floatingActions: {
    scheduleLabel: "Schedule a call",
    resumeLabel: "Resume",
    groupAria: "Quick actions",
  },
};
