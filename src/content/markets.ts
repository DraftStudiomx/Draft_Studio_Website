import type { Landing, LandingCopy } from "@/components/landing/types";
import { WORK } from "@/content/service-pages";
import { AI_HUB } from "@/content/ai";

/* ─────────────────────────────────────────────────────────────────────────
   Market pages, one language each:
   - /diseno-web-mexico  → ES only, national scope ("diseño web México").
   - /en/nearshore       → EN only, US buyers ("nearshore web development Mexico").
   Never name the city: always "México". No prices.
   ───────────────────────────────────────────────────────────────────────── */

const MEXICO: LandingCopy = {
  meta: {
    title: "Agencia de diseño web en México · Sitios a medida",
    description:
      "Estudio de diseño y desarrollo web en México. Sitios a medida, tiendas en línea, SEO y automatización con IA para negocios de todo el país. Con factura, en persona con cita o por videollamada.",
  },
  breadcrumb: { name: "Diseño web en México" },
  eyebrow: "Estudio digital · Todo México",
  h1: "Diseño web en México",
  lead:
    "Somos un estudio de diseño y desarrollo web en México. Diseñamos y construimos sitios a medida, tiendas en línea y automatizaciones con IA para negocios de todo el país, en persona con cita o por videollamada.",
  primaryCta: "Agendar diagnóstico",
  secondaryCta: "Escribir por WhatsApp",
  itemsTitle: "Qué hacemos",
  items: [
    { title: "Diseño web a medida", desc: "Sitios diseñados desde cero a partir de tu marca, sin plantillas.", href: "/services/web-design" },
    { title: "Desarrollo web", desc: "Sitios rápidos con Next.js y un CMS para que edites sin tocar código.", href: "/services/web-development" },
    { title: "Tiendas en línea", desc: "E-commerce a medida o sobre Shopify, con cobros en pesos con Mercado Pago.", href: "/services/ecommerce" },
    { title: "Posicionamiento web (SEO)", desc: "Que te encuentren en Google y en las respuestas de IA.", href: "/services/seo" },
    { title: "Automatización con IA", desc: "Reservas, WhatsApp, contenido y procesos que se hacen solos.", href: "/ai-automation" },
    { title: "Auditoría y consultoría", desc: "Si ya tienes sitio, te decimos qué arreglar primero y si conviene rediseñar.", href: "/services/website-audit" },
  ],
  related: { title: "Proyectos en México", items: [WORK.estudios.es, WORK.cl4n.es, WORK.contavlic.es] },
  stepsTitle: "Cómo trabajamos con negocios en todo México",
  steps: [
    { title: "Diagnóstico", desc: "Una videollamada de 30 minutos para entender tu negocio y lo que necesitas." },
    { title: "Propuesta", desc: "Alcance, tiempos e inversión por escrito, con contrato y factura." },
    { title: "Diseño y desarrollo", desc: "Te compartimos avances en un enlace de prueba para que revises en cualquier momento." },
    { title: "Lanzamiento", desc: "Publicamos, te enseñamos a usar tu sitio y nos quedamos si necesitas mantenimiento." },
  ],
  chipsTitle: "Atendemos",
  chips: ["Ciudad de México", "Guadalajara", "Monterrey", "Querétaro", "Puebla", "Bajío", "Todo México"],
  faqTitle: "Preguntas frecuentes",
  faq: [
    {
      q: "¿Trabajan con negocios de cualquier estado?",
      a: "Sí. Trabajamos con negocios de todo México. Todo el proceso puede hacerse por videollamada, y si lo prefieres, nos reunimos en persona con cita previa.",
    },
    {
      q: "¿Emiten factura?",
      a: "Sí. Entregamos factura electrónica (CFDI) por cada pago.",
    },
    {
      q: "¿Firman contrato?",
      a: "Sí. Cada proyecto arranca con una propuesta y un contrato que definen alcance, tiempos y pagos. Si lo necesitas, también firmamos un acuerdo de confidencialidad.",
    },
    {
      q: "¿Cuánto cuesta una página web en México?",
      a: "Cada proyecto se cotiza a medida según el alcance: páginas, funciones, contenido e integraciones. Después de una llamada te enviamos una propuesta con alcance, tiempos e inversión.",
    },
    {
      q: "¿Puedo editar mi sitio después?",
      a: "Sí. Conectamos el sitio a un CMS para que tú o tu equipo cambien textos, imágenes y proyectos sin tocar código.",
    },
  ],
  ctaEyebrow: "Empecemos",
  ctaTitle: "Tu sitio, hecho en México y a tu medida",
  ctaSub: "Agenda un diagnóstico de 30 minutos. Platicamos de tu negocio y te decimos cómo lo resolveríamos.",
};

