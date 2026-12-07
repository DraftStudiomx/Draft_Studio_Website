import type { Landing } from "@/components/landing/types";

/* ─────────────────────────────────────────────────────────────────────────
   AI automation pages — hub + 3 services.
   Copy rules: "estudio" in copy, "agencia" only in meta titles.
   No prices, no invented metrics. The dental case is real and anonymous.
   ───────────────────────────────────────────────────────────────────────── */

const DENTAL_STACK = ["Google Calendar", "Doctoralia", "n8n", "Stripe", "SMS", "Email"];

export const AI_HUB: Landing = {
  path: "/ai-automation",
  serviceType: "AI automation",
  es: {
    meta: {
      title: "Agencia de automatización con IA en México",
      description:
        "Automatizamos reservas, WhatsApp, contenido y procesos internos con IA y n8n, conectados a las herramientas que ya usas. Estudio en México para negocios en México y USA.",
    },
    breadcrumb: { name: "Automatización con IA" },
    eyebrow: "Automatización con IA · México · USA",
    h1: "Automatización con IA para negocios",
    lead:
      "Conectamos las herramientas que ya usas (agenda, WhatsApp, correo, pagos) para que las tareas que se repiten todos los días se hagan solas. Diseñamos el flujo, lo construimos con n8n e IA y lo entregamos funcionando.",
    primaryCta: "Agendar diagnóstico",
    secondaryCta: "Escribir por WhatsApp",
    itemsTitle: "Qué automatizamos",
    items: [
      {
        title: "Clínicas y consultorios",
        desc: "Reservas, confirmaciones, recordatorios, cambios de cita y pagos conectados a tu agenda.",
        href: "/ai-automation/clinics",
      },
      {
        title: "Agentes de WhatsApp",
        desc: "Un asistente que responde con la información de tu negocio, agenda y pasa a una persona cuando hace falta.",
        href: "/ai-automation/whatsapp",
      },
      {
        title: "Contenido para redes",
        desc: "Calendario, borradores con IA en el tono de tu marca, aprobación y publicación programada.",
        href: "/ai-automation/social-content",
      },
      {
        title: "Procesos internos",
        desc: "Formularios que llegan a tu CRM, cotizaciones, reportes y avisos al equipo sin copiar y pegar.",
      },
    ],
    case: {
      label: "Caso · Clínica dental · California, USA · 2026",
      title: "Una agenda que confirma, recuerda y cobra sola",
      context:
        "Construimos para una clínica dental en California el sistema que lleva cada cita de la reserva al pago: confirmación, recordatorio, cambio de cita y cobro, sin que recepción tenga que hacerlo a mano.",
      flowTitle: "El flujo",
      flow: [
        { title: "Reserva", desc: "El paciente agenda su cita." },
        { title: "Confirmación", desc: "Recibe la confirmación por SMS o correo." },
        { title: "Recordatorio", desc: "Le llega un recordatorio antes de la cita." },
        { title: "Cambio de cita", desc: "Si no puede, reprograma desde el enlace." },
        { title: "Pago", desc: "Paga en línea con Stripe." },
      ],
      stackLabel: "Herramientas",
      stack: DENTAL_STACK,
      link: { label: "Ver automatización para clínicas", href: "/ai-automation/clinics" },
    },
    stepsTitle: "Cómo trabajamos",
    steps: [
      { title: "Diagnóstico", desc: "Revisamos cómo trabajas hoy, qué herramientas usas y qué tareas se repiten." },
      { title: "Diseño del flujo", desc: "Dibujamos el proceso completo y acordamos qué hace el sistema y qué sigue en manos de tu equipo." },
      { title: "Construcción y pruebas", desc: "Lo construimos sobre tus cuentas y lo probamos con casos reales antes de encenderlo." },
      { title: "Entrega y ajuste", desc: "Te lo entregamos documentado, acompañamos las primeras semanas y ajustamos lo necesario." },
    ],
    chipsTitle: "Herramientas con las que trabajamos",
    chips: ["n8n", "OpenAI", "Claude", "Google Workspace", "WhatsApp Business", "Stripe", "Doctoralia", "APIs a medida"],
    faqTitle: "Preguntas frecuentes",
    faq: [
      {
        q: "¿Qué es la automatización con IA para un negocio?",
        a: "Es conectar tus herramientas para que las tareas repetidas (confirmar citas, contestar preguntas, mover datos, preparar reportes) se hagan solas. La IA se usa donde hace falta entender texto o redactar; el resto son flujos automáticos.",
      },
      {
        q: "¿Tengo que cambiar las herramientas que ya uso?",
        a: "Normalmente no. Trabajamos sobre lo que ya usas siempre que tenga una forma de conectarse (API o integración). Si algo no se puede conectar, te lo decimos en el diagnóstico.",
      },
      {
        q: "¿Cuánto cuesta una automatización?",
        a: "Cada proyecto se cotiza a medida según el flujo, las herramientas y el volumen. En el diagnóstico definimos el alcance y te enviamos una propuesta clara.",
      },
      {
        q: "¿Trabajan con negocios fuera de México?",
        a: "Sí. Trabajamos con clientes en México y USA, en español o inglés, en horario del centro (el mismo de Texas y Chicago).",
      },
      {
        q: "¿Quién mantiene el sistema después de la entrega?",
        a: "Te lo entregamos documentado para que tu equipo entienda cómo funciona. Si lo prefieres, nosotros lo mantenemos y lo ajustamos cada mes.",
      },
    ],
    ctaEyebrow: "Empecemos",
    ctaTitle: "¿Qué tarea quieres dejar de hacer a mano?",
    ctaSub: "Agenda un diagnóstico de 30 minutos. Revisamos tu proceso y te decimos qué se puede automatizar.",
  },
  en: {
    meta: {
      title: "AI Automation Agency · n8n & AI Workflows",
      description:
        "We automate bookings, WhatsApp, content and internal workflows with AI and n8n, connected to the tools you already use. Studio based in Mexico, working with US businesses on Central Time.",
    },
    breadcrumb: { name: "AI automation" },
    eyebrow: "AI automation · Mexico · USA",
    h1: "AI automation for small businesses",
    lead:
      "We connect the tools you already use (calendar, WhatsApp, email, payments) so the tasks your team repeats every day run on their own. We design the workflow, build it with n8n and AI, and hand it over working.",
    primaryCta: "Book a discovery call",
    secondaryCta: "Message us on WhatsApp",
    itemsTitle: "What we automate",
    items: [
      {
        title: "Clinics & medical practices",
        desc: "Bookings, confirmations, reminders, rescheduling and payments connected to your calendar.",
        href: "/ai-automation/clinics",
      },
      {
        title: "WhatsApp AI agents",
        desc: "An assistant that answers with your business information, books appointments and hands off to a person when needed.",
        href: "/ai-automation/whatsapp",
      },
      {
        title: "Social media content",
        desc: "Content calendar, AI drafts in your brand voice, approval and scheduled publishing.",
        href: "/ai-automation/social-content",
      },
      {
        title: "Internal workflows",
        desc: "Forms that land in your CRM, quotes, reports and team alerts, with no copy and paste.",
      },
    ],
    case: {
      label: "Case · Dental clinic · California, USA · 2026",
      title: "A calendar that confirms, reminds and collects on its own",
      context:
        "For a dental clinic in California we built the system that takes every appointment from booking to payment: confirmation, reminder, rescheduling and payment, without the front desk doing it by hand.",
      flowTitle: "The flow",
      flow: [
        { title: "Booking", desc: "The patient books an appointment." },
        { title: "Confirmation", desc: "They get a confirmation by SMS or email." },
        { title: "Reminder", desc: "A reminder arrives before the visit." },
        { title: "Rescheduling", desc: "If they can't make it, they reschedule from the link." },
        { title: "Payment", desc: "They pay online with Stripe." },
      ],
      stackLabel: "Tools",
      stack: DENTAL_STACK,
      link: { label: "See automation for clinics", href: "/ai-automation/clinics" },
    },
    stepsTitle: "How we work",
    steps: [
      { title: "Discovery", desc: "We review how you work today, which tools you use and which tasks repeat." },
      { title: "Workflow design", desc: "We map the full process and agree on what the system does and what stays with your team." },
      { title: "Build & test", desc: "We build it on your own accounts and test it with real cases before switching it on." },
      { title: "Handover & tuning", desc: "You get it documented; we stay close for the first weeks and adjust what's needed." },
    ],
    chipsTitle: "Tools we work with",
    chips: ["n8n", "OpenAI", "Claude", "Google Workspace", "WhatsApp Business", "Stripe", "Doctoralia", "Custom APIs"],
    faqTitle: "FAQ",
    faq: [
      {
        q: "What is AI automation for a small business?",
        a: "It means connecting your tools so repetitive tasks (confirming appointments, answering questions, moving data, preparing reports) happen on their own. AI is used where text needs to be understood or written; the rest are automated workflows.",
      },
      {
        q: "Do I need to replace the tools I already use?",
        a: "Usually not. We build on top of what you use as long as it can be connected (API or integration). If something can't be connected, we tell you during discovery.",
      },
      {
        q: "How much does an automation cost?",
        a: "Every project is quoted to fit the workflow, the tools and the volume. In the discovery call we define the scope and send you a clear proposal.",
      },
      {
        q: "Do you work with US businesses?",
        a: "Yes. We work with clients in the US and Mexico, in English or Spanish, on Central Time (same as Texas and Chicago).",
      },
      {
        q: "Who maintains the system after handover?",
        a: "We hand it over documented so your team understands how it works. If you prefer, we maintain and adjust it every month.",
      },
    ],
    ctaEyebrow: "Let's start",
    ctaTitle: "Which task do you want to stop doing by hand?",
    ctaSub: "Book a 30-minute discovery call. We review your process and tell you what can be automated.",
  },
};

