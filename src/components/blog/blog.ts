import { CATEGORIES } from "@/sanity/schemas/categories";

export type Loc = "es" | "en";
export type Bi<T = string> = { es?: T; en?: T };

export type PostListItem = {
  slug: string;
  title: Bi;
  excerpt: Bi;
  category: string;
  publishedAt: string;
  charsEs?: number;
  charsEn?: number;
};

export const BLOG_COPY = {
  es: {
    title: "Blog de diseño web, SEO e IA",
    description:
      "Notas prácticas de Draft Studio sobre diseño y desarrollo web, SEO y automatización con IA para negocios en México y Estados Unidos.",
    eyebrow: "Blog",
    h1: "Blog",
    lead: "Lo que aprendemos haciendo sitios, SEO y automatizaciones. Escrito para quien decide, no para quien programa.",
    read: "min de lectura",
    back: "Todos los artículos",
    related: "Sigue leyendo",
    by: "Por Draft Studio",
    updated: "Actualizado",
    empty: "Pronto publicaremos el primer artículo.",
    ctaTitle: "¿Lo quieres aplicar en tu sitio?",
    ctaSub: "Agenda una llamada de 30 minutos. Revisamos tu caso y te decimos qué haríamos primero.",
    ctaBtn: "Agendar llamada",
    home: "Inicio",
  },
  en: {
    title: "Web Design, SEO & AI Blog",
    description:
      "Practical notes from Draft Studio on web design and development, SEO and AI automation for businesses in the US and Mexico.",
    eyebrow: "Blog",
    h1: "Blog",
    lead: "What we learn building websites, SEO and automations. Written for the people who decide, not the people who code.",
    read: "min read",
    back: "All articles",
    related: "Keep reading",
    by: "By Draft Studio",
    updated: "Updated",
    empty: "The first article is on its way.",
    ctaTitle: "Want to apply this to your site?",
    ctaSub: "Book a 30-minute call. We look at your case and tell you what we would do first.",
    ctaBtn: "Book a call",
    home: "Home",
  },
} as const;

export function pick<T>(v: Bi<T> | undefined, loc: Loc): T | undefined {
  if (!v) return undefined;
  return v[loc] ?? v.es ?? v.en;
}

export function categoryLabel(value: string, loc: Loc): string {
  const c = CATEGORIES.find((x) => x.value === value);
  return c ? c[loc] : value;
}

/** ~5.5 chars per word incl. spaces, 220 wpm */
export function readingMinutes(chars: number | undefined): number {
  if (!chars) return 1;
  return Math.max(1, Math.round(chars / 5.5 / 220));
}

export function formatDate(iso: string, loc: Loc): string {
  return new Date(iso).toLocaleDateString(loc === "en" ? "en-US" : "es-MX", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}