const NEARSHORE: LandingCopy = {
  meta: {
    title: "Nearshore Web Development Agency in Mexico",
    description:
      "Nearshore web design and development studio in Mexico for US businesses. Central Time, English communication, custom Next.js websites, e-commerce and AI automation. Billed in USD, under contract.",
  },
  breadcrumb: { name: "Nearshore web development" },
  eyebrow: "Nearshore studio · Mexico → USA",
  h1: "Nearshore web development from Mexico",
  lead:
    "A web design and development studio in Mexico working with US businesses on Central Time, the same hours as Texas and Chicago. Custom websites, e-commerce and AI automation, with clear communication in English, contracts and billing in USD.",
  primaryCta: "Book a discovery call",
  secondaryCta: "Message us on WhatsApp",
  itemsTitle: "Why work with a nearshore studio",
  items: [
    { title: "Same time zone", desc: "We work on Central Time, so calls and feedback happen during your workday, not overnight." },
    { title: "English communication", desc: "Calls, proposals, updates and documentation in English." },
    { title: "Custom builds", desc: "Every site is designed from scratch and built with Next.js. No templates.", href: "/services/web-development" },
    { title: "AI automation", desc: "Bookings, WhatsApp, content and internal workflows that run on their own.", href: "/ai-automation" },
    { title: "Contracts & NDAs", desc: "Every project runs under a contract; we sign NDAs when you need them." },
    { title: "USD billing", desc: "Quotes and invoices in US dollars, paid by card through Stripe or by international transfer." },
  ],
  case: AI_HUB.en.case,
  related: { title: "Work", items: [WORK.estudios.en, WORK.cl4n.en, WORK.contavlic.en] },
  stepsTitle: "How we work with US clients",
  steps: [
    { title: "Discovery call", desc: "A 30-minute video call to understand your business and what you need." },
    { title: "Proposal", desc: "Scope, timeline and investment in writing, in USD, under contract." },
    { title: "Design & build", desc: "Progress shared on a preview link, with calls during your business hours." },
    { title: "Launch & support", desc: "We publish, hand it over documented and stay on for maintenance if you need it." },
  ],
  chipsTitle: "Services",
  chips: ["Web design", "Next.js development", "E-commerce", "Technical SEO", "AI automation", "Website audits"],
  faqTitle: "FAQ",
  faq: [
    {
      q: "What does nearshore mean?",
      a: "Working with a team in a nearby country that shares your time zone. For US businesses, Mexico means real-time collaboration during your workday, unlike offshore teams several hours ahead or behind.",
    },
    {
      q: "What time zone do you work in?",
      a: "Central Time, the same as Texas and Chicago. That's one hour behind the East Coast and two ahead of the West Coast, so there's full overlap with your business hours.",
    },
    {
      q: "Do you work in English?",
      a: "Yes. Calls, proposals, updates and documentation are in English. We also build bilingual English/Spanish sites.",
    },
    {
      q: "How do payments work?",
      a: "We quote and invoice in US dollars. You can pay by card through Stripe or by international bank transfer.",
    },
    {
      q: "Do you sign contracts and NDAs?",
      a: "Yes. Every project runs under a contract that defines scope, timeline and payments, and we sign an NDA if you need one.",
    },
    {
      q: "How much does a project cost?",
      a: "Every project is quoted to fit its scope. After a discovery call we send a proposal with scope, timeline and investment in USD.",
    },
  ],
  ctaEyebrow: "Let's start",
  ctaTitle: "Your nearshore web team, on your hours",
  ctaSub: "Book a 30-minute discovery call. We review your project and tell you how we'd approach it.",
};

/* `only` makes each page canonical in its own language; the other locale redirects. */
export const MARKET_MEXICO: Landing = {
  path: "/diseno-web-mexico",
  serviceType: "Web design and development",
  only: "es",
  es: MEXICO,
  en: MEXICO,
};

export const MARKET_NEARSHORE: Landing = {
  path: "/nearshore",
  serviceType: "Nearshore web development",
  only: "en",
  es: NEARSHORE,
  en: NEARSHORE,
};
