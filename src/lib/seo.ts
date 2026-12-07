/**
 * Draft Studio — SEO helpers
 * Shared across all page layouts for consistent metadata generation.
 */

import type { Landing } from "@/components/landing/types";

const BASE_URL = "https://draftstudio.mx";

export const SEO = {
  baseUrl:        BASE_URL,
  siteName:       "Draft Studio",
  defaultOgImage: "/opengraph-image",
  email:          "hey@draftstudio.mx",
  telephone:      "+52 442 485 0730",
  addressCountry: "MX",
  addressRegion:  "Guanajuato",
};

/** Cal.com booking links — 30-min discovery call, per language. */
export const BOOKING_URL = {
  es: "https://cal.com/draftstudiomx/diagnostico",
  en: "https://cal.com/draftstudiomx/discovery",
} as const;

/** Official social profiles — single source for footer, contact page and JSON-LD. */
export const SOCIAL_LINKS = [
  { label: "Instagram", href: "https://www.instagram.com/draftstudiomx" },
  { label: "Facebook",  href: "https://www.facebook.com/draftstudiomx" },
  { label: "WhatsApp",  href: "https://wa.me/524424850730" },
] as const;

/** Third-party listings — not shown in the UI; used in JSON-LD sameAs and llms.txt
 *  so Google and AI assistants tie these profiles to the same entity. */
export const PROFILE_LINKS = [
  { label: "Clutch",                  href: "https://clutch.co/profile/draft-studio" },
  { label: "Google Business Profile", href: "https://share.google/bDfb9htcsuGcpCLQ8" },
] as const;

// ─── Per-page copy ───────────────────────────────────────────────────────────

type PageKey = "home" | "work" | "studio" | "services" | "contact";

interface PageCopy {
  es: { title: string; description: string };
  en: { title: string; description: string };
  path: string; // '' for home, '/work', '/studio', etc.
}

export const PAGE_META: Record<PageKey, PageCopy> = {
  home: {
    es: {
      title:       "Draft Studio · Sitios web a medida y automatización con IA en México",
      description: "Estudio digital en México. Diseñamos y desarrollamos sitios web, e-commerce y automatizaciones con IA a medida para equipos en México, USA y el mundo.",
    },
    en: {
      title:       "Draft Studio \u00b7 Custom Websites & AI Automation Studio in Mexico",
      description: "Digital studio based in Mexico. Custom websites, e-commerce and AI automation for teams in the US, Mexico and worldwide. Built to work.",
    },
    path: "",
  },
  work: {
    es: {
      title:       "Proyectos de diseño y desarrollo web",
      description: "Casos reales de Draft Studio: sitios web diseñados y desarrollados a medida, con el rendimiento medido al entregar.",
    },
    en: {
      title:       "Web Design & Development Projects",
      description: "Real projects by Draft Studio: custom-designed and developed websites, with performance measured at launch.",
    },
    path: "/work",
  },
  studio: {
    es: {
      title:       "Estudio digital de diseño web e IA en México",
      description: "Draft Studio es un estudio digital en México. Construimos sitios web, e-commerce y automatizaciones con IA medibles para clientes en todo México, USA y el mundo.",
    },
    en: {
      title:       "Web & AI Digital Studio based in Mexico",
      description: "Draft Studio is a digital studio based in Mexico. We build measurable websites, e-commerce and AI automations for clients in the US, Mexico and worldwide.",
    },
    path: "/studio",
  },
  services: {
    es: {
      title:       "Diseño web, desarrollo, SEO y automatización con IA",
      description: "Diseño web, desarrollo con Next.js, e-commerce, SEO técnico, branding y automatización con IA. Alcance claro y tiempos reales, para todo México y USA.",
    },
    en: {
      title:       "Custom Web Design, Development, SEO & AI Automation",
      description: "Web design, Next.js development, e-commerce, technical SEO, branding and AI automation. Clear scope, real timelines, US-friendly time zone.",
    },
    path: "/services",
  },
  contact: {
    es: {
      title:       "Contacto · Cotiza tu proyecto web",
      description: "Cuéntanos tu proyecto: sitio web, e-commerce o automatización con IA. Respondemos en menos de 24 horas. Atención con cita previa, en persona o por videollamada.",
    },
    en: {
      title:       "Contact · Start your web project",
      description: "Tell us about your project: website, e-commerce or AI automation. We reply within 24 hours, Central Time (same as Texas and Chicago).",
    },
    path: "/contact",
  },
};

// ─── URL helpers ─────────────────────────────────────────────────────────────

/** Returns ES and EN canonical URLs for a given page path. */
export function pageUrls(path: string) {
  const esUrl = path ? `${BASE_URL}${path}` : BASE_URL;
  const enUrl = `${BASE_URL}/en${path || ""}`;
  return { esUrl, enUrl };
}

// ─── generateMetadata helper ─────────────────────────────────────────────────

/**
 * Builds the full Next.js `Metadata` object for a static page.
 * Handles: title, description, canonical, hreflang, og:locale, og:image, twitter.
 */
