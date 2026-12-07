import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/layout/Footer";
import JsonLd from "@/components/seo/JsonLd";
import Reveal from "@/components/landing/Reveal";
import { SEO, pageUrls } from "@/lib/seo";
import { client } from "@/sanity/lib/client";
import { postsQuery } from "@/sanity/lib/queries";
import { BLOG_COPY, categoryLabel, formatDate, pick, readingMinutes, type Loc, type PostListItem } from "@/components/blog/blog";
import { BLOG_CSS } from "@/components/blog/styles";

type Props = { params: Promise<{ locale: string }> };

export const revalidate = 3600;

const PATH = "/blog";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const isEn = locale === "en";
  const c = BLOG_COPY[isEn ? "en" : "es"];
  const { esUrl, enUrl } = pageUrls(PATH);
  const canonical = isEn ? enUrl : esUrl;
  return {
    title: { absolute: `${c.title} — ${SEO.siteName}` },
    description: c.description,
    alternates: { canonical, languages: { es: esUrl, en: enUrl, "x-default": esUrl } },
    openGraph: {
      title: c.title,
      description: c.description,
      url: canonical,
      locale: isEn ? "en_US" : "es_MX",
      alternateLocale: isEn ? "es_MX" : "en_US",
      images: [{ url: SEO.defaultOgImage, width: 1200, height: 630, alt: `${c.title} — Draft Studio` }],
    },
    twitter: { title: c.title, description: c.description, images: [SEO.defaultOgImage] },
  };
}

export default async function BlogPage({ params }: Props) {
  const { locale } = await params;
  const loc: Loc = locale === "en" ? "en" : "es";
  const c = BLOG_COPY[loc];
  const prefix = loc === "en" ? "/en" : "";
  const root = `${SEO.baseUrl}${prefix}`;
  const url = `${root}${PATH}`;

  let posts: PostListItem[] = [];
  try {
    posts = (await client.fetch<PostListItem[]>(postsQuery)) ?? [];
  } catch {
    posts = [];
  }

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Blog",
        "@id": `${url}#blog`,
        url,
        name: c.title,
        description: c.description,
        inLanguage: loc === "en" ? "en" : "es-MX",
        publisher: { "@id": `${SEO.baseUrl}/#organization` },
        blogPost: posts.map((p) => ({
          "@type": "BlogPosting",
          headline: pick(p.title, loc),
          url: `${url}/${p.slug}`,
          datePublished: p.publishedAt,
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: c.home, item: root },
          { "@type": "ListItem", position: 2, name: c.h1, item: url },
        ],
      },
    ],
  };

  return (
    <>
      <JsonLd data={schema} />
      <Reveal />
      <main>
        <header className="bl-header">
          <nav aria-label="Breadcrumb" className="bl-mono bl-crumbs">
            <Link href={prefix || "/"} className="bl-crumb">{c.home}</Link>
            <span aria-hidden="true"> / </span>
            <span style={{ color: "var(--ds-ink)" }}>{c.h1}</span>
          </nav>
          <h1 className="bl-h1">{c.h1}</h1>
          <p className="bl-lead">{c.lead}</p>
        </header>

        <section aria-label={c.h1} className="bl-list">
          {posts.length === 0 && <p className="bl-empty">{c.empty}</p>}
          {posts.map((p, i) => (
            <Link key={p.slug} href={`${prefix}${PATH}/${p.slug}`} className="bl-row" data-reveal>
              <span className="bl-mono bl-idx">{String(posts.length - i).padStart(2, "0")}</span>
              <div>
                <div className="bl-mono bl-meta">
                  <span style={{ color: "var(--ds-cobalto)" }}>{categoryLabel(p.category, loc)}</span>
                  <span aria-hidden="true">·</span>
                  <time dateTime={p.publishedAt}>{formatDate(p.publishedAt, loc)}</time>
                  <span aria-hidden="true">·</span>
                  <span>{readingMinutes(loc === "en" ? p.charsEn : p.charsEs)} {c.read}</span>
                </div>
                <h2 className="bl-row-title">{pick(p.title, loc)}</h2>
                <p className="bl-row-excerpt">{pick(p.excerpt, loc)}</p>
              </div>
              <span className="bl-arrow" aria-hidden="true">→</span>
            </Link>
          ))}
        </section>
      </main>
      <Footer />
      <style>{BLOG_CSS}</style>
    </>
  );
}
