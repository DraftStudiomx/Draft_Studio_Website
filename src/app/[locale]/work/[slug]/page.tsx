import { notFound } from "next/navigation";
import { client } from "@/sanity/lib/client";
import { projectBySlugQuery, projectSlugsQuery } from "@/sanity/lib/queries";
import { routing } from "@/i18n/routing";
import CaseStudyClient from "@/app/work/[slug]/CaseStudyClient";

type Locale = "es" | "en";
type LocaleString = { es?: string; en?: string } | string | null | undefined;
type LocaleArray  = { es?: string[]; en?: string[] } | string[] | null | undefined;

interface SanityProject {
  slug: string;
  title: string;
  tags: string;
  year: string;
  liveUrl?: string;
  liveName?: string;
  heroTag?: LocaleString;
  description?: LocaleString;
  challenge?: LocaleString;
  approach?: LocaleArray;
  solutionCaption?: LocaleString;
  solutionText?: LocaleString;
  deliverables?: LocaleArray;
  order?: number;
  heroImage?: { asset: { _ref: string } };
  solutionImage?: { asset: { _ref: string } };
  nextProject?: { title: string; slug: string };
}

// Known case slugs, used only if Sanity is unreachable at build time
const KNOWN_SLUGS = ["estudios-nacionales", "cl4n", "contavlic"];

function t(field: LocaleString, locale: Locale): string {
  if (!field) return "";
  if (typeof field === "string") return field;
  return field[locale] ?? field["es"] ?? field["en"] ?? "";
}

function tArr(field: LocaleArray, locale: Locale): string[] {
  if (!field) return [];
  if (Array.isArray(field)) return field as string[];
  return field[locale] ?? field["es"] ?? field["en"] ?? [];
}

export async function generateStaticParams() {
  const locales = routing.locales;
  let slugs: { slug: string }[] = [];

  try {
    const fetched = await client.fetch<{ slug: string }[]>(projectSlugsQuery);
    if (fetched?.length) slugs = fetched;
  } catch {
    slugs = KNOWN_SLUGS.map((s) => ({ slug: s }));
  }

  return locales.flatMap((locale) =>
    slugs.map((s) => ({ locale, slug: s.slug }))
  );
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: rawLocale, slug } = await params;
  const locale: Locale = rawLocale === "en" ? "en" : "es";

  let data: SanityProject | null = null;
  try {
    data = await client.fetch<SanityProject>(projectBySlugQuery, { slug });
  } catch {
    data = null;
  }

  if (!data) notFound();

  const cs = {
    slug: data.slug,
    idx: `Ø${data.order ?? 1}`,
    client: data.title,
    category: data.tags ?? "",
    year: data.year ?? "",
    liveUrl: data.liveUrl ?? "#",
    liveName: data.liveName ?? `${slug} →`,
    heroTag: t(data.heroTag, locale),
    challenge: t(data.challenge, locale),
    approach: tArr(data.approach, locale),
    solutionCaption: t(data.solutionCaption, locale),
    solutionText: t(data.solutionText, locale),
    deliverables: tArr(data.deliverables, locale),
    heroImage: data.heroImage,
    solutionImage: data.solutionImage,
    nextSlug: data.nextProject?.slug ?? "",
    nextName: data.nextProject?.title ?? "",
  };

  return <CaseStudyClient cs={cs} />;
}
