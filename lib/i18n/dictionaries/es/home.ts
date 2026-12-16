import type { HomeDictionary } from "../home";

export const home: HomeDictionary = {
  common: {
    backToPortfolio: "Portafolio",
    backToPortfolioAria: "Ir al portafolio de Jhon Camilo Rios",
    skipToContent: "Saltar al contenido",
  },
  header: {
    navLinks: { impact: "Impacto", cases: "Cases", blog: "Blog", contact: "Contacto" },
    logoAria: "Volver al inicio del portafolio de Jhon Camilo Rios",
    navAriaDesktop: "Navegación principal",
    navAriaMobile: "Navegación móvil",
    menuOpenAria: "Abrir menú",
    menuCloseAria: "Cerrar menú",
  },
  hero: {
    eyebrow: "Senior Product Designer · UX, Growth & AI",
    title: "Diseño productos que las personas entienden y que el negocio puede medir.",
    subtitle: "10 años uniendo investigación, interfaz, datos e IA para convertir problemas complejos en experiencias simples.",
    ctaCases: "Ver proyectos",
    ctaContact: "Hablemos",
    ctaResume: "Currículum",
    ctaJourneyShort: "Trayectoria",
    ctaJourneyFull: "Conocer Mi Trayectoria",
  },
  resultsList: {
    detailsAriaPrefix: "Ver detalles",
    hint: "Haz clic para ver el contexto",
    hintTouch: "Toca para ver el contexto",
    caseLink: "Ver el caso",
    items: [
      {
        metric: "+22%",
        title: "Ventas online en 3 meses",
        desc: "Binamik Xpert: rediseñé el e-commerce con IA que arma itinerarios de turismo sin conflictos de horario. En los 3 meses siguientes al lanzamiento, las ventas online de una agencia de turismo crecieron 22%.",
      },
      {
        metric: "−46%",
        title: "Tiempo de las tareas del equipo",
        desc: "Binamik Orb: el mapa de cupos muestra la capacidad de cada horario en una sola pantalla. En una prueba de usabilidad con 8 agentes de turismo, el tiempo promedio de las tareas bajó 46%.",
      },
      {
        metric: "7s → 18s",
        title: "Interacción media en WhatsApp Next",
        desc: "Identidad, blog, landing page y anuncios conectados en un mismo recorrido. El tiempo medio de interacción pasó de 7 a 18 segundos, según analytics.",
      },
    ],
  },
  companies: {
    eyebrow: "Actuación",
    title: "Disciplinas del día a día.",
    items: [
      { name: "Producto" },
      { name: "Investigación" },
      { name: "Design Systems" },
      { name: "Prototipado" },
      { name: "Automatización con IA" },
      { name: "UX Writing" },
    ],
  },
  impact: {
    eyebrow: "Impacto & Negocio",
    title: "Diseño como motor de crecimiento.",
    description:
      "El trabajo combina estrategia de producto de punta, sistemas visuales robustos y ejecución técnica detallada para transformar problemas ambiciosos en experiencias de producto extremadamente limpias, medibles y escalables.",
    pillars: [
      {
        title: "Growth",
        desc: "Arquitectura orientada por datos de conversión. Construcción de loops de engagement basados en pruebas A/B estructuradas y lectura analítica del funnel para escalar canales de tracción.",
      },
      {
        title: "AI",
        desc: "Agentes de IA integrados a flujos de atención y ventas, calificando leads y automatizando tareas repetitivas sin perder el contexto de la conversación.",
      },
      {
        title: "CRO",
        desc: "Eliminación sistemática de fricciones en checkouts y funnels de adquisición. Rediseño de experiencias guiado por pruebas y datos reales de comportamiento, no por opinión.",
      },
      {
        title: "SaaS",
        desc: "Desarrollo de Design Systems y ecosistemas consistentes de alta fidelidad. Estructuras pensadas para sostener escalabilidad técnica y uso diario intenso.",
      },
    ],
  },
  metrics: {
    eyebrow: "En números",
    title: "Cada número tiene un caso detrás.",
    caseLink: "Ver el caso",
    items: [
      { label: "Construyendo productos digitales", suffix: " años", context: "Investigación, interfaz, datos e IA" },
      { label: "Problemas posventa", context: "Binamik · 3 meses después del lanzamiento" },
      { label: "Páginas en línea en el nuevo sitio de Clint", context: "Sitio Clint 2026 · de Figma al código" },
    ],
  },
  cases: {
    eyebrow: "Cases",
    title: "Del problema al resultado, en cuatro proyectos.",
    ariaPrefix: "Ver case",
    more: "Ver 3 proyectos más",
    less: "Mostrar menos",
    moreTitle: "Más proyectos, contados como artículo",
    labels: { role: "Rol", challenge: "Desafío", result: "Resultado", delivery: "Entrega", roleValue: "Senior Product Designer" },
    items: [
      {
        project: "Clint Acquire",
        company: "Clint",
        specialty: "CRO · PRODUCT · UX",
        body: "Reorganizar narrativa, jerarquía de valor y puntos de decisión para aumentar la claridad en las experiencias de adquisición.",
        stats: ["de la demanda", "conversión", "conversaciones"],
      },
      {
        project: "Clint Intelligence",
        company: "Clint",
        specialty: "AI · UX · PRODUCT",
        body: "Diseñar flujos donde modelos, automatizaciones y feedback humano trabajan juntos sin convertir la complejidad técnica en carga cognitiva.",
        stats: ["calificación", "tras 5° contacto", "roles de IA"],
      },
      {
        project: "Clint Scale",
        company: "Clint",
        specialty: "DESIGN SYSTEM · GROWTH · AI",
        body: "Crear estándares visuales y operativos que aceleran experimentos sin comprometer la consistencia ni la calidad percibida.",
        stats: ["más rápido", "menos tokens", "componentes"],
      },
      {
        project: "WhatsApp Next",
        company: "Clint",
        specialty: "GROWTH · CONTENT · LEAD GENERATION",
        body: "Convertir los cambios técnicos de WhatsApp en identidad, blog, landing page y captación conectados en un mismo recorrido.",
        imageAlt: "Landing page de WhatsApp Next con el formulario de inscripción al live",
        stats: ["interacción media", "inscripciones en 4 días", "conversión de la LP"],
      },
      {
        project: "Servientrega",
        company: "Proyecto conceptual",
        specialty: "UI · AI · MOTION · CREATIVE TECHNOLOGY",
        body: "Convertir el recorrido de un envío en una narrativa interactiva, con scroll, WebGL y dirección de arte apoyada por IA.",
        imageAlt: "Hero de Servientrega con el repartidor y el título Cada entrega lleva una historia",
        stats: ["etapas", "escena WebGL", "idiomas"],
      },
      {
        project: "Binamik Xpert & Orb",
        company: "Binamik",
        role: "UX/UI Designer",
        specialty: "UX RESEARCH · AI · DESIGN SYSTEM",
        body: "Diseñar el e-commerce con IA que arma itinerarios de turismo sin conflictos de horario y la plataforma que organiza la operación detrás de la venta.",
        imageAlt: "Tienda de Binamik Xpert con paseos de Bonito y el resumen del itinerario organizado por día",
        stats: ["ventas online", "posventa", "tiempo de tarea"],
      },
      {
        project: "Sitio Clint 2026",
        company: "Clint",
        specialty: "UX · UI · DESIGN SYSTEM · MOTION",
        body: "Rehacer el sitio de Clint para venderle IA a quien desconfía de la IA, del objetivo y el recorrido al código publicado.",
        imageAlt: "Home del nuevo sitio de Clint con la barra de pedido para la IA",
        stats: ["páginas en línea", "decisiones registradas", "rondas móviles"],
      },
    ],
  },
  aiProcess: {
    eyebrow: "IA en mi proceso",
    title: "La IA amplía, la decisión es mía.",
    message: "La IA amplía mi capacidad de explorar posibilidades, crear alternativas y acelerar el prototipado. Yo doy la dirección, envío las referencias y hago el refinamiento. La IA no reemplaza el proceso de diseño: curaduría, dirección y validación siguen siendo mías.",
    legendAi: "Yo dirijo, la IA acelera",
    legendMe: "Yo decido",
    steps: [
      { title: "Research", body: "Yo defino las preguntas; la IA acelera la síntesis de entrevistas y la lectura de datos." },
      { title: "Exploration", body: "Yo envío las referencias; la IA abre más caminos en menos tiempo." },
      { title: "Ideation", body: "A partir de mi dirección, variaciones de concepto, copy y estructura." },
      { title: "Generation", body: "Imágenes y bocetos generados con mis referencias, luego refinados por mí." },
      { title: "Curation", body: "Elijo lo que tiene sentido para el usuario y el negocio." },
      { title: "Art Direction", body: "Defino lenguaje visual, tono y consistencia." },
      { title: "Prototype", body: "Yo diseño el flujo; la IA ayuda a tener el prototipo navegable más rápido." },
      { title: "Build", body: "Del prototipo a código real, con mi revisión y refinamiento." },
      { title: "Test", body: "Pruebo con personas y datos reales." },
      { title: "Product", body: "Lo que sale al aire tiene criterio, no solo velocidad." },
    ],
    proofTitle: "Dónde aparece en los cases",
    proofs: [
      { case: "Servientrega", body: "Dirección de arte apoyada por IA en una experiencia con scroll y WebGL." },
      { case: "Binamik Xpert & Orb", body: "Un e-commerce con IA que arma el itinerario sin conflictos de horario." },
      { case: "Sitio Clint 2026", body: "Un sitio que muestra agentes de IA funcionando a quien desconfía de ellos." },
    ],
  },
  process: {
    eyebrow: "Cómo trabajo",
    title: "Del contexto al impacto medido.",
    stepLabel: "Paso",
    intro: "Un proceso simple, que se adapta al tamaño del problema. Lo que no cambia: entender antes de diseñar y medir después de entregar.",
    steps: [
      { title: "Understand", body: "Usuario, negocio y contexto. Antes de abrir Figma, reviso datos del embudo, grabaciones de sesión y hablo con quien usa y con quien vende. El objetivo es entender dónde se traba la experiencia." },
      { title: "Define", body: "Problema, oportunidad e hipótesis. Convierto lo aprendido en una frase que se puede probar: qué vamos a cambiar, qué esperamos que pase y cómo lo vamos a medir." },
      { title: "Explore", body: "Arquitectura, flujos y prototipos. Diseño el journey completo antes de las pantallas y uso IA para explorar más alternativas en menos tiempo.", example: "Servientrega: el viaje del envío organizado en 6 etapas." },
      { title: "Validate", body: "Pruebas, datos y feedback. Los prototipos pasan por pruebas con usuarios y experimentos A/B. La decisión viene del comportamiento, no de la opinión más fuerte en la sala.", example: "Binamik: prueba de usabilidad con 8 agentes de turismo." },
      { title: "Build", body: "UI, design system y desarrollo. Tokens, componentes y documentación para que el equipo construya rápido y con consistencia. Cuando tiene sentido, yo mismo lo llevo a código.", example: "Sitio Clint 2026: design system y código, sin equipo de desarrollo." },
      { title: "Measure", body: "Métricas, comportamiento e impacto. Después de entregar, sigo los números y el comportamiento real. Lo que aprendo se vuelve el punto de partida del próximo ciclo.", example: "WhatsApp Next: 25% de conversión en la landing page." },
    ],
  },
  expertiseStack: {
    eyebrow: "Frentes de actuación",
    title: "Un diseñador, varias capas de producto.",
    items: [
      { title: "Descubrimiento & investigación" },
      { title: "Arquitectura de información" },
      { title: "UI & diseño visual" },
      { title: "Design systems" },
      { title: "Growth & CRO" },
      { title: "IA aplicada a producto" },
      { title: "Prototipado" },
      { title: "Pruebas con usuarios" },
      { title: "Datos & métricas" },
      { title: "Automatización de flujos" },
      { title: "Handoff para ingeniería" },
      { title: "Comunicación con stakeholders" },
    ],
  },
  journey: {
    eyebrow: "Trayectoria",
    title: "Diez años transformando productos en crecimiento.",
    roles: [
      {
        company: "Clint · CRM & Plataforma de Ventas",
        role: "Senior Product Designer · Growth",
        period: "2025 - Actual",
        highlight:
          "Creación de +15 productos digitales y diagnósticos con IA para generación de demanda y calificación de leads.",
      },
      {
        company: "e-Saúde Marketing",
        role: "UI Designer",
        period: "2023 - 2024",
        highlight:
          "Interfaces responsivas para sitios web y email marketing, con +15% en la tasa de conversión de leads.",
      },
      {
        company: "Binamik Tecnologia",
        role: "UX/UI Designer",
        period: "2023",
        highlight:
          "Gestión de Design Systems y UX Research, con +20% en la tasa de apertura de campañas.",
      },
      {
        company: "Bonitour Viagens e Turismo",
        role: "Web Designer",
        period: "2017 - 2023",
        highlight:
          "Rebranding completo y automatización de marketing, con +40% en reconocimiento de marca.",
      },
      {
        company: "Telemark Spain",
        role: "Diseñador Web Gráfico",
        period: "2015 - 2016",
        highlight:
          "Sitios web para LATAM y España con diseño culturalmente adaptado y colaboración internacional.",
      },
    ],
  },
  stack: {
    eyebrow: "Stack & Herramientas",
    title: "Del discovery al handoff, con IA acelerando cada etapa.",
  },
  testimonials: {
    eyebrow: "Recomendaciones · LinkedIn",
    titleLine1: "Quienes ya construyeron",
    titleLine2: "conmigo.",
    prevAria: "Anterior",
    nextAria: "Siguiente",
    dotAriaPrefix: "Recomendación de",
    navAriaLabel: "Navegar entre recomendaciones",
    items: [
      {
        id: "juan",
        name: "Juan José H. Ramirez",
        role: "Senior Experience Designer",
        company: "Thoughtworks",
        photo: "/testimonials/juan.jpg",
        quote:
          "Profesional dedicado y creativo que demostró estar siempre actualizado en tendencias y metodologías de diseño, aportando a los proyectos con pensamiento crítico.",
      },
      {
        id: "camila",
        name: "Camila Meneghetti",
        role: "Senior Product Manager",
        photo: "/testimonials/camila.jpg",
        quote:
          "Siempre interesado en comprender las motivaciones del usuario y cómo se conectan con los objetivos de negocio. Se mueve muy bien entre producto, diseño y tecnología.",
      },
      {
        id: "marcos",
        name: "Marcos Gabriel Moreira",
        role: "Product Designer",
        photo: "/testimonials/marcos.jpg",
        quote:
          "Combina rigor técnico con una mirada clínica para crear piezas de alto impacto, integrando IA al workflow sin renunciar a la excelencia estética. Eleva el nivel de cualquier equipo.",
      },
      {
        id: "felippe",
        name: "Felippe Yann Machado",
        role: "RevOps & AI Integration",
        photo: "/testimonials/felippe.jpg",
        quote:
          "El diseñador más versátil con el que he trabajado. Usa herramientas diversas para llegar a un producto final conciso, comunicativo y refinado.",
      },
      {
        id: "maria",
        name: "Maria Augusta Larré Lemos",
        role: "Analista de Inteligencia de Mercado",
        photo: "/testimonials/maria.jpg",
        quote:
          "Yo delegaba las demandas de UX/UI desde el brief hasta el handoff, y él siempre entregó con autonomía, técnica y sentido de dueño.",
      },
      {
        id: "isaque",
        name: "Isaque Fontinele",
        role: "Android Specialist",
        photo: "/testimonials/isaque.jpg",
        quote:
          "Camilo es un profesional increíble. Hace producciones audiovisuales fantásticas y puede diseñar interfaces para sistemas de fácil usabilidad para el usuario. Muy agradable para trabajar, aporta ligereza al ambiente.",
      },
      {
        id: "luisa",
        name: "Luisa Oliveira",
        role: "Software Engineer",
        company: "TotalPass",
        photo: "/testimonials/luisa.jpg",
        quote:
          "Trabajamos en el mismo equipo, yo como desarrolladora y él como diseñador. Siempre comprometido, creativo y colaborativo, entregaba materiales de calidad con rapidez y cuidado. Un compañero confiable que aportaba ligereza al día a día.",
      },
    ],
  },
  blog: {
    eyebrow: "Blog",
    title: "Textos sobre Product Design, IA y Growth.",
    descriptionPrefix: "",
    descriptionSuffix: "artículos sobre producto, UX, datos e IA (en portugués). Arrastra o usa las flechas para navegar.",
    viewAllLabel: "Ver todos en el blog",
    readArticleLabel: "Leer artículo",
    prevAria: "Artículos anteriores",
    nextAria: "Artículos siguientes",
  },
  contact: {
    eyebrow: "Contacto",
    title: "Diseñemos el próximo salto del producto.",
    availability: "Disponible en modalidad híbrida o remota · Florianópolis, Brasil",
    startConversation: "Iniciar conversación",
    downloadResume: "Descargar currículum",
    modal: {
      description:
        "Elige un horario en la agenda para conversar sobre tu producto, desafío u oportunidad de crecimiento.",
      scheduleCta: "Agendar conversación",
    },
  },
  footer: {
    tagline: "Productos digitales construidos para generar crecimiento.",
    linkedinAria: "LinkedIn de Jhon Camilo Rios",
    behanceAria: "Behance de Jhon Camilo Rios",
    mediumAria: "Medium de Jhon Camilo Rios",
  },
  floatingActions: {
    scheduleLabel: "Agendar reunión",
    resumeLabel: "Currículum",
    groupAria: "Acciones rápidas",
  },
};
