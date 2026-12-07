import type { Landing } from "@/components/landing/types";

/* ─────────────────────────────────────────────────────────────────────────
   Core service pages: web design, web development, e-commerce, SEO.
   Copy rules: "estudio" in copy, "agencia" only in meta titles. No prices.
   E-commerce has no case yet (no store project to show).
   ───────────────────────────────────────────────────────────────────────── */

/* Real projects, reused across service pages */
export const WORK = {
  estudios: {
    es: { name: "Estudios Nacionales", year: "2025", slug: "estudios-nacionales", desc: "Primer sitio web de un estudio de fotografía de moda en México." },
    en: { name: "Estudios Nacionales", year: "2025", slug: "estudios-nacionales", desc: "First website for a fashion photography studio in Mexico." },
  },
  cl4n: {
    es: { name: "CL4N", year: "2026", slug: "cl4n", desc: "Sitio web con CMS para una casa productora audiovisual." },
    en: { name: "CL4N", year: "2026", slug: "cl4n", desc: "Website with CMS for a film and photo production house." },
  },
  gueytours: {
    es: { name: "Guey Tours", year: "2026", url: "https://www.gueytours.com", desc: "SEO técnico, contenido, migración de hosting y visibilidad en IA para una operadora de tours en San Miguel de Allende." },
    en: { name: "Guey Tours", year: "2026", url: "https://www.gueytours.com", desc: "Technical SEO, content, hosting migration and AI visibility for a tour operator in San Miguel de Allende." },
  },
  contavlic: {
    es: { name: "Contavlic", year: "2025", slug: "contavlic", desc: "Primer sitio web de un despacho jurídico y contable." },
    en: { name: "Contavlic", year: "2025", slug: "contavlic", desc: "First website for a legal and accounting firm." },
  },
};