export const AI_CLINICS: Landing = {
  path: "/ai-automation/clinics",
  serviceType: "Appointment automation for clinics",
  es: {
    meta: {
      title: "Automatización de citas para clínicas y consultorios",
      description:
        "Reservas, confirmaciones, recordatorios, cambios de cita y pagos automáticos para clínicas dentales y consultorios médicos. Conectado a Google Calendar, Doctoralia y Stripe.",
    },
    breadcrumb: { name: "Clínicas y consultorios", parent: { name: "Automatización con IA", path: "/ai-automation" } },
    eyebrow: "Automatización con IA · Clínicas y consultorios",
    h1: "Automatización para clínicas y consultorios",
    lead:
      "Reservas, confirmaciones, recordatorios, cambios de cita y pagos funcionando solos, conectados a la agenda que ya usa tu clínica. Lo construimos para una clínica dental en California y lo adaptamos a consultorios médicos.",
    primaryCta: "Agendar diagnóstico",
    secondaryCta: "Escribir por WhatsApp",
    itemsTitle: "Qué hace el sistema",
    items: [
      { title: "Reservas", desc: "Cada cita nueva entra a tu agenda sin que nadie la capture." },
      { title: "Confirmaciones", desc: "El paciente recibe su confirmación por SMS o correo en cuanto reserva." },
      { title: "Recordatorios", desc: "Un recordatorio antes de la cita para que no se le olvide." },
      { title: "Cambios de cita", desc: "Si no puede asistir, reprograma desde un enlace y la agenda se actualiza." },
      { title: "Pagos", desc: "Cobro en línea con Stripe, ligado a la cita." },
    ],
    case: {
      label: "Caso · Clínica dental · California, USA · 2026",
      title: "Una agenda que confirma, recuerda y cobra sola",
      context:
        "La clínica quería que cada cita siguiera su curso sin depender de recepción: que se confirmara, se recordara, se pudiera mover y se cobrara de forma automática. Conectamos su agenda, Doctoralia y Stripe con un flujo en n8n que avisa al paciente por SMS o correo en cada paso.",
      flowTitle: "El flujo, paso a paso",
      flow: [
        { title: "El paciente reserva", desc: "La cita entra a la agenda de la clínica en Google Calendar." },
        { title: "Confirmación", desc: "Recibe la confirmación por SMS o correo, con los datos de su cita." },
        { title: "Recordatorio", desc: "Antes de la cita le llega un recordatorio automático." },
        { title: "Puede reprogramar", desc: "Si no puede asistir, elige otro horario desde el enlace y la agenda se actualiza." },
        { title: "Pago", desc: "Paga en línea con Stripe y el cobro queda ligado a su cita." },
      ],
      stackLabel: "Herramientas",
      stack: DENTAL_STACK,
      note: "Caso anónimo por confidencialidad de la clínica.",
    },
    stepsTitle: "También para consultorios médicos",
    steps: [
      { title: "Dentistas", desc: "Consultas, limpiezas, tratamientos por etapas y seguimiento." },
      { title: "Médicos especialistas", desc: "Primera consulta, seguimiento y recordatorios de estudios." },
      { title: "Fisioterapia y nutrición", desc: "Sesiones recurrentes y paquetes con cobro por sesión." },
      { title: "Psicología", desc: "Citas semanales, cambios frecuentes y pago previo a la sesión." },
    ],
    chipsTitle: "Se conecta con",
    chips: ["Google Calendar", "Doctoralia", "Stripe", "SMS", "Email", "WhatsApp", "Tu sitio web"],
    faqTitle: "Preguntas frecuentes",
    faq: [
      {
        q: "¿Funciona con Doctoralia?",
        a: "Sí. El sistema de la clínica dental en California trabaja con Doctoralia y Google Calendar.",
      },
      {
        q: "¿Y si mi consultorio no usa Doctoralia?",
        a: "Podemos trabajar con Google Calendar u otra agenda que tenga forma de conectarse. Lo revisamos en el diagnóstico.",
      },
      {
        q: "¿Los pacientes tienen que instalar algo?",
        a: "No. Reciben mensajes por SMS o correo con un enlace para confirmar, reprogramar o pagar.",
      },
      {
        q: "¿Los mensajes pueden ir en español e inglés?",
        a: "Sí. Los mensajes se configuran en el idioma de tus pacientes.",
      },
      {
        q: "¿Cuánto cuesta?",
        a: "Se cotiza a medida según tu agenda, tus herramientas y los pasos que quieras automatizar. En el diagnóstico definimos el alcance.",
      },
    ],
    ctaEyebrow: "Para tu clínica",
    ctaTitle: "Que tu agenda trabaje sola",
    ctaSub: "Agenda un diagnóstico de 30 minutos. Revisamos cómo manejas tus citas hoy y qué se puede automatizar.",
  },
  en: {
    meta: {
      title: "Appointment Automation for Dental Clinics & Medical Practices",
      description:
        "Automated bookings, confirmations, reminders, rescheduling and payments for dental clinics and medical practices. Connected to Google Calendar, Doctoralia and Stripe.",
    },
    breadcrumb: { name: "Clinics & medical practices", parent: { name: "AI automation", path: "/ai-automation" } },
    eyebrow: "AI automation · Clinics & practices",
    h1: "Appointment automation for clinics and medical practices",
    lead:
      "Bookings, confirmations, reminders, rescheduling and payments running on their own, connected to the calendar your clinic already uses. We built it for a dental clinic in California and adapt it to medical practices.",
    primaryCta: "Book a discovery call",
    secondaryCta: "Message us on WhatsApp",
    itemsTitle: "What the system does",
    items: [
      { title: "Bookings", desc: "Every new appointment lands in your calendar without anyone typing it in." },
      { title: "Confirmations", desc: "Patients get their confirmation by SMS or email as soon as they book." },
      { title: "Reminders", desc: "A reminder before the visit so it doesn't slip their mind." },
      { title: "Rescheduling", desc: "If they can't make it, they pick a new time from a link and the calendar updates." },
      { title: "Payments", desc: "Online payment with Stripe, tied to the appointment." },
    ],
    case: {
      label: "Case · Dental clinic · California, USA · 2026",
      title: "A calendar that confirms, reminds and collects on its own",
      context:
        "The clinic wanted every appointment to run its course without relying on the front desk: confirmed, reminded, movable and paid automatically. We connected their calendar, Doctoralia and Stripe with an n8n workflow that messages the patient by SMS or email at every step.",
      flowTitle: "The flow, step by step",
      flow: [
        { title: "The patient books", desc: "The appointment lands in the clinic's Google Calendar." },
        { title: "Confirmation", desc: "They get a confirmation by SMS or email with their appointment details." },
        { title: "Reminder", desc: "An automatic reminder arrives before the visit." },
        { title: "They can reschedule", desc: "If they can't make it, they choose another time from the link and the calendar updates." },
        { title: "Payment", desc: "They pay online with Stripe and the payment is tied to their appointment." },
      ],
      stackLabel: "Tools",
      stack: DENTAL_STACK,
      note: "Anonymous case to protect the clinic's confidentiality.",
    },
    stepsTitle: "Also for medical practices",
    steps: [
      { title: "Dentists", desc: "Check-ups, cleanings, staged treatments and follow-ups." },
      { title: "Medical specialists", desc: "First visits, follow-ups and reminders for tests." },
      { title: "Physical therapy & nutrition", desc: "Recurring sessions and packages with per-session payment." },
      { title: "Therapists", desc: "Weekly appointments, frequent changes and payment before the session." },
    ],
    chipsTitle: "Connects with",
    chips: ["Google Calendar", "Doctoralia", "Stripe", "SMS", "Email", "WhatsApp", "Your website"],
    faqTitle: "FAQ",
    faq: [
      {
        q: "Does it work with Doctoralia?",
        a: "Yes. The system for the dental clinic in California runs on Doctoralia and Google Calendar.",
      },
      {
        q: "What if my practice doesn't use Doctoralia?",
        a: "We can work with Google Calendar or another scheduling tool that can be connected. We check it in the discovery call.",
      },
      {
        q: "Do patients need to install anything?",
        a: "No. They get SMS or email messages with a link to confirm, reschedule or pay.",
      },
      {
        q: "Can messages go out in English and Spanish?",
        a: "Yes. Messages are set up in your patients' language.",
      },
      {
        q: "How much does it cost?",
        a: "It's quoted to fit your calendar, your tools and the steps you want to automate. We define the scope in the discovery call.",
      },
    ],
    ctaEyebrow: "For your clinic",
    ctaTitle: "Let your calendar run itself",
    ctaSub: "Book a 30-minute discovery call. We review how you handle appointments today and what can be automated.",
  },
};