export function buildPageMeta(page: PageKey, locale: string) {
  const isEn   = locale === "en";
  const meta   = PAGE_META[page];
  const copy   = isEn ? meta.en : meta.es;
  const { esUrl, enUrl } = pageUrls(meta.path);
  const canonical = isEn ? enUrl : esUrl;

  return {
    // Home title already starts with the brand: skip the "%s — Draft Studio" template.
    title:       page === "home" ? { absolute: copy.title } : copy.title,
    description: copy.description,
    alternates: {
      canonical,
      languages: {
        es:          esUrl,
        en:          enUrl,
        "x-default": esUrl,
      },
    },
    openGraph: {
      title:            copy.title,
      description:      copy.description,
      url:              canonical,
      locale:           isEn ? "en_US" : "es_MX",
      alternateLocale:  isEn ? "es_MX" : "en_US",
      images: [{
        url:    SEO.defaultOgImage,
        width:  1200,
        height: 630,
        alt:    `${copy.title} — Draft Studio`,
      }],
    },
    twitter: {
      title:       copy.title,
      description: copy.description,
      images:      [SEO.defaultOgImage],
    },
  };
}

// ─── JSON-LD builders ────────────────────────────────────────────────────────

/** Organization + LocalBusiness + WebSite — global schema. */
export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type":           ["Organization", "ProfessionalService"],
        "@id":             `${BASE_URL}/#organization`,
        name:              "Draft Studio",
        url:               BASE_URL,
        slogan:            "No es una página web. Es LA página web.",
        foundingDate:      "2023",
        founder: {
          "@type": "Person",
          name:    "Sergio Eduardo López Lázaro",
          jobTitle:"Fundador",
        },
        logo: {
          "@type": "ImageObject",
          url:     `${BASE_URL}/favicon-512x512.png`,
          width:   512,
          height:  512,
        },
        image:     `${BASE_URL}/opengraph-image`,
        email:     SEO.email,
        telephone: SEO.telephone,
        address: {
          "@type":          "PostalAddress",
          addressRegion:    SEO.addressRegion,
          addressCountry:   SEO.addressCountry,
        },
        areaServed: [
          { "@type": "Country", name: "México" },
          { "@type": "Country", name: "United States" },
          "Worldwide",
        ],
        knowsAbout: [
          "Diseño web", "Desarrollo web", "Next.js", "E-commerce",
          "SEO técnico", "Visibilidad en buscadores de IA", "Automatización con IA",
          "n8n", "Auditoría web", "Consultoría web", "Branding digital",
          "Mantenimiento web", "Nearshore web development",
        ],
        description: "Estudio digital en México. Sitios web, e-commerce y automatización con IA hechos a medida para México, USA y el mundo.",
        openingHoursSpecification: [{
          "@type":    "OpeningHoursSpecification",
          dayOfWeek:  ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          opens:      "09:00",
          closes:     "18:00",
        }],
        contactPoint: [{
          "@type":            "ContactPoint",
          contactType:        "sales",
          email:              SEO.email,
          telephone:          SEO.telephone,
          availableLanguage:  ["es", "en"],
          areaServed:         ["MX", "US"],
        }],
        sameAs: [
          ...SOCIAL_LINKS.filter((s) => s.label !== "WhatsApp").map((s) => s.href),
          ...PROFILE_LINKS.map((s) => s.href),
        ],
        priceRange: "$$",
      },
      {
        "@type":     "WebSite",
        "@id":       `${BASE_URL}/#website`,
        url:         BASE_URL,
        name:        "Draft Studio",
        description: "Precision web design & development for established brands.",
        publisher:   { "@id": `${BASE_URL}/#organization` },
        inLanguage:  ["es-MX", "en"],
      },
    ],
  };
}

/** BreadcrumbList schema — used on case study pages. */
export function breadcrumbSchema(
  locale: string,
  crumbs: { name: string; url: string }[]
) {
  return {
    "@context":        "https://schema.org",
    "@type":           "BreadcrumbList",
    inLanguage:        locale === "en" ? "en" : "es-MX",
    itemListElement:   crumbs.map((c, i) => ({
      "@type":    "ListItem",
      position:   i + 1,
      name:       c.name,
      item:       c.url,
    })),
  };
}

