/** Content model for SEO landing pages (AI hub, AI services, service pages). */

export interface LandingItem {
  title: string;
  desc: string;
  /** Internal path without locale prefix, e.g. "/ai-automation/clinics". */
  href?: string;
}

export interface LandingCase {
  label: string;      // "Caso · Clínica dental · California, USA · 2026"
  title: string;
  context: string;
  flowTitle: string;
  flow: { title: string; desc: string }[];
  stackLabel: string;
  stack: string[];
  note?: string;
  /** Optional link to the full case page. */
  link?: { label: string; href: string };
}

export interface LandingCopy {
  meta: { title: string; description: string };
  breadcrumb: { name: string; parent?: { name: string; path: string } };
  eyebrow: string;
  h1: string;
  lead: string;
  primaryCta: string;
  secondaryCta: string;
  itemsTitle: string;
  items: LandingItem[];
  case?: LandingCase;
  /** Real projects: `slug` links to /work/[slug]; `url` links to the client's own site (no case page). */
  related?: { title: string; items: { name: string; year: string; desc: string; slug?: string; url?: string }[] };
  stepsTitle?: string;
  steps?: { title: string; desc: string }[];
  chipsTitle?: string;
  chips?: string[];
  faqTitle: string;
  faq: { q: string; a: string }[];
  ctaEyebrow: string;
  ctaTitle: string;
  ctaSub: string;
}

export interface Landing {
  /** Path without locale prefix, e.g. "/ai-automation". */
  path: string;
  serviceType: string;
  /** Set for single-language pages: only this locale is canonical (no hreflang pair). */
  only?: "es" | "en";
  es: LandingCopy;
  en: LandingCopy;
}
