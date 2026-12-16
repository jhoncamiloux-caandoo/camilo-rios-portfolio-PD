import type { BinamikDictionary } from "../binamik";

export const binamik: BinamikDictionary = {
  nav: { label: "Binamik · Xpert & Orb" },
  chapters: {
    navLabel: "Capítulos del caso",
    items: [
      { id: "problema", label: "Problema" },
      { id: "pesquisa", label: "Investigación" },
      { id: "xpert", label: "Xpert" },
      { id: "alerta", label: "Alerta de edad" },
      { id: "orb", label: "Orb" },
      { id: "sistema", label: "Design system" },
      { id: "plataforma", label: "Plataforma" },
      { id: "resultado", label: "Resultado" },
    ],
  },
  roleTags: { mine: "Mi rol", joint: "En conjunto con el equipo", project: "Resultado del proyecto" },
  video: { pause: "Pausar video", play: "Reproducir video" },
  hero: {
    ariaLabel: "Presentación del caso Binamik",
    eyebrow: "Caso · Binamik · 2023",
    title: "La IA que evita que el viajero pierda su paseo.",
    subtitle:
      "Xpert y Orb, de Binamik: el e-commerce que arma itinerarios sin conflictos de horario y la plataforma que organiza la operación detrás de él.",
    stats: [
      { value: 22, prefix: "+", suffix: "%", label: "en ventas online de una agencia de turismo", context: "en los 3 meses siguientes al lanzamiento" },
      { value: 30, prefix: "−", suffix: "%", label: "en problemas posventa", context: "en los 3 meses siguientes al lanzamiento" },
      { value: 46, prefix: "−", suffix: "%", label: "en el tiempo de las tareas en el mapa de cupos", context: "en prueba con 8 agentes de turismo" },
    ],
    meta: [
      { label: "Mi rol", value: "UX/UI Designer en el equipo de diseño liderado por Juan H. Ramirez" },
      { label: "Qué hice", value: "Investigación con usuarios, arquitectura de información, prototipos, UI, pruebas con usuarios, design system y diseño de marca" },
      { label: "Productos", value: "Binamik Xpert (e-commerce con IA) y Binamik Orb (SaaS B2B de gestión)" },
    ],
    heroAlt: "Binamik Orb en desktop y en el celular, con el mapa de cupos y la lista de experiencias",
    scrollHint: "Ver la historia",
  },
  problem: {
    ariaLabel: "El problema",
    eyebrow: "01 · El problema",
    title: "Un paseo perdido no vuelve.",
    body1:
      "Bonito, en Brasil, vive de experiencias con hora marcada: flotación, cascadas, grutas. Si un paseo se atrasa, el siguiente se pierde. Bonitour, con 30 años en el mercado y más de 1 millón de clientes, creó en 2017 Roteiro Fácil, una IA que organiza el itinerario según la duración de cada actividad y el tiempo de traslado entre ellas.",
    body2:
      "Conocía este problema desde adentro: trabajé en Bonitour de 2017 a 2023. En Binamik, esa IA se volvió producto. Nació Xpert, para vender a empresas de turismo y a personas que quieren ofrecer experiencias en su propia ciudad.",
    facts: [
      { value: "30 años", label: "de Bonitour en el mercado" },
      { value: "+1 millón", label: "de clientes atendidos" },
      { value: "2017", label: "nace Roteiro Fácil" },
    ],
    challengeTitle: "El desafío era doble",
    challenges: ["Rehacer el e-commerce donde el viajero arma y compra su itinerario.", "Crear la plataforma para quien vende: la operación, las reservas y las finanzas."],
  },
  research: {
    ariaLabel: "Investigación",
    eyebrow: "02 · Investigación",
    title: "¿Por qué la gente abandonaba antes de comprar?",
    description:
      "Hicimos entrevistas con viajeros y agentes de turismo, evaluación heurística, lectura de tickets de soporte, mapas de calor en Hotjar y embudos en Google Analytics.",
    methods: ["Entrevistas", "Evaluación heurística", "Tickets de soporte", "Hotjar", "Google Analytics", "Card sorting"],
    groups: [
      { title: "Viajeros", items: ["Desconfiaban del precio.", "Tenían dificultad para agregar experiencias.", "Se confundían con el resumen.", "No entendían las fechas de las experiencias ya agregadas."] },
      { title: "Agentes de turismo", items: ["Almuerzo y transporte quedaban escondidos en el precio.", "Las restricciones de peso y altura no aparecían.", "La edad mínima era la principal causa de reclamos y cambios de itinerario."] },
    ],
    compareAlt: "Comparación entre Roteiro Fácil, de 2017, y el nuevo Xpert",
    compareCaption: "De Roteiro Fácil (2017) a Xpert: la misma inteligencia, ahora con el itinerario visible y editable.",
    boardAlt: "Tablero de card sorting con la organización de la información de la plataforma",
    boardCaption: "Card sorting para organizar lo que el viajero necesita ver antes de decidir.",
  },
  xpert: {
    ariaLabel: "El corazón de Xpert",
    eyebrow: "03 · El corazón de Xpert",
    title: "El itinerario se ordena solo con cada paseo.",
    description:
      "Cada experiencia agregada reorganiza el itinerario en tiempo real: duración, traslado y orden por día y horario. Las tarjetas muestran restricciones y lo que está incluido, y el precio aparece detallado.",
    figureAlt: "Ejemplo ilustrativo: tres paseos entran al itinerario, aparece un conflicto de horario y Xpert reorganiza todo en dos días.",
    figureCaption: "Ejemplo ilustrativo de cómo Xpert resuelve un conflicto de horario.",
    testsTitle: "Lo que cambiaron las pruebas de usabilidad",
    tests: ["Alertas más claras, en el punto donde ocurre la decisión.", "Una línea de tiempo más fácil de leer.", "Opciones para guardar, compartir y limpiar el itinerario, pedidas en las entrevistas."],
    storeAlt: "Tienda de Xpert con la lista de experiencias y el itinerario armado al lado",
    cardsAlt: "Tarjetas de experiencias con restricciones, servicios incluidos y alertas",
    alert: {
      eyebrow: "04 · Un niño fuera del paseo",
      title: "Avisar antes del error, no después de la compra.",
      body: "Muchos padres compraban actividades con edad mínima sin darse cuenta. La respuesta fue avisar en 4 momentos, siempre en amarillo, con el mismo lenguaje.",
      steps: ["En la tarjeta de la experiencia", "Al agregar al itinerario", "En el resumen del itinerario", "En la confirmación de compra"],
      badge: "Edad mínima: 8 años",
    },
  },
  orb: {
    ariaLabel: "Binamik Orb",
    eyebrow: "05 · Orb",
    title: "La operación detrás de la venta.",
    intro: "Esta es la parte que quedó conmigo: el mapa de cupos, las reservas y las facturas.",
    mapTitle: "Mapa de cupos",
    mapBody:
      "La capacidad de cada horario en una sola pantalla, blanco para libre y violeta para reservado, con filas que se abren para mostrar los detalles sin perder el contexto.",
    mapStat: { value: 46, prefix: "−", suffix: "%", label: "en el tiempo promedio de las tareas", context: "en prueba de usabilidad con 8 agentes de turismo" },
    mapAlt: "Mapa de cupos de Orb mostrando la ocupación de cada horario y una fila expandida con detalles",
    items: [
      { title: "Reservas", body: "Cada reserva recibe un código único que reúne cliente, productos y pago, para que soporte encuentre todo al instante." },
      { title: "Facturas", body: "Ventas, pagos parciales y deudas en un panel, con detalle por método de pago, impuestos y tasas, y cada factura vinculada a su reserva de origen." },
    ],
    tablesAlt: "Pantallas de reservas y facturas de Orb",
  },
  system: {
    ariaLabel: "Design system",
    eyebrow: "06 · Design system",
    title: "Un sistema para dos productos.",
    body:
      "Los dos productos tenían que hablar el mismo idioma. Armé y mantuve el design system en Figma, con tokens, auto-layout y grids para desktop, tablet y celular. Todos los componentes creados se estandarizaron y publicaron en Storybook, y el mismo componente pasó a servir al e-commerce, al backoffice y a Orb.",
    points: [
      { title: "Figma", body: "Tokens de color, tipografía y espaciado, con auto-layout y grids responsivos." },
      { title: "Storybook", body: "Todos los componentes creados, estandarizados y documentados para el equipo de desarrollo." },
      { title: "Handoff", body: "Menos tiempo entre diseño y código, porque la pieza ya existía en los dos lados." },
    ],
    imageAlt: "Tienda white-label de Xpert en distintas pantallas, construida con el mismo design system",
  },
  platform: {
    ariaLabel: "De producto a plataforma",
    eyebrow: "07 · Plataforma",
    title: "De producto a plataforma.",
    description: "Para los socios, el backoffice se volvió el lugar para vender.",
    items: [
      { title: "Tienda white-label sin código", body: "Colores, logo, idiomas (portugués, inglés y español), Google Analytics, Pixel y WhatsApp." },
      { title: "Experiencias por estado", body: "Con un bloqueo que impide desactivar una experiencia que todavía está en itinerarios activos." },
      { title: "Itinerarios ajustables", body: "Controles simples para ajustar la IA, con vista previa en tiempo real." },
    ],
    images: [
      { src: "backoffice-dashboard", alt: "Dashboard del backoffice con tráfico, abandono de carrito y experiencias más vendidas" },
      { src: "backoffice-experiencias", alt: "Gestión de experiencias del backoffice organizada por estado" },
      { src: "backoffice-roteirizacao", alt: "Configuración de itinerarios de Xpert con controles simples" },
    ],
    flowsAlt: "Mapa de las áreas del backoffice y del e-commerce",
  },
  results: {
    ariaLabel: "Resultado",
    eyebrow: "08 · Resultado",
    title: "Lo que cambió.",
    cards: [
      { kind: "growth", value: 22, prefix: "+", suffix: "%", label: "en ventas online de una agencia de turismo", context: "en los 3 meses siguientes al lanzamiento", before: "antes", after: "después" },
      { kind: "tickets", value: 30, prefix: "−", suffix: "%", label: "en problemas posventa", context: "en los 3 meses siguientes al lanzamiento" },
      { kind: "timer", value: 46, prefix: "−", suffix: "%", label: "en el tiempo promedio de las tareas", context: "en el mapa de cupos, con 8 agentes", before: "antes", after: "después" },
      { kind: "system", label: "Handoff más rápido", context: "todos los componentes estandarizados y publicados en Storybook", grid: "Storybook" },
    ],
  },
  learning: {
    ariaLabel: "Aprendizaje",
    eyebrow: "Lo que aprendí",
    title: "En un producto con IA, el diseño no está en el algoritmo.",
    body: "Está en lograr que la persona confíe en lo que decide: mostrar el porqué, avisar antes del error y dejar la decisión final a quien compra.",
  },
  nextCase: {
    eyebrow: "Próximo caso",
    title: "Sitio Clint 2026",
    description: "Vender IA a quien desconfía de la IA: del objetivo y el recorrido al código publicado.",
  },
};