export const AI_WHATSAPP: Landing = {
  path: "/ai-automation/whatsapp",
  serviceType: "WhatsApp AI agent",
  es: {
    meta: {
      title: "Chatbot de WhatsApp con IA para negocios",
      description:
        "Agentes de WhatsApp con IA que responden con la información de tu negocio, agendan citas, toman datos y pasan a una persona cuando hace falta. Hechos a medida en México.",
    },
    breadcrumb: { name: "Agentes de WhatsApp", parent: { name: "Automatización con IA", path: "/ai-automation" } },
    eyebrow: "Automatización con IA · WhatsApp",
    h1: "Agentes de WhatsApp con IA para negocios",
    lead:
      "Un asistente que contesta en WhatsApp con la información de tu negocio, agenda citas, toma datos y pasa la conversación a una persona cuando hace falta. Tus clientes reciben respuesta a cualquier hora y tu equipo atiende solo lo que necesita atención.",
    primaryCta: "Agendar diagnóstico",
    secondaryCta: "Escribir por WhatsApp",
    itemsTitle: "Qué hace el agente",
    items: [
      { title: "Responde preguntas", desc: "Horarios, servicios, ubicación, requisitos: contesta con la información que tú apruebas." },
      { title: "Agenda y cotiza", desc: "Ofrece horarios disponibles, aparta citas y arma cotizaciones sencillas." },
      { title: "Toma datos", desc: "Guarda nombre, teléfono y lo que necesita el cliente en tu CRM o en una hoja." },
      { title: "Pasa a una persona", desc: "Cuando la pregunta sale de lo previsto, avisa a tu equipo y le pasa la conversación." },
    ],
    stepsTitle: "Cómo lo construimos",
    steps: [
      { title: "Base de conocimiento", desc: "Reunimos lo que el agente debe saber: servicios, precios que quieras compartir, políticas y preguntas frecuentes." },
      { title: "Reglas y límites", desc: "Definimos qué puede responder, qué no y en qué momento pasa a una persona." },
      { title: "Conexión", desc: "Lo conectamos a la API oficial de WhatsApp Business, a tu agenda y a tu CRM." },
      { title: "Pruebas y ajuste", desc: "Lo probamos con conversaciones reales antes de abrirlo y lo ajustamos las primeras semanas." },
    ],
    chipsTitle: "Herramientas",
    chips: ["WhatsApp Business API", "n8n", "OpenAI", "Claude", "Google Calendar", "Google Sheets", "CRM"],
    faqTitle: "Preguntas frecuentes",
    faq: [
      {
        q: "¿Necesito la API de WhatsApp Business?",
        a: "Sí. Para automatizar conversaciones se usa la API oficial de WhatsApp Business. Te acompañamos en el alta.",
      },
      {
        q: "¿El agente puede inventar respuestas?",
        a: "Lo limitamos a la información que tú apruebas. Si no sabe algo, lo dice y pasa la conversación a una persona.",
      },
      {
        q: "¿Puedo ver las conversaciones?",
        a: "Sí. Las conversaciones quedan registradas y tu equipo puede entrar en cualquier momento.",
      },
      {
        q: "¿Responde en inglés y español?",
        a: "Sí. Responde en el idioma en que le escriben.",
      },
      {
        q: "¿Cuánto cuesta?",
        a: "Se cotiza a medida según lo que debe hacer el agente y con qué herramientas se conecta. En el diagnóstico definimos el alcance.",
      },
    ],
    ctaEyebrow: "Empecemos",
    ctaTitle: "Que WhatsApp conteste por ti",
    ctaSub: "Agenda un diagnóstico de 30 minutos. Revisamos qué preguntas recibes y qué puede resolver el agente.",
  },
  en: {
    meta: {
      title: "AI WhatsApp Agent for Businesses",
      description:
        "AI agents on WhatsApp that answer with your business information, book appointments, capture leads and hand off to a person when needed. Custom-built by a studio in Mexico.",
    },
    breadcrumb: { name: "WhatsApp AI agents", parent: { name: "AI automation", path: "/ai-automation" } },
    eyebrow: "AI automation · WhatsApp",
    h1: "AI WhatsApp agents for businesses",
    lead:
      "An assistant that answers on WhatsApp with your business information, books appointments, captures details and hands the conversation to a person when needed. Your customers get answers at any hour, and your team only handles what needs them.",
    primaryCta: "Book a discovery call",
    secondaryCta: "Message us on WhatsApp",
    itemsTitle: "What the agent does",
    items: [
      { title: "Answers questions", desc: "Hours, services, location, requirements: it answers with information you approve." },
      { title: "Books and quotes", desc: "Offers open slots, books appointments and puts together simple quotes." },
      { title: "Captures leads", desc: "Saves name, phone and what the customer needs to your CRM or a sheet." },
      { title: "Hands off to a person", desc: "When a question goes beyond the script, it alerts your team and passes the conversation." },
    ],
    stepsTitle: "How we build it",
    steps: [
      { title: "Knowledge base", desc: "We gather what the agent needs to know: services, prices you want to share, policies and FAQs." },
      { title: "Rules and limits", desc: "We define what it can answer, what it can't and when it hands off to a person." },
      { title: "Connection", desc: "We connect it to the official WhatsApp Business API, your calendar and your CRM." },
      { title: "Testing and tuning", desc: "We test it with real conversations before going live and tune it over the first weeks." },
    ],
    chipsTitle: "Tools",
    chips: ["WhatsApp Business API", "n8n", "OpenAI", "Claude", "Google Calendar", "Google Sheets", "CRM"],
    faqTitle: "FAQ",
    faq: [
      {
        q: "Do I need the WhatsApp Business API?",
        a: "Yes. Automating conversations requires the official WhatsApp Business API. We help you set it up.",
      },
      {
        q: "Can the agent make up answers?",
        a: "We limit it to the information you approve. If it doesn't know something, it says so and hands the conversation to a person.",
      },
      {
        q: "Can I see the conversations?",
        a: "Yes. Conversations are logged and your team can step in at any time.",
      },
      {
        q: "Does it answer in English and Spanish?",
        a: "Yes. It replies in the language the customer writes in.",
      },
      {
        q: "How much does it cost?",
        a: "It's quoted to fit what the agent needs to do and which tools it connects to. We define the scope in the discovery call.",
      },
    ],
    ctaEyebrow: "Let's start",
    ctaTitle: "Let WhatsApp answer for you",
    ctaSub: "Book a 30-minute discovery call. We review the questions you get and what the agent can handle.",
  },
};