/** Service schema — used on the services page. */
export function serviceSchema(locale: string) {
  const isEn = locale === "en";
  const services = isEn
    ? [
        { name: "Web Design",         desc: "Pixel-perfect, brand-faithful design for the web." },
        { name: "Web Development",    desc: "Fast, accessible, scalable Next.js builds." },
        { name: "SEO",                desc: "Technical SEO and content strategy for organic growth." },
        { name: "Branding",           desc: "Visual identity systems for ambitious brands." },
        { name: "AI Automation",      desc: "Workflows and integrations powered by AI." },
        { name: "Maintenance",        desc: "Ongoing support, updates, and performance monitoring." },
        { name: "Website Audit & Consulting", desc: "Audit of existing websites: SEO, speed, UX, messaging and conversion, with a prioritized plan." },
      ]
    : [
        { name: "Diseño Web",         desc: "Diseño pixel-perfect y fiel a la marca para la web." },
        { name: "Desarrollo Web",     desc: "Sitios rápidos, accesibles y escalables con Next.js." },
        { name: "SEO",                desc: "SEO técnico y estrategia de contenido para crecimiento orgánico." },
        { name: "Branding",           desc: "Sistemas de identidad visual para marcas ambiciosas." },
        { name: "Automatización IA",  desc: "Flujos de trabajo e integraciones impulsados por IA." },
        { name: "Mantenimiento",      desc: "Soporte continuo, actualizaciones y monitoreo de rendimiento." },
        { name: "Auditoría y Consultoría Web", desc: "Auditoría de sitios existentes: SEO, velocidad, UX, mensaje y conversión, con un plan priorizado." },
      ];

  return {
    "@context":        "https://schema.org",
    "@type":           "ItemList",
    inLanguage:        isEn ? "en" : "es-MX",
    itemListElement:   services.map((s, i) => ({
      "@type":    "ListItem",
      position:   i + 1,
      item: {
        "@type":      "Service",
        name:         s.name,
        description:  s.desc,
        provider:     { "@id": `${BASE_URL}/#organization` },
        url:          isEn ? `${BASE_URL}/en/services` : `${BASE_URL}/services`,
      },
    })),
  };
}

/** Case study schema — WebPage + BreadcrumbList */
export function caseStudySchema(opts: {
  locale:       string;
  slug:         string;
  title:        string;
  description:  string;
  year:         string;
}) {
  const { locale, slug, title, description, year } = opts;
  const isEn = locale === "en";
  const base = isEn ? `${BASE_URL}/en/work/${slug}` : `${BASE_URL}/work/${slug}`;
  const workPage = isEn ? `${BASE_URL}/en/work` : `${BASE_URL}/work`;
  const homePage = isEn ? `${BASE_URL}/en` : BASE_URL;
  const homeLabel = isEn ? "Home" : "Inicio";
  const workLabel = isEn ? "Work" : "Proyectos";

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type":       "WebPage",
        "@id":         `${base}/#webpage`,
        url:           base,
        name:          `${title} — Draft Studio`,
        description,
        inLanguage:    isEn ? "en" : "es-MX",
        datePublished: `${year}-01-01`,
        publisher:     { "@id": `${BASE_URL}/#organization` },
      },
      breadcrumbSchema(locale, [
        { name: homeLabel, url: homePage },
        { name: workLabel, url: workPage },
        { name: title,     url: base },
      ]),
    ],
  };
}

// ─── Landing pages (AI hub, AI services, service pages) ─────────────────────


/** Metadata for a content-driven landing page (both languages exist). */
export function buildLandingMeta(landing: Landing, locale: string) {
  const isEn = locale === "en";
  const copy = isEn ? landing.en.meta : landing.es.meta;
  const { esUrl, enUrl } = pageUrls(landing.path);
  const canonical = isEn ? enUrl : esUrl;
  // Single-language pages declare only their own language.
  const languages = landing.only
    ? { [landing.only]: canonical }
    : { es: esUrl, en: enUrl, "x-default": esUrl };
  return {
    // Absolute: nested layouts (e.g. /services) don't pass the root title template down.
    title:       { absolute: `${copy.title} — ${SEO.siteName}` },
    description: copy.description,
    alternates: {
      canonical,
      languages,
    },
    openGraph: {
      title:           copy.title,
      description:     copy.description,
      url:             canonical,
      locale:          isEn ? "en_US" : "es_MX",
      ...(landing.only ? {} : { alternateLocale: isEn ? "es_MX" : "en_US" }),
      images: [{ url: SEO.defaultOgImage, width: 1200, height: 630, alt: `${copy.title} — Draft Studio` }],
    },
    twitter: { title: copy.title, description: copy.description, images: [SEO.defaultOgImage] },
  };
}

/** Service + BreadcrumbList + FAQPage for a landing page. */
export function landingSchema(landing: Landing, locale: string) {
  const isEn = locale === "en";
  const c = isEn ? landing.en : landing.es;
  const root = isEn ? `${BASE_URL}/en` : BASE_URL;
  const url = `${root}${landing.path}`;
  const crumbs = [
    { name: isEn ? "Home" : "Inicio", url: root },
    ...(c.breadcrumb.parent ? [{ name: c.breadcrumb.parent.name, url: `${root}${c.breadcrumb.parent.path}` }] : []),
    { name: c.breadcrumb.name, url },
  ];
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type":       "Service",
        "@id":         `${url}#service`,
        name:          c.h1,
        serviceType:   landing.serviceType,
        description:   c.meta.description,
        url,
        inLanguage:    isEn ? "en" : "es-MX",
        provider:      { "@id": `${BASE_URL}/#organization` },
        areaServed:    [{ "@type": "Country", name: "Mexico" }, { "@type": "Country", name: "United States" }],
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: crumbs.map((cr, i) => ({ "@type": "ListItem", position: i + 1, name: cr.name, item: cr.url })),
      },
      {
        "@type":    "FAQPage",
        "@id":      `${url}#faq`,
        mainEntity: c.faq.map((f) => ({
          "@type": "Question",
          name:    f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };
}