export const SVC_DESIGN: Landing = {
  path: "/services/web-design",
  serviceType: "Web design",
  es: {
    meta: {
      title: "Agencia de diseño web a medida en México",
      description:
        "Diseño web a medida, sin plantillas: dirección de diseño, interfaz, responsive y sistema de diseño para que tu sitio se vea como tu marca y lleve a tus clientes al contacto. México y USA.",
    },
    breadcrumb: { name: "Diseño web", parent: { name: "Servicios", path: "/services" } },
    eyebrow: "Servicios · Diseño web",
    h1: "Diseño web a medida",
    lead:
      "Diseñamos cada sitio desde cero, a partir de tu marca y de lo que tus clientes necesitan encontrar. Sin plantillas: un diseño que se ve como tú, se lee fácil en cualquier pantalla y lleva al visitante al siguiente paso.",
    primaryCta: "Agendar diagnóstico",
    secondaryCta: "Escribir por WhatsApp",
    itemsTitle: "Qué incluye",
    items: [
      { title: "Dirección de diseño", desc: "Definimos el tono visual del sitio a partir de tu marca: tipografía, color, imagen y ritmo." },
      { title: "Estructura y contenido", desc: "Ordenamos qué va en cada página y en qué orden, para que el mensaje se entienda en segundos." },
      { title: "Diseño de interfaz", desc: "Cada pantalla diseñada a detalle: jerarquía, espacios, botones y estados." },
      { title: "Responsive", desc: "Pensado para móvil, tablet y escritorio desde el inicio, no adaptado al final." },
      { title: "Sistema de diseño", desc: "Componentes y reglas reutilizables para que el sitio crezca sin perder consistencia." },
      { title: "Desarrollo incluido", desc: "Lo que diseñamos lo construimos nosotros mismos, con el mismo cuidado.", href: "/services/web-development" },
    ],
    related: { title: "Proyectos", items: [WORK.estudios.es, WORK.cl4n.es, WORK.contavlic.es] },
    stepsTitle: "Cómo trabajamos",
    steps: [
      { title: "Diagnóstico", desc: "Conocemos tu negocio, tus clientes y lo que el sitio tiene que lograr." },
      { title: "Estructura", desc: "Definimos páginas, contenido y recorrido antes de diseñar." },
      { title: "Diseño", desc: "Diseñamos las pantallas y las revisamos contigo hasta aprobarlas." },
      { title: "Desarrollo y lanzamiento", desc: "Construimos el sitio, lo probamos en dispositivos reales y lo publicamos." },
    ],
    chipsTitle: "Entregables",
    chips: ["Dirección de diseño", "Diseño UI", "Responsive", "Sistema de diseño", "Accesibilidad", "Bilingüe ES/EN"],
    faqTitle: "Preguntas frecuentes",
    faq: [
      { q: "¿Usan plantillas?", a: "No. Cada sitio se diseña desde cero a partir de tu marca y tus clientes. Por eso no hay dos sitios nuestros iguales." },
      { q: "¿Veo el diseño antes de que lo programen?", a: "Sí. Revisamos el diseño contigo y lo apruebas antes de pasar a desarrollo." },
      { q: "¿Necesito tener los textos y las fotos?", a: "Te ayudamos a estructurar el contenido y a definir qué fotos necesitas. Recomendamos fotos reales de tu negocio en lugar de imágenes de stock." },
      { q: "¿También diseñan la marca?", a: "Sí. Si tu marca todavía no tiene identidad visual, podemos diseñarla antes del sitio." },
      { q: "¿Cuánto cuesta un diseño web?", a: "Cada proyecto se cotiza a medida según el número de páginas, funciones y contenido. Después de una llamada te enviamos una propuesta con alcance, tiempos e inversión." },
    ],
    ctaEyebrow: "Empecemos",
    ctaTitle: "Un sitio que se vea como tu marca",
    ctaSub: "Agenda un diagnóstico de 30 minutos. Platicamos de tu negocio y de lo que tu sitio tiene que lograr.",
  },
  en: {
    meta: {
      title: "Custom Web Design Studio in Mexico",
      description:
        "Custom web design, no templates: design direction, UI, responsive and design system so your site looks like your brand and moves visitors to contact you. Working with US and Mexico clients.",
    },
    breadcrumb: { name: "Web design", parent: { name: "Services", path: "/services" } },
    eyebrow: "Services · Web design",
    h1: "Custom web design",
    lead:
      "We design every site from scratch, starting from your brand and what your customers need to find. No templates: a design that looks like you, reads easily on any screen and moves visitors to the next step.",
    primaryCta: "Book a discovery call",
    secondaryCta: "Message us on WhatsApp",
    itemsTitle: "What's included",
    items: [
      { title: "Design direction", desc: "We set the visual tone of the site from your brand: typography, color, imagery and rhythm." },
      { title: "Structure & content", desc: "We decide what goes on each page and in what order, so the message lands in seconds." },
      { title: "Interface design", desc: "Every screen designed in detail: hierarchy, spacing, buttons and states." },
      { title: "Responsive", desc: "Designed for mobile, tablet and desktop from the start, not adapted at the end." },
      { title: "Design system", desc: "Reusable components and rules so the site can grow without losing consistency." },
      { title: "Development included", desc: "What we design, we build ourselves, with the same care.", href: "/services/web-development" },
    ],
    related: { title: "Work", items: [WORK.estudios.en, WORK.cl4n.en, WORK.contavlic.en] },
    stepsTitle: "How we work",
    steps: [
      { title: "Discovery", desc: "We learn about your business, your customers and what the site needs to achieve." },
      { title: "Structure", desc: "We define pages, content and user journey before designing." },
      { title: "Design", desc: "We design the screens and review them with you until they're approved." },
      { title: "Build & launch", desc: "We build the site, test it on real devices and publish it." },
    ],
    chipsTitle: "Deliverables",
    chips: ["Design direction", "UI design", "Responsive", "Design system", "Accessibility", "Bilingual ES/EN"],
    faqTitle: "FAQ",
    faq: [
      { q: "Do you use templates?", a: "No. Every site is designed from scratch around your brand and your customers. That's why no two of our sites look alike." },
      { q: "Do I see the design before it's built?", a: "Yes. We review the design with you and you approve it before development starts." },
      { q: "Do I need to have the copy and photos ready?", a: "We help you structure the content and define which photos you need. We recommend real photos of your business over stock images." },
      { q: "Do you also design brand identities?", a: "Yes. If your brand doesn't have a visual identity yet, we can design it before the site." },
      { q: "How much does custom web design cost?", a: "Every project is quoted to fit the number of pages, features and content. After a call we send a proposal with scope, timeline and investment." },
    ],
    ctaEyebrow: "Let's start",
    ctaTitle: "A site that looks like your brand",
    ctaSub: "Book a 30-minute discovery call. We talk about your business and what your site needs to achieve.",
  },
};

