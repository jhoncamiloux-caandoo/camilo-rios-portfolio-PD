import type { ScaleDictionary } from "../scale";

export const scale: ScaleDictionary = {
  ch01: {
    ariaLabel: "Presentación del caso Scale",
    eyebrow: "03 · Scale",
    title: "Creando un sistema para escalar Growth.",
    description:
      "Cómo transformar patrones visuales y operativos en una infraestructura compartida para acelerar experimentos sin perder consistencia.",
    tags: ["Design System", "Growth", "UX/UI", "Figma", "Storybook"],
    team: "Equipo: 2 product designers.",
    chipSalesFunnel: "Crea un embudo de ventas",
    chipAttendContacts: "Atender contactos",
    ctaCreateAgent: "Crea tu agente",
    ctaBadgeNew: "nuevo",
    ctaTalkToConsultant: "Hablar con un asesor",
  },
  ch02: {
    ariaLabel: "El problema de escalar sin sistema",
    eyebrow: "Problema",
    title:
      "El crecimiento aumenta el número de experiencias. Sin sistema, también aumenta el retrabajo.",
    beforeLabel: "Antes",
    beforeItems: ["Botón A", "Botón B", "Botón C", "Card A", "Card B", "Card C"],
    systemLabel: "Sistema",
    systemNodes: ["Token", "Componente", "Patrón", "Pantalla", "Experimento"],
  },
  ch03: {
    ariaLabel: "Arquitectura del design system",
    eyebrow: "Arquitectura del design system",
    title: "Una decisión en el token, heredada por todo el producto.",
    description:
      "Cada capa existe para que la de arriba nunca tenga que pensar en la de abajo. El diseñador elige un token; todo el producto hereda la decisión.",
    nodes: ["Tokens", "Componentes", "Pantallas", "Producto"],
  },
  ch04: {
    ariaLabel: "Tokens reales del design system",
    eyebrow: "Tokens",
    title: "La única fuente de verdad del producto.",
    description:
      "Estos son los valores reales en producción: la misma paleta y escala tipográfica (Poppins) usadas en todas las páginas de Clint.",
    colorsLabel: "Colores",
    colors: [
      { name: "Fondo", hex: "#060309" },
      { name: "Panel oscuro", hex: "#0d0d12" },
      { name: "Púrpura CTA", hex: "#2d1c7f" },
      { name: "Magenta insignia", hex: "#a600ff" },
      { name: "Púrpura ícono", hex: "#8800ff" },
      { name: "Azul badge", hex: "#3739ad" },
      { name: "Lila stat", hex: "#d1a6ff" },
      { name: "Lila número", hex: "#a787ff" },
      { name: "Verde ícono", hex: "#B6FFC1" },
      { name: "Verde chip", hex: "#43d97b" },
    ],
    gradientsLabel: "Degradados",
    gradients: [
      { name: "barra hero", css: "linear-gradient(90deg, #CF75FF 0%, #A1D8FF 50%, #E95BFF 100%)" },
      { name: "barra estándar", css: "linear-gradient(100deg, #CF75FF 0%, #FF9D5C 30%, #A1D8FF 70%, #7B9BFF 100%)" },
      { name: "marco sección 3", css: "linear-gradient(115deg, #A85FFF 0%, #E95BFF 40%, #8FB4FF 75%, #6AA6FF 100%)" },
    ],
    typographyLabel: "Tipografía · Poppins",
    typeScale: [
      { label: "H1 Hero", size: "52px" },
      { label: "H2 Sección", size: "39px" },
      { label: "H3 Bloque", size: "24px" },
      { label: "Subtítulo", size: "17.5px" },
      { label: "Cuerpo", size: "13–15px" },
      { label: "Eyebrow / insignia", size: "12px caps" },
    ],
    systemNote:
      "Más allá de la identidad visual de Clint, esta es la capa que todo Design System bien construido agrega: una escala sistemática de espaciado, radio y sombra para que cualquier página nueva nazca consistente, sin decisiones ad-hoc.",
    spacingLabel: "Espaciado",
    gridLabel: "Grid y contenedor",
    grid: [
      { label: "Contenedor máximo", value: "1200px" },
      { label: "Gutter", value: "24px" },
      { label: "Respiro entre secciones", value: "96px (72px en bloques compactos)" },
    ],
    radiusLabel: "Radios",
    radius: [
      { name: "xs", px: 8 },
      { name: "sm", px: 12 },
      { name: "md (icon-box)", px: 16 },
      { name: "lg (card)", px: 20 },
      { name: "xl (bloque oscuro)", px: 24 },
      { name: "2xl (full-width)", px: 28 },
      { name: "pill (CTA)", px: 999 },
    ],
    shadowsLabel: "Sombras",
    shadows: [
      { name: "sm", css: "0 1px 3px rgba(0,0,0,.3), 0 4px 16px rgba(0,0,0,.35)" },
      { name: "md", css: "0 14px 40px -14px rgba(0,0,0,.5)" },
      { name: "lg", css: "0 34px 80px -24px rgba(0,0,0,.6)" },
      { name: "brand", css: "0 8px 28px -10px rgba(166,0,255,.5)" },
    ],
  },
  ch05: {
    ariaLabel: "Componentes del design system",
    eyebrow: "Componentes",
    title: "Un componente, todas las páginas.",
    description:
      "Edita un archivo en componentes/ y el cambio aparece en cada página que lo usa. Estas son recreaciones fieles de los componentes reales en producción, misma paleta, mismo comportamiento, y cada campaña nueva lo hereda sin esperar handoff.",
    panels: [
      {
        name: "BotonCTA",
        file: "componentes/BotonCTA.dc.html",
        description:
          "Props: etiqueta, insignia, variante (primario | contorno). El primario usa un degradado púrpura con glow; el contorno se reserva para acciones secundarias.",
      },
      {
        name: "BarraPrompt",
        file: "componentes/BarraPrompt.dc.html",
        description:
          "Barra de prompt con borde en degradado y escritura animada: la misma pieza se repite en el hero y dentro del producto.",
      },
      {
        name: "ChipAgente",
        file: "componentes/ChipAgente.dc.html",
        description:
          "Props: etiqueta, variante (compacto | grande), ícono. Se usa para sugerencias rápidas de acción en toda la plataforma.",
      },
      {
        name: "GloboChat",
        file: "componentes/GloboChat.dc.html",
        description:
          "Globo de conversación con avatar circular o cuadrado: la pieza visual que sostiene toda la narrativa de producto en torno a WhatsApp.",
      },
    ],
    ctaCreateAgent: "Crea un agente de Preventa",
    ctaBadgeNew: "nuevo",
    ctaDownloadApp: "Descargar app",
    chipSalesFunnel: "Crea un embudo de ventas",
    chipAttendContacts: "Atender contactos",
    chatMessage: "Quiero saber cómo funciona",
    chatTime: "22:45",
  },
  ch06: {
    ariaLabel: "Componentes de IA del design system",
    eyebrow: "Componentes de IA",
    title: "Un vocabulario propio para explicar la IA sin volverse un chatbot genérico.",
    description:
      "Cada producto de IA de Clint necesita comunicar la misma promesa de formas distintas. En vez de reinventar en cada página, el sistema tiene tres piezas reutilizables para eso.",
    signatureTitle: "Firma de IA",
    signatureTag: "data-ai-intro",
    signatureDescription:
      "La frase que resume la promesa del producto antes de cualquier prueba: la persona describe, Clint ejecuta.",
    cloudTitle: "Nube de comandos",
    cloudTag: "CSS puro · sin JS",
    cloudDescription:
      "Muestra la amplitud de la IA sin apilar cards: tres carriles de comandos reales atraviesan la marca, pausando al pasar el cursor.",
    meetingTitle: "Inteligencia de reuniones",
    meetingTag: "texto + producto",
    meetingDescription:
      'Convierte una promesa abstracta ("la IA analiza tus reuniones") en producto visible: transcripción, puntaje e insight juntos, sin depender de video.',
    meetingPoints: [
      "La objeción que más aparece y frena la venta.",
      "Los próximos pasos acordados con cada lead.",
      "El patrón de las llamadas que más convierten.",
    ],
  },
  ch07: {
    ariaLabel: "Gobernanza del design system",
    eyebrow: "Gobernanza",
    title: "Un Design System no es solo UI. Es la regla de quién puede cambiar qué.",
    description:
      "En el sistema de Clint, cada componente lleva un estado, una fuente de verdad y una auditoría automática. Es esa disciplina, no la paleta en sí, la que se extiende a cualquier producto nuevo.",
    statesLabel: "Estados de un componente",
    states: [
      { label: "experimental", desc: "Puede cambiar. No usarlo como dependencia central sin avisar." },
      { label: "stable", desc: "Contrato público. Un cambio incompatible exige una versión mayor." },
      { label: "deprecated", desc: "Sigue funcionando durante la migración y señala el sustituto." },
      { label: "removed", desc: "Ya no existe en la implementación; permanece solo en el changelog." },
    ],
    gateLabel: "Definition of Done para cualquier cambio",
    gate: [
      "Usa tokens y componentes existentes, o documenta por qué se necesita un nuevo contrato.",
      "Actualiza la implementación canónica, nunca solo la demostración.",
      "Actualiza el registro al agregar, renombrar o eliminar un componente.",
      "Actualiza la vitrina cuando cambia la apariencia, la anatomía o el uso.",
      "Actualiza el changelog cuando afecta a quien consume el sistema.",
      "Pasa la auditoría automática de sincronización.",
    ],
    debtLabel: "La deuda técnica solo puede bajar",
    debtDescription:
      "Un color escrito a mano en vez de un token es deuda. En vez de fingir que no existe, una línea base congela el número actual: nunca puede subir, y cada reducción se convierte en una línea del changelog.",
    debtTableHeaders: {
      file: "Archivo",
      hardcodedColors: "Colores hardcodeados",
      exposedPrimitives: "Primitivas expuestas",
    },
    debtRows: [
      { file: "components.css", colors: 15, primitives: 23 },
      { file: "effects.css", colors: 9, primitives: 0 },
      { file: "lp.js", colors: 2, primitives: 0 },
    ],
    experimentNote:
      'No todo experimento sobrevive. Una versión inicial de "integraciones" se probó en la vitrina, se marcó para reemplazo y nunca llegó a entrar en el registro oficial. El sistema documentó el cambio en vez de esconder el intento.',
  },
  ch08: {
    ariaLabel: "Design System conectado a Growth",
    eyebrow: "Design System conectado a Growth",
    title: "Un Design System solo importa si acelera el próximo experimento.",
    description:
      "Esa es la diferencia entre un caso genérico de Design System y un caso alineado con el posicionamiento de Growth: el sistema existe para que cada campaña nueva empiece a mitad de camino.",
    nodes: ["Design System", "Componentes reutilizables", "Landing / Campaña", "Experimento", "Aprendizaje", "Iteración"],
  },
  ch09: {
    ariaLabel: "Puente entre diseño y desarrollo",
    eyebrow: "Figma → Storybook",
    title: "El puente entre diseño y desarrollo.",
    description:
      "Tokens y variantes nacen en Figma y se convierten en la referencia que el equipo de desarrollo consulta para implementar cada componente. El objetivo es colaboración, no una integración automatizada entre las herramientas.",
    nodes: ["Figma", "Tokens", "Componente", "Storybook", "Producto"],
  },
  tokenLayers: {
    ariaLabel: "Capas de tokens",
    eyebrow: "Arquitectura de tokens",
    title: "Tres capas, una decisión a la vez.",
    description: "Los primitivos guardan el valor bruto, los semánticos dicen para qué sirven y los de componente lo amarran a la pieza. Cambiar el tema es cambiar una capa, no buscar hex en el código.",
    layers: [{ name: "Primitivo", hint: "valor bruto" }, { name: "Semántico", hint: "intención de uso" }, { name: "Componente", hint: "aplicado a la pieza" }],
    contrastLabel: "Contraste WCAG",
    passLabel: "Pasa AA",
    failLabel: "Reprueba",
    contrastNote: "Calculado en vivo desde los tokens. El morado de la marca no pasa como texto sobre oscuro, por eso existe un token de texto aparte.",
  },
  playground: {
    ariaLabel: "Playground de componentes",
    eyebrow: "Playground",
    title: "Componentes vivos, en todos sus estados.",
    description: "No son capturas: cada pieza de abajo es código corriendo. Cambia estado, variante y tamaño, mira la anatomía y el código que recibe ingeniería.",
    componentsLabel: "Componentes",
    stateLabel: "Estado",
    variantLabel: "Variante",
    sizeLabel: "Tamaño",
    anatomyLabel: "Mostrar anatomía",
    codeLabel: "Código",
    tokensLabel: "Tokens usados",
    states: {"default": "Por defecto", "hover": "Hover", "focus": "Foco", "disabled": "Deshabilitado", "loading": "Cargando", "error": "Error"},
    demo: {"button": "Crear agente", "inputLabel": "Correo de trabajo", "inputPlaceholder": "tu@empresa.com", "inputHelp": "Se usa para enviar la invitación.", "inputError": "Ingresa un correo válido.", "selectLabel": "Etapa del embudo", "selectOptions": ["Prospección", "Calificación", "Negociación"], "switchLabel": "Atención por IA", "checkboxLabel": "Notificar al vendedor", "badges": ["Activo", "Borrador", "Pausado", "Error"], "toastTitle": "Agente publicado", "toastBody": "Clara ya está atendiendo en WhatsApp.", "tabs": ["Resumen", "Configurar", "Probar"], "tooltip": "Duplicar agente", "modalTitle": "¿Pausar automatización?", "modalBody": "El agente deja de responder y las conversaciones vuelven al equipo.", "modalConfirm": "Pausar", "modalCancel": "Cancelar", "emptyTitle": "Aún no hay agentes", "emptyBody": "Crea el primero y empieza a atender en minutos."},
    ctaTitle: "¿Quieres ver el sistema por dentro?",
    ctaDescription: "Te muestro el archivo de Figma, la documentación y cómo lo usa el equipo en el día a día en una llamada corta.",
    ctaPrimary: "Agendar llamada",
    ctaSecondary: "Descargar CV",
  },
  ch10: {
    ariaLabel: "Resultado del sistema",
    eyebrow: "Resultado",
    title: "Un sistema compartido hace que cada página nueva nazca más rápido.",
    description:
      "Tokens y componentes listos eliminan la decisión visual repetida en cada página nueva, y eso también cambia cómo trabajan los agentes de IA dentro del proyecto.",
    speedCaption: "más rápido para construir la misma página",
    speedSource:
      "Estudio controlado de Sparkbox: 8 desarrolladores construyeron el mismo formulario dos veces, una desde cero y otra reutilizando el Design System Carbon de IBM.",
    timeComparison: [
      { label: "Desde cero", value: "4h12" },
      { label: "Con Design System", value: "2h" },
    ],
    aiTokensCaption: "menos tokens para que un agente de IA genere la misma interfaz",
    aiTokensSource:
      "Estimación propia, no un estudio publicado: escribir una sección desde cero (colores, espaciado, estados, responsive) cuesta 1.200–2.000 tokens; importar un componente ya listo cuesta 150–300.",
  },
  nextCase: {
    eyebrow: "Ver otro caso",
    title: "01 · Acquire: diseñando el viaje de adquisición de Clint.",
    description: "CRO y Product Design transformando puntos de contacto en conversión.",
  },
};
