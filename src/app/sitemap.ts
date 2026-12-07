import type { MetadataRoute } from "next";
import { client } from "@/sanity/lib/client";
import { postSlugsQuery, projectSlugsQuery } from "@/sanity/lib/queries";

const BASE = "https://draftstudio.mx";

// Case studies that are served from hardcoded data until they move to Sanity.
const HARDCODED_CASE_SLUGS = ["estudios-nacionales", "cl4n", "contavlic"];

type Freq = NonNullable<MetadataRoute.Sitemap[number]["changeFrequency"]>;

/** One entry per language, each declaring both alternates (es / en / x-default). */
function localized(path: string, changeFrequency: Freq, priority: number, lastModified: Date) {
  const es = path ? `${BASE}${path}` : BASE;
  const en = `${BASE}/en${path}`;
  const languages = { es, en, "x-default": es };
  return [
    { url: es, lastModified, changeFrequency, priority,                 alternates: { languages } },
    { url: en, lastModified, changeFrequency, priority: priority * 0.9, alternates: { languages } },
  ];
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  let sanitySlugs: string[] = [];
  try {
    const fetched = await client.fetch<{ slug: string }[]>(projectSlugsQuery);
    sanitySlugs = (fetched ?? []).map((r) => r.slug).filter(Boolean);
  } catch {
    /* Sanity unavailable: hardcoded cases still listed */
  }
  const slugs = Array.from(new Set([...sanitySlugs, ...HARDCODED_CASE_SLUGS]));

  let posts: { slug: string; publishedAt: string; updatedAt?: string }[] = [];
  try {
    posts = (await client.fetch<typeof posts>(postSlugsQuery)) ?? [];
  } catch {
    /* Sanity unavailable: blog index still listed */
  }

  const now = new Date();

  return [
    ...localized("",          "monthly", 1.0,  now),
    ...localized("/services", "monthly", 0.9,  now),
    ...localized("/services/web-design", "monthly", 0.8, now),
    ...localized("/services/web-development", "monthly", 0.8, now),
    ...localized("/services/ecommerce", "monthly", 0.8, now),
    ...localized("/services/seo", "monthly", 0.8, now),
    ...localized("/services/website-audit", "monthly", 0.8, now),
    ...localized("/ai-automation", "monthly", 0.9, now),
    ...localized("/ai-automation/clinics", "monthly", 0.8, now),
    ...localized("/ai-automation/whatsapp", "monthly", 0.8, now),
    ...localized("/ai-automation/social-content", "monthly", 0.8, now),
    // Single-language market pages (no hreflang pair).
    { url: `${BASE}/diseno-web-mexico`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/en/nearshore`,      lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    ...localized("/work",     "weekly",  0.9,  now),
    ...localized("/studio",   "monthly", 0.8,  now),
    ...localized("/contact",  "yearly",  0.7,  now),
    ...localized("/faq",      "monthly", 0.7,  now),
    ...localized("/blog",     "weekly",  0.8,  now),
    ...posts.map((p) => localized(`/blog/${p.slug}`, "monthly", 0.7, new Date(p.updatedAt ?? p.publishedAt))).flat(),
    ...slugs.flatMap((slug) => localized(`/work/${slug}`, "monthly", 0.8, now)),
  ];
}