export const SVC_DEVELOPMENT: Landing = {
  path: "/services/web-development",
  serviceType: "Web development",
  es: {
    meta: {
      title: "Desarrollo web a medida con Next.js en México",
      description:
        "Desarrollo web a medida con Next.js: sitios rápidos, seguros y fáciles de editar con CMS, con SEO técnico desde el código e integraciones con tus herramientas. Estudio en México para México y USA.",
    },
    breadcrumb: { name: "Desarrollo web", parent: { name: "Servicios", path: "/services" } },
    eyebrow: "Servicios · Desarrollo web",
    h1: "Desarrollo web a medida",
    lead:
      "Construimos sitios con Next.js: rápidos, seguros y fáciles de editar desde un CMS, sin depender de plugins. Código limpio que funciona hoy y sigue funcionando cuando tu negocio crezca.",
    primaryCta: "Agendar diagnóstico",
    secondaryCta: "Escribir por WhatsApp",
    itemsTitle: "Qué construimos",
    items: [
      { title: "Sitios con Next.js", desc: "La misma tecnología que usan las plataformas más rápidas de la web, aplicada a tu sitio." },
      { title: "CMS para editar sin código", desc: "Tú o tu equipo cambian textos, imágenes y proyectos desde un panel, sin tocar código." },
      { title: "Velocidad real", desc: "Imágenes optimizadas y Core Web Vitals cuidados desde el primer día, en móvil y escritorio." },
      { title: "SEO técnico desde el código", desc: "Títulos, datos estructurados, sitemap e idiomas bien configurados para Google." },
      { title: "Integraciones", desc: "Formularios, CRM, pagos, agendas y APIs conectados al sitio." },
      { title: "Bilingüe ES/EN", desc: "Sitios en español e inglés con URLs propias para cada idioma." },
      { title: "Tiendas en línea", desc: "E-commerce a medida o sobre Shopify, con cobros en pesos y en dólares.", href: "/services/ecommerce" },
    ],
    related: { title: "Proyectos", items: [WORK.estudios.es, WORK.cl4n.es, WORK.contavlic.es] },
    stepsTitle: "Cómo trabajamos",
    steps: [
      { title: "Alcance técnico", desc: "Definimos páginas, funciones, integraciones y quién va a editar el contenido." },
      { title: "Desarrollo", desc: "Construimos sobre el diseño aprobado y te compartimos avances en un enlace de prueba." },
      { title: "Pruebas", desc: "Revisamos velocidad, formularios, idiomas y dispositivos antes de publicar." },
      { title: "Lanzamiento y entrega", desc: "Publicamos, configuramos Search Console y te enseñamos a usar el CMS." },
    ],
    chipsTitle: "Stack",
    chips: ["Next.js", "React", "TypeScript", "Sanity CMS", "Vercel", "Stripe", "APIs a medida"],
    faqTitle: "Preguntas frecuentes",
    faq: [
      { q: "¿Por qué Next.js y no WordPress?", a: "Un sitio en Next.js carga más rápido, tiene menos puntos vulnerables y no depende de plugins que hay que actualizar. Con un CMS conectado, editarlo es igual de sencillo." },
      { q: "¿Podré editar el contenido yo mismo?", a: "Sí. Conectamos el sitio a un CMS (normalmente Sanity) para que cambies textos, imágenes y proyectos desde un panel." },
      { q: "¿Dónde se aloja el sitio?", a: "Normalmente en Vercel, una plataforma pensada para Next.js. Podemos administrarlo nosotros o dejarlo en una cuenta a tu nombre." },
      { q: "¿Pueden migrar mi sitio actual?", a: "Sí. Migramos el contenido y configuramos redirecciones para no perder las posiciones que ya tienes en Google." },
      { q: "¿Cuánto cuesta un desarrollo web a medida?", a: "Se cotiza según el alcance: páginas, funciones e integraciones. Después de una llamada te enviamos una propuesta con alcance, tiempos e inversión." },
    ],
    ctaEyebrow: "Empecemos",
    ctaTitle: "Construido para funcionar",
    ctaSub: "Agenda un diagnóstico de 30 minutos. Revisamos qué necesita tu sitio y cómo construirlo.",
  },
  en: {
    meta: {
      title: "Next.js Development Studio for Custom Websites",
      description:
        "Custom Next.js development: fast, secure websites that are easy to edit with a CMS, technical SEO built into the code and integrations with your tools. Studio based in Mexico, working on Central Time.",
    },
    breadcrumb: { name: "Web development", parent: { name: "Services", path: "/services" } },
    eyebrow: "Services · Web development",
    h1: "Custom web development with Next.js",
    lead:
      "We build websites with Next.js: fast, secure and easy to edit from a CMS, with no plugin dependency. Clean code that works today and keeps working as your business grows.",
    primaryCta: "Book a discovery call",
    secondaryCta: "Message us on WhatsApp",
    itemsTitle: "What we build",
    items: [
      { title: "Next.js websites", desc: "The same technology behind the fastest platforms on the web, applied to your site." },
      { title: "CMS editing, no code", desc: "You or your team update copy, images and projects from a dashboard, without touching code." },
      { title: "Real speed", desc: "Optimized images and Core Web Vitals handled from day one, on mobile and desktop." },
      { title: "Technical SEO in the code", desc: "Titles, structured data, sitemap and languages set up properly for Google." },
      { title: "Integrations", desc: "Forms, CRM, payments, scheduling and APIs connected to the site." },
      { title: "Bilingual ES/EN", desc: "Sites in English and Spanish with their own URLs for each language." },
      { title: "Online stores", desc: "Custom e-commerce or Shopify, with payments in dollars and pesos.", href: "/services/ecommerce" },
    ],
    related: { title: "Work", items: [WORK.estudios.en, WORK.cl4n.en, WORK.contavlic.en] },
    stepsTitle: "How we work",
    steps: [
      { title: "Technical scope", desc: "We define pages, features, integrations and who will edit the content." },
      { title: "Development", desc: "We build on the approved design and share progress on a preview link." },
      { title: "Testing", desc: "We check speed, forms, languages and devices before publishing." },
      { title: "Launch & handover", desc: "We publish, set up Search Console and show you how to use the CMS." },
    ],
    chipsTitle: "Stack",
    chips: ["Next.js", "React", "TypeScript", "Sanity CMS", "Vercel", "Stripe", "Custom APIs"],
    faqTitle: "FAQ",
    faq: [
      { q: "Why Next.js instead of WordPress?", a: "A Next.js site loads faster, has fewer weak points and doesn't depend on plugins that need constant updates. With a CMS connected, editing it is just as easy." },
      { q: "Will I be able to edit the content myself?", a: "Yes. We connect the site to a CMS (usually Sanity) so you can update copy, images and projects from a dashboard." },
      { q: "Where is the site hosted?", a: "Usually on Vercel, a platform built for Next.js. We can manage it for you or set it up under your own account." },
      { q: "Can you migrate my current site?", a: "Yes. We migrate the content and set up redirects so you keep the Google rankings you already have." },
      { q: "How much does custom web development cost?", a: "It's quoted to fit the scope: pages, features and integrations. After a call we send a proposal with scope, timeline and investment." },
    ],
    ctaEyebrow: "Let's start",
    ctaTitle: "Built to work",
    ctaSub: "Book a 30-minute discovery call. We review what your site needs and how to build it.",
  },
};

