import type { Landing } from "@/components/landing/types";

/* ─────────────────────────────────────────────────────────────────────────
   Service landing pages.
   Copy rules: "estudio" in copy, "agencia" only in meta titles. No prices.
   The audit page follows the structure of the real audit report template.
   ───────────────────────────────────────────────────────────────────────── */

const AUDIT_TOOLS = ["Google Search Console", "Google Analytics 4", "Screaming Frog", "PageSpeed Insights", "Lighthouse", "Semrush", "Google Trends"];

export const SVC_AUDIT: Landing = {
  path: "/services/website-audit",
  serviceType: "Website audit and consulting",
  es: {
    meta: {
      title: "Auditoría web y consultoría: SEO, UX y conversión",
      description:
        "Auditoría de sitios web existentes: SEO técnico, velocidad, diseño UX/UI, mensaje, conversión y SEO local. Informe con prioridades, plan de acción y llamada para explicarlo. Consultoría por sesión o mensual.",
    },
    breadcrumb: { name: "Auditoría y consultoría", parent: { name: "Servicios", path: "/services" } },
    eyebrow: "Servicios · Auditoría y consultoría web",
    h1: "Auditoría y consultoría de sitios web",
    lead:
      "Revisamos tu sitio actual a fondo (SEO, velocidad, diseño, mensaje y conversión) y te entregamos un diagnóstico con prioridades y un plan claro. Te decimos qué arreglar primero y si conviene optimizar o reconstruir, antes de que inviertas en un rediseño.",
    primaryCta: "Agendar diagnóstico",
    secondaryCta: "Escribir por WhatsApp",
    itemsTitle: "Qué revisamos",
    items: [
      { title: "SEO técnico", desc: "Indexación y rastreo, sitemap y robots, títulos, descripciones, encabezados, imágenes y errores técnicos." },
      { title: "Velocidad y rendimiento", desc: "Core Web Vitals en móvil y escritorio: qué tan rápido carga, qué tan estable se ve y qué tan rápido responde." },
      { title: "Responsive y funcionalidad", desc: "Pruebas en móvil, tablet y escritorio: menús, botones, formularios, WhatsApp, teléfono, correo y enlaces rotos." },
      { title: "Diseño UX/UI", desc: "Jerarquía visual, navegación, tipografía, imágenes y accesibilidad básica: si el diseño transmite la confianza que buscas." },
      { title: "Mensaje y contenido", desc: "Si un visitante entiende en segundos quién eres, qué haces, para quién y cuál es el siguiente paso. Inventario de cada página." },
      { title: "Conversión (CRO)", desc: "El recorrido completo, de la búsqueda al contacto: dónde se detiene la gente y qué cambiar para que escriba." },
      { title: "SEO local", desc: "Google Business Profile, Google Maps, directorios y consistencia de datos para aparecer donde te buscan." },
      { title: "Palabras clave y competencia", desc: "Qué busca tu cliente, con qué volumen e intención, y quién aparece hoy en Google en tu lugar." },
    ],
    case: {
      label: "Lo que recibes",
      title: "Un diagnóstico claro y un plan con prioridades",
      context:
        "Cada hallazgo incluye la evidencia que lo sustenta, su impacto en visibilidad o conversión, su prioridad y una recomendación concreta. Al final, una recomendación fundamentada: optimizar el sitio actual o reconstruirlo.",
      flowTitle: "Entregables",
      flow: [
        { title: "Informe de auditoría", desc: "PDF con resumen ejecutivo, calificación por área y todos los hallazgos." },
        { title: "Palabras clave e inventario", desc: "Hoja con las búsquedas que importan y el veredicto de cada página actual." },
        { title: "Arquitectura propuesta", desc: "Mapa del sitio recomendado: qué páginas deben existir y cómo se organizan." },
        { title: "Roadmap priorizado", desc: "Acciones ordenadas por impacto y esfuerzo: corto, mediano y largo plazo." },
        { title: "Llamada de presentación", desc: "Una videollamada para explicarte los hallazgos y resolver dudas." },
      ],
      stackLabel: "Herramientas",
      stack: AUDIT_TOOLS,
    },
    stepsTitle: "Cómo funciona",
    steps: [
      { title: "Accesos y medición", desc: "Revisamos tus datos de Google. Si no tienes Search Console, Analytics o Business Profile, los configuramos para empezar a medir." },
      { title: "Análisis", desc: "Rastreamos el sitio, lo probamos en dispositivos reales y analizamos búsquedas y competencia." },
      { title: "Informe y llamada", desc: "Te entregamos el informe con prioridades y lo revisamos juntos en una videollamada." },
      { title: "Siguiente paso", desc: "Implementamos las mejoras nosotros o acompañamos a tu equipo con consultoría por sesión o mensual." },
    ],
    faqTitle: "Preguntas frecuentes",
    faq: [
      {
        q: "¿Para quién es la auditoría?",
        a: "Para negocios que ya tienen sitio web pero no aparecen en Google, no reciben contactos o sienten que su sitio quedó atrás. También es el mejor primer paso antes de invertir en un rediseño.",
      },
      {
        q: "¿Me dicen si conviene rediseñar mi sitio?",
        a: "Sí. El informe cierra con una recomendación fundamentada de optimizar el sitio actual o reconstruirlo, con los criterios explícitos para que tomes la decisión con datos.",
      },
      {
        q: "¿Cuánto tarda la auditoría?",
        a: "Normalmente de 2 a 3 semanas desde que recibimos los accesos, según el tamaño del sitio y los mercados que analicemos.",
      },
      {
        q: "¿Auditan sitios en WordPress, Shopify o Wix?",
        a: "Sí, auditamos sitios en cualquier plataforma. La plataforma es uno de los criterios que consideramos al recomendar optimizar o reconstruir.",
      },
      {
        q: "¿Ustedes hacen los cambios?",
        a: "Si quieres, sí: implementamos el roadmap como un proyecto aparte. También puedes dárselo a tu equipo; el informe está escrito para que cualquiera lo pueda ejecutar.",
      },
      {
        q: "¿Cómo funciona la consultoría?",
        a: "Hay dos formas: sesiones puntuales por tema o decisión (un rediseño, elegir plataforma, SEO), o acompañamiento mensual para asesorar a tu equipo de forma continua.",
      },
      {
        q: "¿Cuánto cuesta?",
        a: "Se cotiza a medida según el tamaño del sitio, los módulos y los mercados a analizar. Después de una llamada te enviamos una propuesta con alcance, tiempos e inversión.",
      },
    ],
    ctaEyebrow: "Empecemos",
    ctaTitle: "Antes de rediseñar, conoce tu sitio",
    ctaSub: "Agenda un diagnóstico de 30 minutos. Revisamos tu sitio y te decimos qué conviene auditar primero.",
  },
  en: {
    meta: {
      title: "Website Audit & Consulting: SEO, UX and Conversion",
      description:
        "Audit for existing websites: technical SEO, speed, UX/UI design, messaging, conversion and local SEO. Prioritized report, action plan and a call to walk you through it. Consulting by session or monthly.",
    },
    breadcrumb: { name: "Audit & consulting", parent: { name: "Services", path: "/services" } },
    eyebrow: "Services · Website audit & consulting",
    h1: "Website audit and consulting",
    lead:
      "We review your current site in depth (SEO, speed, design, messaging and conversion) and hand you a prioritized diagnosis and a clear plan. We tell you what to fix first and whether to optimize or rebuild, before you spend on a redesign.",
    primaryCta: "Book a discovery call",
    secondaryCta: "Message us on WhatsApp",
    itemsTitle: "What we review",
    items: [
      { title: "Technical SEO", desc: "Indexing and crawling, sitemap and robots, titles, descriptions, headings, images and technical errors." },
      { title: "Speed & performance", desc: "Core Web Vitals on mobile and desktop: how fast it loads, how stable it looks and how quickly it responds." },
      { title: "Responsive & functionality", desc: "Tests on mobile, tablet and desktop: menus, buttons, forms, WhatsApp, phone, email and broken links." },
      { title: "UX/UI design", desc: "Visual hierarchy, navigation, typography, imagery and basic accessibility: whether the design builds the trust you need." },
      { title: "Messaging & content", desc: "Whether a visitor gets who you are, what you do, who it's for and what to do next in seconds. Inventory of every page." },
      { title: "Conversion (CRO)", desc: "The full journey from search to contact: where people drop off and what to change so they reach out." },
      { title: "Local SEO", desc: "Google Business Profile, Google Maps, directories and consistent business data to show up where people look." },
      { title: "Keywords & competitors", desc: "What your customers search for, with what volume and intent, and who shows up on Google instead of you." },
    ],
    case: {
      label: "What you get",
      title: "A clear diagnosis and a prioritized plan",
      context:
        "Every finding comes with the evidence behind it, its impact on visibility or conversion, its priority and a concrete recommendation. It closes with a reasoned recommendation: optimize the current site or rebuild it.",
      flowTitle: "Deliverables",
      flow: [
        { title: "Audit report", desc: "PDF with executive summary, score by area and every finding." },
        { title: "Keywords & inventory", desc: "Sheet with the searches that matter and a verdict for every current page." },
        { title: "Proposed architecture", desc: "Recommended sitemap: which pages should exist and how they're organized." },
        { title: "Prioritized roadmap", desc: "Actions ranked by impact and effort: short, mid and long term." },
        { title: "Walkthrough call", desc: "A video call to explain the findings and answer your questions." },
      ],
      stackLabel: "Tools",
      stack: AUDIT_TOOLS,
    },
    stepsTitle: "How it works",
    steps: [
      { title: "Access & tracking", desc: "We review your Google data. If you don't have Search Console, Analytics or Business Profile, we set them up so you start measuring." },
      { title: "Analysis", desc: "We crawl the site, test it on real devices and analyze searches and competitors." },
      { title: "Report & call", desc: "You get the prioritized report and we walk through it together on a video call." },
      { title: "Next step", desc: "We implement the improvements, or support your team with consulting by session or monthly." },
    ],
    faqTitle: "FAQ",
    faq: [
      {
        q: "Who is the audit for?",
        a: "Businesses that already have a website but don't show up on Google, don't get inquiries, or feel their site has fallen behind. It's also the best first step before investing in a redesign.",
      },
      {
        q: "Will you tell me whether to redesign my site?",
        a: "Yes. The report closes with a reasoned recommendation to optimize the current site or rebuild it, with explicit criteria so you can decide with data.",
      },
      {
        q: "How long does the audit take?",
        a: "Usually 2 to 3 weeks from the moment we get access, depending on the size of the site and the markets we analyze.",
      },
      {
        q: "Do you audit WordPress, Shopify or Wix sites?",
        a: "Yes, we audit sites on any platform. The platform is one of the criteria we weigh when recommending to optimize or rebuild.",
      },
      {
        q: "Do you make the changes?",
        a: "If you want, yes: we implement the roadmap as a separate project. You can also hand it to your team; the report is written so anyone can act on it.",
      },
      {
        q: "How does consulting work?",
        a: "Two ways: one-off sessions on a specific topic or decision (a redesign, choosing a platform, SEO), or a monthly engagement to advise your team on an ongoing basis.",
      },
      {
        q: "How much does it cost?",
        a: "It's quoted to fit the size of the site, the modules and the markets to analyze. After a call we send a proposal with scope, timeline and investment.",
      },
    ],
    ctaEyebrow: "Let's start",
    ctaTitle: "Before you redesign, know your site",
    ctaSub: "Book a 30-minute discovery call. We look at your site and tell you what's worth auditing first.",
  },
};
