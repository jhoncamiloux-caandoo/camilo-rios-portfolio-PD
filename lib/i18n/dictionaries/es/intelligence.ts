import type { IntelligenceDictionary } from "../intelligence";

export const intelligence: IntelligenceDictionary = {
  ch01: {
    ariaLabel: "Presentación del caso Intelligence",
    eyebrow: "02 · Intelligence",
    title: "Una inteligencia. Toda tu operación.",
    description:
      "Cómo transformar modelos, automatizaciones y recomendaciones en experiencias comprensibles, accionables y controlables por el usuario.",
    tags: ["AI UX", "Product Design", "Automation", "Growth"],
    teamNote:
      "Equipo: 2 product designers, definiendo el comportamiento de los agentes junto con el equipo de ingeniería.",
    heroImageAlt: "Plataforma Clint con el copiloto de IA",
    crm: {"pipeline": "Ventas · Embudo IA", "cols": ["Prospección IA", "Calificación IA", "Seguimiento IA", "Ganado"], "moved": "La IA movió a {name} a {col}", "actions": ["{name} llegó por WhatsApp", "La IA calificó a {name} por WhatsApp", "La IA agendó seguimiento con {name}", "La IA cerró el negocio con {name}"], "agent": "Agente de IA"},
  },
  ch02: {
    ariaLabel: "El problema de la IA sin UX",
    eyebrow: "Problema",
    title: "La IA no debería sumar complejidad a un producto que debería simplificar.",
    withoutUxLabel: "Sin UX",
    withoutUxNodes: ["Usuario", "Prompt", "IA", "?", "Resultado"],
    designedLabel: "Experiencia diseñada",
    designedNodes: ["Intención", "Contexto", "IA", "Recomendación", "Validación humana", "Acción", "Feedback"],
  },
  ch03: {
    ariaLabel: "Arquitectura de la experiencia de IA",
    eyebrow: "AI Experience Architecture",
    title: "Cada estado del modelo necesita una decisión de interfaz.",
    description:
      "Desde la intención del usuario hasta el feedback que refina el próximo ciclo: ocho estados, ocho decisiones de diseño.",
    states: [
      { title: "Input", description: "El usuario describe lo que necesita en lenguaje natural, sin formularios ni campos técnicos." },
      { title: "Contexto", description: "El sistema reúne el historial de la conversación, datos del CRM y la etapa del embudo antes de responder." },
      { title: "Procesamiento", description: "El modelo interpreta la intención y decide qué acción, agente o flujo se aplica." },
      { title: "Resultado", description: "Se genera una recomendación, nunca una acción irreversible tomada por sí sola." },
      { title: "Confianza / explicación", description: "La interfaz muestra por qué apareció esa recomendación, no solo qué hacer." },
      { title: "Validación humana", description: "El vendedor aprueba, edita o rechaza antes de que algo llegue al cliente." },
      { title: "Acción", description: "Solo después de la validación se envía el mensaje, se agenda la reunión o el negocio avanza." },
      { title: "Feedback", description: "El resultado de la acción retroalimenta al modelo, refinando la próxima recomendación." },
    ],
  },
  ch04: {
    ariaLabel: "Human in the loop",
    eyebrow: "Human in the loop",
    title: "La IA recomienda. El usuario decide.",
    description:
      "Ninguna automatización actúa sola en nombre del vendedor. La interfaz fue diseñada para que la IA acelere la decisión, sin sustituir nunca el criterio humano.",
    considerations: ["Control", "Transparencia", "Confianza", "Feedback", "Error", "Reversibilidad"],
    flow: {
      aiSuggests: "La IA sugiere",
      userDecides: "El usuario decide",
      approve: "Aprueba",
      edit: "Edita",
      reject: "Rechaza",
      actionExecuted: "Acción ejecutada",
    },
  },
  ch05: {
    ariaLabel: "Demo del producto guiada por el scroll",
    eyebrow: "De la conversación a la decisión",
    title: "Una atención, de principio a fin.",
    description: "Desplázate y acompaña a una paciente dentro de Clint: la conversación de WhatsApp se vuelve card, tarea, cita e indicador, en la misma pantalla.",
    nicheNote: "Ejemplo: una clínica. El mismo agente califica y agenda en inmobiliarias, escuelas, gimnasios y cualquier negocio que vende por WhatsApp.",
    steps: [
      { title: "La paciente escribe por WhatsApp", body: "El mensaje llega a la misma pantalla donde trabaja la recepción. Sin cambiar de pestaña, sin el celular en la mano." },
      { title: "El card nace en el CRM", body: "Contacto, canal e historial se vuelven un card en Nuevo contacto, automáticamente." },
      { title: "La IA crea la siguiente tarea", body: "Aura lee la conversación y deja el próximo paso listo para la recepción." },
      { title: "La paciente agenda", body: "Horario acordado en la conversación, card movido a Agendados." },
      { title: "El indicador se actualiza", body: "Un clic en Indicadores y la operación aparece en lenguaje simple: quién agendó, quién vino, quién faltó." },
    ],
    hint: "Desplázate para seguir",
    demo: {"cols": ["Nuevo contacto", "Agendados", "Confirmados", "Control", "Reactivación"], "tags": {"instagram": "Instagram", "site": "Sitio", "mon": "Lun 28/09", "tue": "Mar 29/09", "confirmed": "Confirmó", "ret15": "Control 15d", "ret30": "Control 30d", "m8": "8 meses", "y1": "1 año"}, "task": "Enviar horarios de evaluación · hoy, 14:00", "sched": "Jue, 01/10 · 10:00", "clinic": "Clínica Sonrisa", "crumb": "Pacientes", "patients": "pacientes", "addPatient": "Paciente +", "kpis": [["Citas agendadas", "Este mes"], ["Pacientes atendidos", "90% asistió"], ["Inasistencias", "4 menos que en agosto"], ["Pacientes reactivados", "Volvieron tras 6+ meses"]], "kpiUp": "+1 ahora · Ana Beatriz", "dash": "Indicadores", "dashChip": "Operación de la clínica", "thisMonth": "Este mes", "allPros": "Todos los profesionales", "chart1": "Citas agendadas vs. realizadas", "scheduled": "Agendadas", "done": "Realizadas", "today": "Hoy", "chart2": "De dónde vienen los pacientes", "referral": "Referido", "chart3": "Cuándo escriben más los pacientes", "less": "menos", "more": "más", "days": ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"], "chart4": "Tasa de asistencia", "gaugeSub": "186 de 207 pacientes vinieron", "gaugeMeta": "Meta de la clínica: 92%", "input": "Escribe un mensaje…", "stepOf": "Paso {n} de 5", "capTitle": "Una atención, de principio a fin", "capDesc": "Desplázate para seguir el recorrido de una paciente dentro de Clint.", "convo": [["¡Hola, buenas tardes! Vi su publicación en Instagram sobre blanqueamiento y me dio curiosidad", "13:42"], ["Pero tengo un poco de sensibilidad en los dientes, ¿puedo hacerlo?", "13:42"], ["¡Hola, Ana! Soy Camila, de Clínica Sonrisa. Qué bueno que escribiste", "13:44"], ["Sí, puedes. La evaluación sirve justamente para revisar esa sensibilidad con calma e indicarte el mejor camino", "13:45"], ["Ay, qué alivio. Confieso que me da un poco de miedo que duela jaja", "13:47"], ["Te entiendo. La Dra. Paula es muy cuidadosa y explica todo antes. Tengo el jueves a las 10 o el viernes a las 16:30, ¿cuál te queda mejor?", "13:48"], ["El jueves a las 10 está perfecto", "13:50"], ["Listo, agendado: jueves 01/10 a las 10. Un día antes te mando un recordatorio por aquí", "13:51"], ["¡Gracias, Camila! Hasta el jueves", "13:51"]]},
    ctaText: "Conoce la experiencia completa en el sitio hecho para clínicas.",
    ctaButton: "Ver el sitio de clínicas",
  },
  ch06: {
    ariaLabel: "Alcance y resultado",
    eyebrow: "Misma arquitectura, más roles",
    title: "Un mismo sistema, diez roles distintos en la operación.",
    description:
      "El mismo copiloto que acompaña la conversación de ventas cubre otros nueve frentes de la operación, cada uno con el nivel de autonomía que la situación exige: las tareas rutinarias siguen directo, las decisiones de mayor riesgo siguen pasando por una persona.",
    agents: [
      { nome: "Atención", faz: "Atiende por WhatsApp y dirige al cliente hacia lo que necesita." },
      { nome: "Preventa", faz: "Califica al lead y lo agenda con el vendedor correcto." },
      { nome: "Vendedor", faz: "Presenta, resuelve objeciones y envía el enlace de pago." },
      { nome: "Consultor", faz: "Entiende la necesidad antes de recomendar la solución." },
      { nome: "Cobranza", faz: "Recuerda el vencimiento, reenvía el comprobante y negocia el atraso." },
      { nome: "Soporte", faz: "Resuelve la duda del cliente y escala al equipo cuando hace falta." },
      { nome: "Recepción", faz: "Agenda, confirma la asistencia y reprograma, sin necesitar a alguien disponible para eso." },
      { nome: "Seguimiento", faz: "Vuelve a contactar a quien dejó de responder, en el momento justo, sin olvidarlo." },
      { nome: "Posventa", faz: "Acompaña al cliente nuevo, recoge feedback y abre la recompra." },
      { nome: "Encuestas", faz: "Realiza la encuesta de satisfacción y organiza las respuestas." },
    ],
    agentActiveLabel: "agente activo",
    recreationCaption: "Recreación fiel de los componentes reales de creación de agentes de Clint.",
    agentsEyebrow: "Agentes de IA",
    rotatingRoleSuffix: "ahora es un agente de IA.",
    cardDescription:
      "Atiende cada contacto en cuanto llega, lo califica y lo dirige, con el mismo control humano en cada decisión.",
    promptPhrases: [
      "Un agente de preventa",
      "Un agente de cobranza",
      "Un agente de soporte",
      "Un agente de recepción",
    ],
    realAgentImageAlt:
      "Pantalla real de Clint probando y configurando un agente de IA, con comandos en globos de conversación",
    realAgentCaption:
      "Pantalla real de la plataforma: un agente siendo probado y configurado antes de pasar a producción.",
    resultLabel: "Resultado en la práctica",
    resultDescription:
      "Los agentes ayudaron a la operación a llegar a estos números. El comportamiento de cada uno fue diseñado por los designers, programado por el equipo de ingeniería y configurado caso por caso a partir de los datos que cada cliente aportaba durante la implementación.",
    metrics: [
      { value: 21, suffix: "x", label: "más probabilidad de calificar" },
      { value: 60, suffix: "%", label: "de las ventas después del 5º contacto" },
      { value: 30, prefix: "+", suffix: "%", label: "reuniones agendadas en la conversación" },
      { value: 10, prefix: "+", suffix: "%", label: "ingresos que ya se estaban perdiendo" },
    ],
    metricsCaption: "Promedios comunicados por la propia plataforma Clint a sus clientes.",
  },
  nextCase: {
    eyebrow: "Próximo caso",
    title: "03 · Scale: creando un sistema para escalar Growth.",
    description: "Cómo los estándares visuales y operativos aceleran experimentos sin perder consistencia.",
  },
};