export const SVC_ECOMMERCE: Landing = {
  path: "/services/ecommerce",
  serviceType: "E-commerce development",
  es: {
    meta: {
      title: "Tiendas en línea a medida: Shopify, Stripe y Mercado Pago",
      description:
        "Diseñamos y desarrollamos tiendas en línea a medida o sobre Shopify, con cobros en pesos con Mercado Pago y en dólares con Stripe. Catálogo fácil de administrar. Estudio en México.",
    },
    breadcrumb: { name: "Tiendas en línea", parent: { name: "Servicios", path: "/services" } },
    eyebrow: "Servicios · E-commerce",
    h1: "Tiendas en línea a medida",
    lead:
      "Diseñamos y construimos tu tienda en la plataforma que le conviene a tu negocio: a medida con Next.js y Stripe, o sobre Shopify. Cobros en pesos con Mercado Pago o en dólares con Stripe, y un catálogo que administras tú.",
    primaryCta: "Agendar diagnóstico",
    secondaryCta: "Escribir por WhatsApp",
    itemsTitle: "Cómo la construimos",
    items: [
      { title: "Tienda a medida", desc: "Next.js con pagos en Stripe y catálogo en un CMS: control total del diseño y la velocidad." },
      { title: "Shopify", desc: "Tienda sobre Shopify con diseño a medida, para operar con sus herramientas de inventario y pedidos." },
      { title: "Cobros en México", desc: "Mercado Pago para cobrar en pesos con los métodos de pago que usan tus clientes en México." },
      { title: "Cobros internacionales", desc: "Stripe para tarjetas internacionales y pagos en dólares." },
      { title: "Catálogo que administras tú", desc: "Productos, precios, fotos y existencias editables sin tocar código." },
      { title: "Experiencia de compra", desc: "Fichas de producto, carrito y pago diseñados para que comprar sea claro en móvil." },
    ],
    stepsTitle: "Cómo trabajamos",
    steps: [
      { title: "Elegir plataforma", desc: "Según tu catálogo, tus pagos y tu operación, te recomendamos a medida o Shopify." },
      { title: "Diseño", desc: "Diseñamos la tienda completa: inicio, categorías, producto, carrito y pago." },
      { title: "Desarrollo y pagos", desc: "Construimos la tienda y conectamos los pagos, correos y notificaciones de pedido." },
      { title: "Lanzamiento", desc: "Probamos compras reales, cargamos el catálogo y te enseñamos a administrarla." },
    ],
    chipsTitle: "Plataformas",
    chips: ["Next.js", "Shopify", "Stripe", "Mercado Pago", "Sanity CMS", "Vercel"],
    faqTitle: "Preguntas frecuentes",
    faq: [
      { q: "¿Me conviene Shopify o una tienda a medida?", a: "Shopify conviene si quieres sus herramientas de inventario, pedidos y apps listas. Una tienda a medida conviene si necesitas un diseño o una experiencia que Shopify no permite, o un catálogo con reglas propias. Te lo recomendamos en el diagnóstico." },
      { q: "¿Puedo cobrar en pesos y en dólares?", a: "Sí. Mercado Pago para cobrar en pesos a clientes en México y Stripe para tarjetas internacionales y pagos en dólares." },
      { q: "¿Puedo administrar los productos yo mismo?", a: "Sí. Desde Shopify o desde el CMS cambias productos, precios, fotos y existencias sin tocar código." },
      { q: "¿Las comisiones de pago están incluidas?", a: "No. Cada plataforma de pago cobra su propia comisión por venta directamente a tu cuenta." },
      { q: "¿Cuánto cuesta una tienda en línea?", a: "Se cotiza según la plataforma, el tamaño del catálogo y las integraciones. Después de una llamada te enviamos una propuesta con alcance, tiempos e inversión." },
    ],
    ctaEyebrow: "Empecemos",
    ctaTitle: "Vende en línea con una tienda propia",
    ctaSub: "Agenda un diagnóstico de 30 minutos. Revisamos tu catálogo y te recomendamos la plataforma.",
  },
  en: {
    meta: {
      title: "Custom E-commerce Development: Shopify & Stripe",
      description:
        "We design and build custom online stores with Next.js and Stripe, or on Shopify, with payments in USD and MXN and a catalog you manage yourself. Studio based in Mexico, working with US brands.",
    },
    breadcrumb: { name: "E-commerce", parent: { name: "Services", path: "/services" } },
    eyebrow: "Services · E-commerce",
    h1: "Custom e-commerce development",
    lead:
      "We design and build your store on the platform that fits your business: custom with Next.js and Stripe, or on Shopify. Payments in dollars with Stripe or in pesos with Mercado Pago, and a catalog you manage yourself.",
    primaryCta: "Book a discovery call",
    secondaryCta: "Message us on WhatsApp",
    itemsTitle: "How we build it",
    items: [
      { title: "Custom store", desc: "Next.js with Stripe payments and a CMS catalog: full control over design and speed." },
      { title: "Shopify", desc: "A Shopify store with custom design, so you run it with Shopify's inventory and order tools." },
      { title: "International payments", desc: "Stripe for cards worldwide and payments in US dollars." },
      { title: "Payments in Mexico", desc: "Mercado Pago to charge in pesos with the payment methods customers in Mexico use." },
      { title: "A catalog you manage", desc: "Products, prices, photos and stock editable without touching code." },
      { title: "Shopping experience", desc: "Product pages, cart and checkout designed so buying is clear on mobile." },
    ],
    stepsTitle: "How we work",
    steps: [
      { title: "Choose the platform", desc: "Based on your catalog, payments and operations, we recommend custom or Shopify." },
      { title: "Design", desc: "We design the whole store: home, categories, product, cart and checkout." },
      { title: "Build & payments", desc: "We build the store and connect payments, emails and order notifications." },
      { title: "Launch", desc: "We test real purchases, load the catalog and show you how to manage it." },
    ],
    chipsTitle: "Platforms",
    chips: ["Next.js", "Shopify", "Stripe", "Mercado Pago", "Sanity CMS", "Vercel"],
    faqTitle: "FAQ",
    faq: [
      { q: "Should I go with Shopify or a custom store?", a: "Shopify makes sense if you want its ready-made inventory, order and app tools. A custom store makes sense if you need a design or experience Shopify doesn't allow, or a catalog with its own rules. We recommend one in the discovery call." },
      { q: "Can I charge in dollars and pesos?", a: "Yes. Stripe for international cards and US dollars, and Mercado Pago to charge customers in Mexico in pesos." },
      { q: "Can I manage products myself?", a: "Yes. From Shopify or the CMS you update products, prices, photos and stock without touching code." },
      { q: "Are payment fees included?", a: "No. Each payment platform charges its own per-sale fee directly to your account." },
      { q: "How much does an online store cost?", a: "It's quoted to fit the platform, catalog size and integrations. After a call we send a proposal with scope, timeline and investment." },
    ],
    ctaEyebrow: "Let's start",
    ctaTitle: "Sell online with a store of your own",
    ctaSub: "Book a 30-minute discovery call. We review your catalog and recommend the right platform.",
  },
};