export const AI_SOCIAL: Landing = {
  path: "/ai-automation/social-content",
  serviceType: "Social media content automation",
  es: {
    meta: {
      title: "Automatización de contenido para redes sociales con IA",
      description:
        "Un sistema que organiza tu calendario de contenido, prepara borradores con IA en el tono de tu marca y programa la publicación después de tu aprobación. Instagram, Facebook y LinkedIn.",
    },
    breadcrumb: { name: "Contenido para redes", parent: { name: "Automatización con IA", path: "/ai-automation" } },
    eyebrow: "Automatización con IA · Redes sociales",
    h1: "Automatización de contenido para redes sociales",
    lead:
      "Un sistema que organiza tu calendario, prepara borradores con IA a partir de tus temas y los deja listos para que los apruebes y se publiquen. Tú decides qué sale; el sistema hace el trabajo repetido.",
    primaryCta: "Agendar diagnóstico",
    secondaryCta: "Escribir por WhatsApp",
    itemsTitle: "Qué incluye",
    items: [
      { title: "Calendario", desc: "Temas y fechas organizados por mes, con los pilares de contenido de tu marca." },
      { title: "Borradores con IA", desc: "Textos y variantes en el tono de tu marca, a partir de tus temas y tus casos." },
      { title: "Aprobación", desc: "Nada se publica sin que lo revises. Apruebas, editas o descartas." },
      { title: "Publicación programada", desc: "Lo aprobado se programa en Instagram, Facebook y LinkedIn." },
      { title: "Reporte mensual", desc: "Qué se publicó y cómo respondió tu audiencia, en un solo resumen." },
    ],
    stepsTitle: "Cómo lo construimos",
    steps: [
      { title: "Tono y pilares", desc: "Documentamos cómo habla tu marca y de qué temas debe hablar." },
      { title: "Plantillas", desc: "Preparamos plantillas visuales con tu identidad para que cada pieza se vea consistente." },
      { title: "Flujo", desc: "Conectamos calendario, generación de borradores, aprobación y publicación." },
      { title: "Entrega", desc: "Te entregamos el sistema documentado y lo ajustamos el primer mes." },
    ],
    chipsTitle: "Herramientas",
    chips: ["n8n", "OpenAI", "Claude", "Instagram", "Facebook", "LinkedIn", "Google Sheets"],
    faqTitle: "Preguntas frecuentes",
    faq: [
      {
        q: "¿La IA publica sin que yo lo revise?",
        a: "No. Todo pasa por tu aprobación antes de programarse.",
      },
      {
        q: "¿En qué redes publica?",
        a: "Instagram, Facebook y LinkedIn. Si usas otra red, revisamos si se puede conectar.",
      },
      {
        q: "¿También hacen el diseño de las publicaciones?",
        a: "Preparamos plantillas con tu identidad visual para que el contenido se vea consistente. El diseño de piezas especiales se cotiza aparte.",
      },
      {
        q: "¿Cuánto cuesta?",
        a: "Se cotiza a medida según las redes, el volumen de publicaciones y el nivel de diseño. En el diagnóstico definimos el alcance.",
      },
    ],
    ctaEyebrow: "Empecemos",
    ctaTitle: "Publica constante sin vivir en las redes",
    ctaSub: "Agenda un diagnóstico de 30 minutos. Revisamos cómo publicas hoy y qué se puede automatizar.",
  },
  en: {
    meta: {
      title: "AI Social Media Content Automation",
      description:
        "A system that organizes your content calendar, drafts posts with AI in your brand voice and schedules them after your approval. Instagram, Facebook and LinkedIn.",
    },
    breadcrumb: { name: "Social media content", parent: { name: "AI automation", path: "/ai-automation" } },
    eyebrow: "AI automation · Social media",
    h1: "Social media content automation",
    lead:
      "A system that organizes your calendar, drafts posts with AI from your topics and gets them ready for you to approve and publish. You decide what goes out; the system does the repetitive work.",
    primaryCta: "Book a discovery call",
    secondaryCta: "Message us on WhatsApp",
    itemsTitle: "What's included",
    items: [
      { title: "Content calendar", desc: "Topics and dates organized by month around your brand's content pillars." },
      { title: "AI drafts", desc: "Copy and variations in your brand voice, built from your topics and your work." },
      { title: "Approval", desc: "Nothing goes out without your review. Approve, edit or discard." },
      { title: "Scheduled publishing", desc: "Approved posts are scheduled on Instagram, Facebook and LinkedIn." },
      { title: "Monthly report", desc: "What was published and how your audience responded, in one summary." },
    ],
    stepsTitle: "How we build it",
    steps: [
      { title: "Voice and pillars", desc: "We document how your brand talks and what it should talk about." },
      { title: "Templates", desc: "We prepare visual templates with your identity so every post looks consistent." },
      { title: "Workflow", desc: "We connect calendar, draft generation, approval and publishing." },
      { title: "Handover", desc: "You get the system documented, and we tune it during the first month." },
    ],
    chipsTitle: "Tools",
    chips: ["n8n", "OpenAI", "Claude", "Instagram", "Facebook", "LinkedIn", "Google Sheets"],
    faqTitle: "FAQ",
    faq: [
      {
        q: "Does the AI publish without my review?",
        a: "No. Everything goes through your approval before it's scheduled.",
      },
      {
        q: "Which networks does it publish to?",
        a: "Instagram, Facebook and LinkedIn. If you use another network, we check whether it can be connected.",
      },
      {
        q: "Do you design the posts too?",
        a: "We prepare templates with your visual identity so content looks consistent. Special pieces are quoted separately.",
      },
      {
        q: "How much does it cost?",
        a: "It's quoted to fit your networks, posting volume and design level. We define the scope in the discovery call.",
      },
    ],
    ctaEyebrow: "Let's start",
    ctaTitle: "Post consistently without living on social media",
    ctaSub: "Book a 30-minute discovery call. We review how you post today and what can be automated.",
  },
};

export const AI_LANDINGS = [AI_HUB, AI_CLINICS, AI_WHATSAPP, AI_SOCIAL];
