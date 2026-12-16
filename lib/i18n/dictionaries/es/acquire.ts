import type { AcquireDictionary } from "../acquire";

export const acquire: AcquireDictionary = {
  ch01: {
    sectionAriaLabel: "Presentación del caso Acquire",
    eyebrow: "01 · Acquire",
    headingSegments: [
      { text: "Cómo un único producto digital concentró el ", highlight: false },
      { text: "79% de la demanda", highlight: true },
      { text: " de la operación comercial.", highlight: false },
    ],
    headingAriaLabel:
      "Cómo un único producto digital concentró el 79% de la demanda de la operación comercial.",
    paragraph:
      "Más que crear una landing page, el objetivo fue diseñar una experiencia capaz de transformar tráfico pago en conversaciones calificadas.",
    ctaLabel: "Ver el proceso",
    metrics: [
      { value: 37, suffix: "%", label: "Conversión" },
      { value: 10722, label: "Conversaciones" },
      { value: 79, suffix: "%", label: "de la demanda" },
    ],
    imageAlt: "Landing page de Clint: agente de IA para ventas en WhatsApp",
    scrollLabel: "Scroll",
  },
  ch02: {
    sectionAriaLabel: "Impacto del proyecto",
    eyebrow: "Antes del proceso",
    title: "El impacto llega antes que el proceso.",
    paragraph:
      "Estos números no son el objetivo del caso, son la consecuencia de decisiones de Product Design detalladas a continuación.",
    funnel: [
      { value: 28967, label: "clics en las campañas de medios pagos" },
      { value: 10722, label: "conversaciones iniciadas por WhatsApp" },
      { value: 37, suffix: "%", label: "de tasa de conversión" },
      { value: 1.27, prefix: "$", decimals: 2, label: "por conversación iniciada" },
      { value: 79, suffix: "%", label: "de toda la demanda de la operación" },
    ],
    footnote:
      "Medido con Google Analytics y Meta Ads durante un mes de una campaña específica de IA en WhatsApp. Números monitoreados semanalmente por el gestor de tráfico y revisados mensualmente en una reunión real con tráfico pago, datos y los diseñadores.",
    title2: "Estos resultados no surgieron por casualidad.",
    paragraph2: "A continuación, el proceso que los hizo posibles.",
  },
  ch03: {
    sectionAriaLabel: "Contexto del proyecto",
    eyebrow: "Contexto",
    title: "Traduciendo tecnología en comprensión.",
    paragraph:
      "Clint opera en la intersección entre CRM, ventas, marketing, automatización y adquisición. En ese contexto, la experiencia digital necesita hacer más que presentar funcionalidades: debe ayudar al usuario a entender el valor, reconocer la relevancia y avanzar hacia la próxima acción.",
    facts: [
      { label: "Cliente", value: "Clint" },
      { label: "Área", value: "CRM / Ventas / Growth" },
      { label: "Rol", value: "Senior Product Designer" },
      { label: "Enfoque", value: "Producto · UX · CRO · Growth" },
      { label: "Equipo", value: "2 product designers", span: true },
    ],
  },
  ch04: {
    sectionAriaLabel: "El problema",
    eyebrow: "Problema",
    title:
      "Cuando la propuesta de valor no es clara, cada etapa del embudo tiene que trabajar más.",
    intro: "La lectura inicial del embudo señaló cuatro fricciones, confirmadas después en el discovery:",
    frictions: [
      "Exceso de información antes de cualquier beneficio",
      "Poca claridad de la propuesta de valor en los primeros segundos",
      "Jerarquía visual poco orientada a la decisión",
      "CTA alejado del contexto que genera confianza",
    ],
    flowNodes: ["Tráfico", "Landing", "Comprensión", "Confianza", "Acción", "Conversión"],
  },
  ch05: {
    sectionAriaLabel: "Discovery",
    eyebrow: "Discovery",
    title: "Cada decisión empezó antes de abrir Figma.",
    paragraph:
      "Antes de diseñar cualquier interfaz, los dos product designers del equipo relevaron el contexto del producto, del mercado y de las personas. Las respuestas definieron toda la arquitectura de la experiencia.",
    questions: [
      "¿Qué impide que alguien haga clic?",
      "¿Qué genera confianza?",
      "¿Qué información influye realmente en la decisión?",
      "¿En qué momento invitar al usuario a conversar?",
    ],
    steps: [
      { title: "ICP y equipo comercial", description: "Entrevistas para entender las objeciones reales escuchadas todos los días en la venta." },
      { title: "Benchmark de mercado", description: "Referencias de competidores y categorías adyacentes para identificar patrones de confianza." },
      { title: "Google Analytics", description: "Datos de comportamiento de las campañas existentes: orígenes, caídas y cuellos de botella del embudo." },
      { title: "Microsoft Clarity", description: "Sesiones grabadas y heatmaps que revelan cómo navegaban realmente las personas en la página." },
      { title: "Hipótesis", description: "Cada insight se convirtió en una hipótesis clara, medible y revisable." },
    ],
  },
  ch06: {
    sectionAriaLabel: "Insights",
    eyebrow: "Insight",
    title: "Tres principios guiaron cada decisión a partir de aquí.",
    paragraph:
      "Las entrevistas con el equipo comercial, los heatmaps y los datos de campaña del discovery convergieron en tres principios.",
    insights: [
      { n: "01", title: "Claridad", description: "El usuario necesita entender rápidamente el valor antes de decidir." },
      { n: "02", title: "Jerarquía", description: "El contenido debe seguir el orden mental de la decisión, no el orden técnico del producto." },
      { n: "03", title: "Conversión", description: "El CTA debe aparecer como consecuencia de la información, no como una interrupción." },
    ],
  },
  ch07: {
    sectionAriaLabel: "Estrategia",
    eyebrow: "Estrategia",
    title: "Diseñando un recorrido de conversión, no una lista de secciones.",
    paragraph:
      "Cada sección de la landing page se construyó para responder a una objeción específica, en el orden en que normalmente surge en la mente de quien decide.",
    flowNodes: ["Adquisición", "Propuesta de valor", "Prueba", "Calificación", "Conversión"],
    pillars: [
      { title: "Reducir el esfuerzo cognitivo", description: "Jerarquía visual clara y UX writing directo: cada sección comunica una única idea." },
      { title: "Aumentar la confianza", description: "Prueba social y demostración visual ubicadas antes de cada pedido de acción." },
      { title: "Incentivar la acción", description: "CTAs presentes a lo largo de todo el recorrido, siempre después de un momento de convencimiento." },
    ],
  },
  ownership: {
    sectionAriaLabel: "Lo que entregué",
    eyebrow: "Entrega de punta a punta",
    title: "Del agente de IA al video de la página, todo el flujo pasó por mí.",
    description: "El case no fue solo el layout. Diseñé y conecté cada pieza que encuentra el lead, del primer clic a la conversación con el agente.",
    steps: [
      { tag: "01 · IA", title: "Agente de IA", body: "Diseñé el comportamiento del agente que recibe al lead desde la página: preguntas de calificación, tono y cuándo pasar al equipo." },
      { tag: "02 · Página", title: "Landing page", body: "Estructura, copy visual y componentes de la LP, pensados para llevar al visitante a la conversación con el agente." },
      { tag: "03 · Video", title: "Videos de la LP", body: "Edité los videos que aparecen en la página, del corte al ritmo, para explicar el producto en pocos segundos." },
      { tag: "04 · Motion", title: "Animaciones", body: "Creé las animaciones de la LP, que muestran el producto funcionando en lugar de solo describirlo." },
    ],
    videoTitle: "Video de la landing page, editado por mí",
    videoCaption: "Video usado en la landing page · edición: Jhon Camilo Rios",
  },
  ch08: {
    sectionAriaLabel: "Construcción de la experiencia",
    eyebrow: "Construcción",
    title: "Cada elemento existe por un motivo.",
    paragraph:
      "Los tres pilares de la estrategia se tradujeron sección a sección. Ningún componente se agregó solo por estética: cada uno responde a una objeción específica del recorrido.",
    sections: [
      {
        name: "Hero",
        decision:
          "Presentar primero el beneficio, no la tecnología. El titular comunica el resultado que el vendedor quiere: cerrar más ventas.",
        hypothesis:
          "Simplificar el Hero y presentar primero el beneficio ayudaría a más usuarios a entender la propuesta de valor en pocos segundos.",
      },
      {
        name: "Beneficios",
        decision:
          "Transformar funcionalidades en resultados percibidos. Sin jerga técnica: cada beneficio describe una ganancia concreta para la operación.",
        hypothesis:
          "Los resultados percibidos reducen la carga cognitiva más que las listas de funciones.",
      },
      {
        name: "Demostración",
        decision:
          "Mostrar a la IA conversando de verdad en una simulación de chat, en lugar de explicar en texto cómo funciona.",
        hypothesis:
          "Una demostración visual reduciría la carga cognitiva más que una explicación textual.",
      },
      {
        name: "Pruebas",
        decision:
          "Prueba social específica: testimonios con contexto de negocio, números reales y nombres reales.",
        hypothesis: "Las pruebas sociales específicas aumentarían la percepción de credibilidad.",
      },
      {
        name: "Autoridad",
        decision:
          "Elementos de credibilidad ubicados antes del CTA final: socios, resultados y presencia en el mercado.",
        hypothesis: "La credibilidad percibida reduce el riesgo de la decisión y destraba la acción.",
      },
    ],
    hypothesisLabel: "Hipótesis de diseño",
    sketchFocusSuffix: "en foco",
    closing:
      "Faltaba una última decisión, la que más pesó en el resultado final: qué pasa después de que la confianza ya se construyó.",
  },
  ch09: {
    sectionAriaLabel: "La decisión del CTA",
    eyebrow: "Decisión del CTA",
    title: "Reduciendo la fricción para aumentar las conversiones.",
    paragraph:
      "La decisión que más pesó fue reemplazar los formularios tradicionales por conversaciones inmediatas en WhatsApp. Los botones se distribuyeron estratégicamente a lo largo de la página, apareciendo siempre después de momentos de mayor confianza.",
    quote:
      "El usuario nunca necesita buscar un canal de contacto. El próximo paso siempre está disponible.",
    journey: [
      { label: "Hero", cta: false },
      { label: "CTA WhatsApp", cta: true },
      { label: "Beneficios", cta: false },
      { label: "CTA WhatsApp", cta: true },
      { label: "Prueba Social", cta: false },
      { label: "CTA WhatsApp", cta: true },
      { label: "Autoridad", cta: false },
      { label: "CTA Final", cta: true },
    ],
    journeyCaption: "Cada botón aparece exactamente después de un momento que reduce objeciones.",
    closing:
      "El clic en WhatsApp era solo el comienzo. Lo que pasaba en la conversación después decidía si el lead avanzaba o se detenía ahí.",
  },
  ch10: {
    sectionAriaLabel: "Flujo conversacional de Typebot",
    eyebrow: "Después del clic",
    title: "La experiencia continuaba después del clic.",
    paragraph:
      "El clic no terminaba el recorrido. Iniciaba una nueva etapa: un agente de IA en Typebot conversaba con el lead como un SDR, lo calificaba por perfil, facturación y necesidad, y enviaba la conversación directo al vendedor correcto dentro del CRM.",
    chatHeaderTitle: "Flujo de calificación",
    chatHeaderStatus: "Typebot · activo",
    chat: [
      { from: "bot", text: "¡Hola! Qué bueno tenerte aquí. Para dirigirte al vendedor correcto, ¿cuál es el segmento de tu negocio?" },
      { from: "user", text: "Tengo una clínica odontológica." },
      { from: "bot", text: "¡Perfecto! ¿Y cuál es la facturación mensual aproximada de la clínica?" },
      { from: "user", text: "Entre $10 mil y $20 mil." },
      { from: "bot", text: "Genial. ¿Buscas una solución para ahora o estás investigando para el futuro?" },
      { from: "user", text: "Necesito resolver esto lo antes posible." },
      { from: "bot", text: "¡Entendido! Te voy a conectar con el vendedor ideal. Elige el mejor horario en la agenda de abajo." },
    ],
    scheduleTitle: "Agendar reunión",
    scheduleSubtitle: "Calendly · horarios del vendedor",
    scheduleCta: "Ver agenda",
    chatCaption: "Ejemplo representativo del flujo real de calificación.",
    qualifiersLabel: "Qué identifica el flujo en tiempo real",
    qualifiers: [
      { label: "Perfil", value: "Salud · Odontología" },
      { label: "Facturación", value: "$10k a $20k / mes" },
      { label: "Necesidad", value: "Resolverlo lo antes posible" },
      { label: "Vendedor", value: "Definido automáticamente según el perfil" },
    ],
    pipeline: ["Typebot (SDR de IA)", "Calendly", "Vendedor correcto", "CRM"],
    resultParagraph:
      "El resultado: menos fricción para el usuario y oportunidades mucho más calificadas llegando al equipo comercial.",
    screenshotAlt: "Editor visual de Typebot con el flujo real de calificación y enrutamiento por vendedor",
    screenshotCaption:
      "El flujo real construido en el editor visual de Typebot: cada bloque es una decisión de calificación o enrutamiento hacia el vendedor correcto.",
  },
  ch11: {
    sectionAriaLabel: "Optimización continua",
    eyebrow: "Optimización continua",
    title: "El lanzamiento fue solo el comienzo.",
    paragraph:
      "La conversación calificaba al lead; la página en sí nunca estuvo terminada. Evolucionó continuamente en base al comportamiento real de los usuarios.",
    gaCardTitle: "Google Analytics",
    gaCardTag: "Conversión",
    gaCardCaption: "Evolución de la tasa de conversión a lo largo de las iteraciones",
    clarityCardTitle: "Microsoft Clarity",
    clarityCardTag: "Heatmap",
    clarityCardCaption: "Zonas de atención y clics mapeadas en sesiones reales",
    insights: [
      { tool: "Microsoft Clarity", finding: "Sesiones grabadas y heatmaps revelaron patrones de comportamiento y puntos de duda." },
      { tool: "Google Analytics", finding: "Los embudos de adquisición mostraron los cuellos de botella reales del recorrido, sección a sección." },
      { tool: "Iteraciones guiadas por datos", finding: "Ajustes de copy, reposicionamiento de elementos y cambios de jerarquía visual, siempre a partir de una hipótesis." },
    ],
    cycle: ["Observación", "Hipótesis", "Implementación", "Medición", "Aprendizaje"],
    newHypothesisLabel: "Nueva Hipótesis",
    closing: "Ninguna mejora se basó en opiniones. Todas fueron guiadas por datos.",
  },
  ch12: {
    sectionAriaLabel: "Resultado y aprendizaje",
    eyebrow: "Resultado",
    title: "La landing page se convirtió en el principal activo de adquisición de la operación.",
    bigNumberCaption: "de toda la demanda de la operación pasó por esta experiencia",
    barLabelLeft: "Esta landing page",
    barLabelRight: "Demás canales",
    paragraph:
      "La claridad convirtió más que la complejidad. Cada botón de WhatsApp, ubicado en el momento correcto, sostuvo este resultado, y el proceso de optimización continua mantuvo el número en aumento después del lanzamiento.",
    ctaLabel: "Ver la landing page en vivo",
  },
  nextCase: {
    eyebrow: "Próximo caso",
    title: "02 · Intelligence: diseñando experiencias de IA para equipos comerciales.",
    description:
      "Cómo transformar modelos, automatizaciones y recomendaciones en interacciones comprensibles y controlables.",
  },
};