export const SVC_SEO: Landing = {
  path: "/services/seo",
  serviceType: "Search engine optimization",
  es: {
    meta: {
      title: "Posicionamiento web y SEO técnico en México",
      description:
        "Posicionamiento web (SEO) para que te encuentren en Google y en las respuestas de IA: SEO técnico, velocidad, contenido, SEO local, visibilidad en ChatGPT y Google IA, y medición. Trabajo que se puede medir.",
    },
    breadcrumb: { name: "SEO", parent: { name: "Servicios", path: "/services" } },
    eyebrow: "Servicios · Posicionamiento web",
    h1: "Posicionamiento web (SEO)",
    lead:
      "Hacemos que Google y las herramientas de IA entiendan tu sitio y lo muestren a quien busca lo que ofreces: base técnica sólida, contenido pensado para búsquedas reales, SEO local y medición clara. Sin promesas de primer lugar; con trabajo que se puede medir.",
    primaryCta: "Agendar diagnóstico",
    secondaryCta: "Escribir por WhatsApp",
    itemsTitle: "Qué hacemos",
    items: [
      { title: "SEO técnico", desc: "Indexación, sitemap, títulos, encabezados, idiomas y errores: la base para que Google lea bien tu sitio." },
      { title: "Velocidad", desc: "Core Web Vitals en verde en móvil y escritorio, porque también cuentan para posicionar." },
      { title: "Palabras clave y contenido", desc: "Qué busca tu cliente y qué páginas necesitas para responderle." },
      { title: "SEO local", desc: "Google Business Profile, Google Maps y directorios para aparecer en tu zona." },
      { title: "Datos estructurados", desc: "Información que Google usa para mostrar tu negocio, servicios y preguntas en los resultados." },
      { title: "Visibilidad en IA", desc: "Que tu negocio aparezca cuando alguien pregunta en ChatGPT, Perplexity o los resúmenes con IA de Google: respuestas claras, datos consistentes y presencia en las fuentes que consulta la IA." },
      { title: "Auditoría SEO", desc: "Si ya tienes sitio, empezamos con una auditoría completa y un plan priorizado.", href: "/services/website-audit" },
    ],
    related: { title: "Proyectos de SEO", items: [WORK.gueytours.es, WORK.estudios.es, WORK.contavlic.es] },
    stepsTitle: "Cómo trabajamos",
    steps: [
      { title: "Diagnóstico", desc: "Revisamos tu sitio, tus búsquedas actuales en Search Console y a tu competencia." },
      { title: "Base técnica", desc: "Corregimos lo que impide que Google lea y muestre bien tu sitio." },
      { title: "Contenido", desc: "Creamos o mejoramos las páginas que responden a las búsquedas de tus clientes." },
      { title: "Medición", desc: "Seguimos clics, posiciones y contactos en Search Console y Analytics, y ajustamos." },
    ],
    chipsTitle: "Herramientas",
    chips: ["Google Search Console", "Google Analytics 4", "Google Business Profile", "Screaming Frog", "PageSpeed Insights", "Semrush"],
    faqTitle: "Preguntas frecuentes",
    faq: [
      { q: "¿En cuánto tiempo veo resultados?", a: "Las correcciones técnicas se reflejan en semanas; el crecimiento en búsquedas suele tomar meses y depende de tu competencia. Por eso medimos desde el primer día." },
      { q: "¿Garantizan el primer lugar en Google?", a: "No. Nadie controla los resultados de Google, y quien lo garantiza no está siendo honesto. Lo que sí hacemos es trabajo técnico y de contenido que se puede medir." },
      { q: "¿Pueden hacer que mi negocio aparezca en ChatGPT o en las respuestas de IA de Google?", a: "Trabajamos lo que hace que una IA entienda y cite tu negocio: respuestas directas en tu sitio, datos estructurados, información consistente en directorios y perfiles, y un archivo llms.txt. Nadie controla lo que responde una IA, pero sí se puede hacer que tu negocio sea fácil de encontrar y de citar." },
      { q: "¿Hacen SEO para Estados Unidos en inglés?", a: "Sí. Trabajamos sitios bilingües con páginas propias para cada idioma y cada mercado." },
      { q: "¿Incluye SEO local?", a: "Sí. Configuramos y optimizamos Google Business Profile y la presencia en Google Maps y directorios." },
      { q: "¿Cuánto cuesta el SEO?", a: "Se cotiza según el tamaño del sitio, los mercados y si es un proyecto puntual o un acompañamiento mensual. Después de una llamada te enviamos una propuesta." },
    ],
    ctaEyebrow: "Empecemos",
    ctaTitle: "Que te encuentren los que te buscan",
    ctaSub: "Agenda un diagnóstico de 30 minutos. Revisamos cómo apareces hoy en Google y qué se puede mejorar.",
  },
  en: {
    meta: {
      title: "Technical SEO Services for Websites",
      description:
        "Technical SEO so Google and AI search find and show your business: indexing, speed, content, local SEO, visibility in ChatGPT and Google AI Overviews, and tracking. Measurable work.",
    },
    breadcrumb: { name: "SEO", parent: { name: "Services", path: "/services" } },
    eyebrow: "Services · SEO",
    h1: "Technical SEO",
    lead:
      "We make sure Google and AI tools understand your site and show it to people searching for what you offer: a solid technical foundation, content built around real searches, local SEO and clear tracking. No first-place promises; measurable work.",
    primaryCta: "Book a discovery call",
    secondaryCta: "Message us on WhatsApp",
    itemsTitle: "What we do",
    items: [
      { title: "Technical SEO", desc: "Indexing, sitemap, titles, headings, languages and errors: the foundation for Google to read your site." },
      { title: "Speed", desc: "Green Core Web Vitals on mobile and desktop, because they count for rankings too." },
      { title: "Keywords & content", desc: "What your customers search for and which pages you need to answer them." },
      { title: "Local SEO", desc: "Google Business Profile, Google Maps and directories to show up in your area." },
      { title: "Structured data", desc: "Information Google uses to show your business, services and FAQs in search results." },
      { title: "AI visibility", desc: "Show up when people ask ChatGPT, Perplexity or Google's AI Overviews: clear answers, consistent business data and presence in the sources AI tools rely on." },
      { title: "SEO audit", desc: "If you already have a site, we start with a full audit and a prioritized plan.", href: "/services/website-audit" },
    ],
    related: { title: "SEO work", items: [WORK.gueytours.en, WORK.estudios.en, WORK.contavlic.en] },
    stepsTitle: "How we work",
    steps: [
      { title: "Discovery", desc: "We review your site, your current searches in Search Console and your competitors." },
      { title: "Technical foundation", desc: "We fix what keeps Google from reading and showing your site properly." },
      { title: "Content", desc: "We create or improve the pages that answer your customers' searches." },
      { title: "Tracking", desc: "We follow clicks, rankings and leads in Search Console and Analytics, and adjust." },
    ],
    chipsTitle: "Tools",
    chips: ["Google Search Console", "Google Analytics 4", "Google Business Profile", "Screaming Frog", "PageSpeed Insights", "Semrush"],
    faqTitle: "FAQ",
    faq: [
      { q: "How soon will I see results?", a: "Technical fixes show up within weeks; search growth usually takes months and depends on your competition. That's why we track from day one." },
      { q: "Do you guarantee first place on Google?", a: "No. Nobody controls Google's results, and anyone who guarantees it isn't being honest. What we do is technical and content work you can measure." },
      { q: "Can you get my business to show up in ChatGPT or Google's AI answers?", a: "We work on what helps AI tools understand and cite your business: direct answers on your site, structured data, consistent information across directories and profiles, and an llms.txt file. Nobody controls what an AI answers, but you can make your business easy to find and to cite." },
      { q: "Do you do SEO for the US market in English?", a: "Yes. We build bilingual sites with their own pages for each language and market." },
      { q: "Is local SEO included?", a: "Yes. We set up and optimize Google Business Profile and your presence on Google Maps and directories." },
      { q: "How much does SEO cost?", a: "It's quoted to fit the size of the site, the markets and whether it's a one-off project or a monthly engagement. After a call we send a proposal." },
    ],
    ctaEyebrow: "Let's start",
    ctaTitle: "Get found by the people looking for you",
    ctaSub: "Book a 30-minute discovery call. We review how you show up on Google today and what can improve.",
  },
};
