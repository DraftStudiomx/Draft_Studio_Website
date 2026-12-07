import type { FaqEntry } from "@/components/landing/FaqList";

/* ─────────────────────────────────────────────────────────────────────────
   General FAQ page (/faq). Answers match what the service pages already say,
   so the whole site tells the same story. No prices. Never name the city.
   Links are paths without locale prefix; the page adds it.
   ───────────────────────────────────────────────────────────────────────── */

export interface FaqGroup {
  title: string;
  link?: { label: string; href: string };
  items: FaqEntry[];
}

export interface FaqPageCopy {
  meta: { title: string; description: string };
  eyebrow: string;
  h1: string;
  lead: string;
  groups: FaqGroup[];
  ctaTitle: string;
  ctaSub: string;
  ctaBtn: string;
}

export const FAQ_PAGE: Record<"es" | "en", FaqPageCopy> = {
  es: {
    meta: {
      title: "Preguntas frecuentes sobre diseño web, SEO e IA",
      description:
        "Respuestas sobre cómo trabajamos: precios a medida, tiempos, factura, contratos, diseño, desarrollo con Next.js, SEO, visibilidad en IA y automatización. Draft Studio, estudio digital en México.",
    },
    eyebrow: "Draft Studio · Preguntas frecuentes",
    h1: "Preguntas frecuentes",
    lead:
      "Lo que nos preguntan antes de empezar un proyecto: cómo cotizamos, cuánto tarda, cómo cobramos y qué pasa después del lanzamiento. Si tu pregunta no está aquí, escríbenos.",
    groups: [
      {
        title: "Sobre Draft Studio",
        items: [
          {
            q: "¿Qué hace Draft Studio?",
            a: "Somos un estudio digital en México. Diseñamos y desarrollamos sitios web a medida y e-commerce, hacemos SEO, automatizamos procesos con IA y auditamos sitios existentes, para negocios en México, USA y otros países.",
          },
          {
            q: "¿Dónde están y cómo trabajan?",
            a: "Somos un estudio en México y trabajamos con clientes de todo el país y del extranjero. Todo el proceso puede hacerse por videollamada; si lo prefieres, nos reunimos en persona con cita previa.",
          },
          {
            q: "¿Trabajan con clientes fuera de México?",
            a: "Sí. Trabajamos con clientes en México, Estados Unidos y otros países, en español o inglés, en horario del centro (el mismo de Texas y Chicago).",
          },
        ],
      },
      {
        title: "Proceso y tiempos",
        items: [
          {
            q: "¿Cómo empieza un proyecto?",
            a: "Con un diagnóstico de 30 minutos por videollamada. Después te enviamos una propuesta por escrito con alcance, tiempos e inversión, y arrancamos con un contrato firmado.",
          },
          {
            q: "¿Cuánto tarda un proyecto?",
            a: "Depende del alcance. En la propuesta definimos un calendario con fechas de entrega por etapa, y te mantenemos al tanto del avance en cada una.",
          },
          {
            q: "¿Veo el diseño antes de que lo programen?",
            a: "Sí. Revisamos el diseño contigo y lo apruebas antes de pasar a desarrollo. Durante el desarrollo te compartimos avances en un enlace de prueba.",
          },
          {
            q: "¿Firman contrato y acuerdo de confidencialidad?",
            a: "Sí. Cada proyecto arranca con un contrato que define alcance, tiempos y pagos. Si lo necesitas, también firmamos un acuerdo de confidencialidad (NDA).",
          },
        ],
      },
      {
        title: "Precios y pagos",
        items: [
          {
            q: "¿Cuánto cuesta un sitio web?",
            a: "Cada proyecto se cotiza a medida, porque depende del alcance: páginas, funciones, contenido e integraciones. Después de una llamada de diagnóstico te enviamos una propuesta con alcance, tiempos e inversión, sin sorpresas.",
          },
          {
            q: "¿Emiten factura?",
            a: "Sí. Entregamos factura electrónica (CFDI) por cada pago.",
          },
          {
            q: "¿Cobran en dólares?",
            a: "Para clientes fuera de México cotizamos y facturamos en dólares (USD), con pago con tarjeta mediante Stripe o por transferencia internacional.",
          },
        ],
      },
      {
        title: "Diseño y desarrollo",
        link: { label: "Diseño web", href: "/services/web-design" },
        items: [
          {
            q: "¿Usan plantillas?",
            a: "No. Cada sitio se diseña desde cero a partir de tu marca y tus clientes. Por eso no hay dos sitios nuestros iguales.",
          },
          {
            q: "¿Por qué Next.js y no WordPress?",
            a: "Un sitio en Next.js carga más rápido, tiene menos puntos vulnerables y no depende de plugins que hay que actualizar. Con un CMS conectado, editarlo es igual de sencillo.",
            link: { label: "Desarrollo web", href: "/services/web-development" },
          },
          {
            q: "¿Podré editar mi sitio yo mismo?",
            a: "Sí. Conectamos tu sitio a un CMS para que tú o tu equipo cambien textos, imágenes y proyectos sin tocar código.",
          },
          {
            q: "¿Pueden migrar mi sitio actual?",
            a: "Sí. Migramos el contenido y configuramos redirecciones para no perder las posiciones que ya tienes en Google.",
          },
          {
            q: "¿Hacen tiendas en línea?",
            a: "Sí, a medida con Next.js y Stripe o sobre Shopify, con cobros en pesos con Mercado Pago y en dólares con Stripe.",
            link: { label: "Tiendas en línea", href: "/services/ecommerce" },
          },
        ],
      },
      {
        title: "SEO y visibilidad en IA",
        link: { label: "Posicionamiento web (SEO)", href: "/services/seo" },
        items: [
          {
            q: "¿Garantizan el primer lugar en Google?",
            a: "No. Nadie controla los resultados de Google, y quien lo garantiza no está siendo honesto. Lo que sí hacemos es trabajo técnico y de contenido que se puede medir.",
          },
          {
            q: "¿En cuánto tiempo veo resultados de SEO?",
            a: "Las correcciones técnicas se reflejan en semanas; el crecimiento en búsquedas suele tomar meses y depende de tu competencia. Por eso medimos desde el primer día.",
          },
          {
            q: "¿Pueden hacer que mi negocio aparezca en ChatGPT o en las respuestas de IA de Google?",
            a: "Trabajamos lo que hace que una IA entienda y cite tu negocio: respuestas directas en tu sitio, datos estructurados, información consistente en directorios y perfiles, y un archivo llms.txt. Nadie controla lo que responde una IA, pero sí se puede hacer que tu negocio sea fácil de encontrar y de citar.",
          },
          {
            q: "Ya tengo sitio web. ¿Pueden mejorarlo?",
            a: "Sí. Empezamos con una auditoría de SEO, velocidad, diseño, mensaje y conversión, y te decimos qué arreglar primero y si conviene optimizar o reconstruir.",
            link: { label: "Auditoría y consultoría", href: "/services/website-audit" },
          },
        ],
      },
      {
        title: "Automatización con IA",
        link: { label: "Automatización con IA", href: "/ai-automation" },
        items: [
          {
            q: "¿Qué pueden automatizar con IA?",
            a: "Tareas que se repiten todos los días: reservas y confirmaciones de citas, respuestas en WhatsApp, contenido para redes y procesos internos, conectados a las herramientas que ya usas.",
          },
          {
            q: "¿Tengo que cambiar las herramientas que ya uso?",
            a: "Normalmente no. Trabajamos sobre lo que ya usas siempre que tenga una forma de conectarse (API o integración). Si algo no se puede conectar, te lo decimos en el diagnóstico.",
          },
          {
            q: "¿Quién mantiene la automatización después de la entrega?",
            a: "Te la entregamos documentada para que tu equipo entienda cómo funciona. Si lo prefieres, nosotros la mantenemos y la ajustamos cada mes.",
          },
        ],
      },
      {
        title: "Después del lanzamiento",
        items: [
          {
            q: "¿Qué pasa después del lanzamiento?",
            a: "Te entregamos el sitio funcionando y te enseñamos a usarlo. Si lo prefieres, nos quedamos con el mantenimiento: hosting, actualizaciones, monitoreo y mejoras continuas.",
          },
          {
            q: "¿Dónde se aloja el sitio?",
            a: "Normalmente en Vercel, una plataforma pensada para Next.js. Podemos administrarlo nosotros o dejarlo en una cuenta a tu nombre.",
          },
        ],
      },
    ],
    ctaTitle: "¿No encontraste tu pregunta?",
    ctaSub: "Agenda un diagnóstico de 30 minutos o escríbenos por WhatsApp. Respondemos en menos de 24 horas.",
    ctaBtn: "Agendar diagnóstico",
  },
  en: {
    meta: {
      title: "FAQ: Web Design, SEO & AI Automation",
      description:
        "Answers about how we work: custom quotes, timelines, USD billing, contracts, design, Next.js development, SEO, AI visibility and automation. Draft Studio, a digital studio based in Mexico.",
    },
    eyebrow: "Draft Studio · FAQ",
    h1: "Frequently asked questions",
    lead:
      "What clients ask before starting a project: how we quote, how long it takes, how billing works and what happens after launch. If your question isn't here, message us.",
    groups: [
      {
        title: "About Draft Studio",
        items: [
          {
            q: "What does Draft Studio do?",
            a: "We're a digital studio based in Mexico. We design and build custom websites and e-commerce, do SEO, automate workflows with AI and audit existing sites, for businesses in the US, Mexico and beyond.",
          },
          {
            q: "Where are you based and how do you work?",
            a: "We're a studio based in Mexico working with clients across the US, Mexico and other countries. The whole process runs over video calls, on Central Time.",
          },
          {
            q: "Do you work with US clients?",
            a: "Yes. We work with clients in the US, Mexico and other countries, in English or Spanish, on Central Time (same as Texas and Chicago).",
            link: { label: "Nearshore web development", href: "/nearshore" },
          },
        ],
      },
      {
        title: "Process & timelines",
        items: [
          {
            q: "How does a project start?",
            a: "With a 30-minute discovery call. Then we send a written proposal with scope, timeline and investment, and we start under a signed contract.",
          },
          {
            q: "How long does a project take?",
            a: "It depends on the scope. The proposal includes a schedule with delivery dates for each stage, and we keep you posted on progress along the way.",
          },
          {
            q: "Do I see the design before it's built?",
            a: "Yes. We review the design with you and you approve it before development starts. During development we share progress on a preview link.",
          },
          {
            q: "Do you sign contracts and NDAs?",
            a: "Yes. Every project runs under a contract that defines scope, timeline and payments, and we sign an NDA if you need one.",
          },
        ],
      },
      {
        title: "Pricing & payments",
        items: [
          {
            q: "How much does a website cost?",
            a: "Every project is quoted to fit its scope: pages, features, content and integrations. After a discovery call we send a proposal with scope, timeline and investment. No surprises.",
          },
          {
            q: "Do you bill in US dollars?",
            a: "Yes. For clients outside Mexico we quote and invoice in USD. You can pay by card through Stripe or by international bank transfer.",
          },
        ],
      },
      {
        title: "Design & development",
        link: { label: "Web design", href: "/services/web-design" },
        items: [
          {
            q: "Do you use templates?",
            a: "No. Every site is designed from scratch around your brand and your customers. That's why no two of our sites look alike.",
          },
          {
            q: "Why Next.js instead of WordPress?",
            a: "A Next.js site loads faster, has fewer weak points and doesn't depend on plugins that need constant updates. With a CMS connected, editing it is just as easy.",
            link: { label: "Web development", href: "/services/web-development" },
          },
          {
            q: "Will I be able to edit my site myself?",
            a: "Yes. We connect your site to a CMS so you or your team can update copy, images and projects without touching code.",
          },
          {
            q: "Can you migrate my current site?",
            a: "Yes. We migrate the content and set up redirects so you keep the Google rankings you already have.",
          },
          {
            q: "Do you build online stores?",
            a: "Yes, custom with Next.js and Stripe or on Shopify, with payments in US dollars through Stripe and in pesos through Mercado Pago.",
            link: { label: "E-commerce", href: "/services/ecommerce" },
          },
        ],
      },
      {
        title: "SEO & AI visibility",
        link: { label: "Technical SEO", href: "/services/seo" },
        items: [
          {
            q: "Do you guarantee first place on Google?",
            a: "No. Nobody controls Google's results, and anyone who guarantees it isn't being honest. What we do is technical and content work you can measure.",
          },
          {
            q: "How soon will I see SEO results?",
            a: "Technical fixes show up within weeks; search growth usually takes months and depends on your competition. That's why we track from day one.",
          },
          {
            q: "Can you get my business to show up in ChatGPT or Google's AI answers?",
            a: "We work on what helps AI tools understand and cite your business: direct answers on your site, structured data, consistent information across directories and profiles, and an llms.txt file. Nobody controls what an AI answers, but you can make your business easy to find and to cite.",
          },
          {
            q: "I already have a website. Can you improve it?",
            a: "Yes. We start with an audit of SEO, speed, design, messaging and conversion, and tell you what to fix first and whether to optimize or rebuild.",
            link: { label: "Website audit & consulting", href: "/services/website-audit" },
          },
        ],
      },
      {
        title: "AI automation",
        link: { label: "AI automation", href: "/ai-automation" },
        items: [
          {
            q: "What can you automate with AI?",
            a: "Tasks your team repeats every day: appointment bookings and confirmations, WhatsApp replies, social media content and internal workflows, connected to the tools you already use.",
          },
          {
            q: "Do I need to replace the tools I already use?",
            a: "Usually not. We build on top of what you use as long as it can be connected (API or integration). If something can't be connected, we tell you during discovery.",
          },
          {
            q: "Who maintains the automation after handover?",
            a: "We hand it over documented so your team understands how it works. If you prefer, we maintain and adjust it every month.",
          },
        ],
      },
      {
        title: "After launch",
        items: [
          {
            q: "What happens after launch?",
            a: "You get the site working and we show you how to use it. If you prefer, we stay on for maintenance: hosting, updates, monitoring and ongoing improvements.",
          },
          {
            q: "Where is the site hosted?",
            a: "Usually on Vercel, a platform built for Next.js. We can manage it for you or set it up under your own account.",
          },
        ],
      },
    ],
    ctaTitle: "Didn't find your question?",
    ctaSub: "Book a 30-minute discovery call or message us on WhatsApp. We reply within 24 hours.",
    ctaBtn: "Book a discovery call",
  },
};
