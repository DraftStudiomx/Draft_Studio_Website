import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { PortableText, type PortableTextComponents } from "next-sanity";
import Footer from "@/components/layout/Footer";
import JsonLd from "@/components/seo/JsonLd";
import { BOOKING_URL, SEO, pageUrls } from "@/lib/seo";
import { client } from "@/sanity/lib/client";
import { urlFor } from "@/sanity/lib/image";
import { postBySlugQuery, postSlugsQuery } from "@/sanity/lib/queries";
import { routing } from "@/i18n/routing";
import { BLOG_COPY, categoryLabel, formatDate, pick, readingMinutes, type Bi, type Loc } from "@/components/blog/blog";
import { BLOG_CSS } from "@/components/blog/styles";

type Props = { params: Promise<{ locale: string; slug: string }> };

export const revalidate = 3600;

/* eslint-disable @typescript-eslint/no-explicit-any */
type Post = {
  slug: string;
  title: Bi;
  excerpt: Bi;
  seoTitle?: Bi;
  category: string;
  publishedAt: string;
  updatedAt?: string;
  coverImage?: { asset: { _ref: string }; alt?: Bi };
  body?: Bi<any[]>;
  related?: { slug: string; title: Bi; category: string; publishedAt: string }[];
};

async function getPost(slug: string): Promise<Post | null> {
  try {
    return await client.fetch<Post | null>(postBySlugQuery, { slug });
  } catch {
    return null;
  }
}

export async function generateStaticParams() {
  try {
    const slugs = await client.fetch<{ slug: string }[]>(postSlugsQuery);
    return routing.locales.flatMap((locale) => (slugs ?? []).map((s) => ({ locale, slug: s.slug })));
  } catch {
    return [];
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const loc: Loc = locale === "en" ? "en" : "es";
  const post = await getPost(slug);
  if (!post) return {};
  const title = pick(post.seoTitle, loc) || pick(post.title, loc) || "";
  const description = pick(post.excerpt, loc) || "";
  const { esUrl, enUrl } = pageUrls(`/blog/${slug}`);
  const canonical = loc === "en" ? enUrl : esUrl;
  const image = post.coverImage ? urlFor(post.coverImage).width(1200).height(630).fit("crop").url() : SEO.defaultOgImage;
  return {
    title: { absolute: `${title} — ${SEO.siteName}` },
    description,
    alternates: { canonical, languages: { es: esUrl, en: enUrl, "x-default": esUrl } },
    openGraph: {
      type: "article",
      title,
      description,
      url: canonical,
      locale: loc === "en" ? "en_US" : "es_MX",
      alternateLocale: loc === "en" ? "es_MX" : "en_US",
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt ?? post.publishedAt,
      authors: [SEO.siteName],
      images: [{ url: image, width: 1200, height: 630, alt: title }],
    },
    twitter: { title, description, images: [image] },
  };
}

function components(prefix: string): PortableTextComponents {
  return {
    marks: {
      link: ({ value, children }) => {
        const href: string = value?.href ?? "#";
        if (href.startsWith("/")) return <Link href={`${prefix}${href}`}>{children}</Link>;
        return <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>;
      },
    },
    types: {
      image: ({ value }) => {
        if (!value?.asset) return null;
        const alt = typeof value.alt === "string" ? value.alt : value.alt?.es ?? "";
        return (
          <figure>
            <Image src={urlFor(value).width(1440).url()} alt={alt} width={1440} height={900} style={{ width: "100%", height: "auto" }} />
            {value.caption && <figcaption>{value.caption}</figcaption>}
          </figure>
        );
      },
    },
  };
}

export default async function PostPage({ params }: Props) {
  const { locale, slug } = await params;
  const loc: Loc = locale === "en" ? "en" : "es";
  const post = await getPost(slug);
  if (!post) notFound();

  const c = BLOG_COPY[loc];
  const prefix = loc === "en" ? "/en" : "";
  const root = `${SEO.baseUrl}${prefix}`;
  const blogUrl = `${root}/blog`;
  const url = `${blogUrl}/${slug}`;
  const title = pick(post.title, loc) ?? "";
  const excerpt = pick(post.excerpt, loc) ?? "";
  const body = pick(post.body, loc) ?? [];
  const chars = body
    .filter((b: any) => b._type === "block")
    .reduce((n: number, b: any) => n + (b.children ?? []).reduce((m: number, ch: any) => m + (ch.text?.length ?? 0), 0), 0);
  const minutes = readingMinutes(chars);
  const booking = loc === "en" ? BOOKING_URL.en : BOOKING_URL.es;

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${url}#article`,
        mainEntityOfPage: url,
        url,
        headline: title,
        description: excerpt,
        inLanguage: loc === "en" ? "en" : "es-MX",
        datePublished: post.publishedAt,
        dateModified: post.updatedAt ?? post.publishedAt,
        articleSection: categoryLabel(post.category, loc),
        wordCount: Math.round(chars / 5.5),
        image: post.coverImage ? urlFor(post.coverImage).width(1200).url() : `${SEO.baseUrl}${SEO.defaultOgImage}`,
        author: { "@type": "Organization", name: SEO.siteName, url: SEO.baseUrl },
        publisher: { "@id": `${SEO.baseUrl}/#organization` },
        isPartOf: { "@id": `${blogUrl}#blog` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: c.home, item: root },
          { "@type": "ListItem", position: 2, name: c.h1, item: blogUrl },
          { "@type": "ListItem", position: 3, name: title, item: url },
        ],
      },
    ],
  };

  return (
    <>
      <JsonLd data={schema} />
      <main>
        <article>
          <header className="ar-header">
            <nav aria-label="Breadcrumb" className="bl-mono bl-crumbs">
              <Link href={prefix || "/"} className="bl-crumb">{c.home}</Link>
              <span aria-hidden="true"> / </span>
              <Link href={`${prefix}/blog`} className="bl-crumb">{c.h1}</Link>
            </nav>
            <div className="bl-mono" style={{ color: "var(--ds-cobalto)", fontSize: "11px" }}>{categoryLabel(post.category, loc)}</div>
            <h1 className="ar-h1">{title}</h1>
            <p className="ar-excerpt">{excerpt}</p>
            <div className="bl-mono ar-byline">
              <span>{c.by}</span>
              <span aria-hidden="true">·</span>
              <time dateTime={post.publishedAt}>{formatDate(post.publishedAt, loc)}</time>
              {post.updatedAt && post.updatedAt > post.publishedAt && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{c.updated} <time dateTime={post.updatedAt}>{formatDate(post.updatedAt, loc)}</time></span>
                </>
              )}
              <span aria-hidden="true">·</span>
              <span>{minutes} {c.read}</span>
            </div>
          </header>

          <div className="ar-body">
            <PortableText value={body} components={components(prefix)} />

            <aside className="ar-cta" aria-label={c.ctaTitle}>
              <h2>{c.ctaTitle}</h2>
              <p>{c.ctaSub}</p>
              <a href={booking} target="_blank" rel="noopener noreferrer" className="lp-btn">{c.ctaBtn} →</a>
            </aside>
          </div>
        </article>

        {post.related && post.related.length > 0 && (
          <section className="ar-related" aria-label={c.related}>
            <div className="bl-mono" style={{ marginBottom: "18px", display: "flex", justifyContent: "space-between", gap: "16px" }}>
              <span>{c.related}</span>
              <Link href={`${prefix}/blog`} className="bl-crumb">{c.back} →</Link>
            </div>
            {post.related.map((r) => (
              <Link key={r.slug} href={`${prefix}/blog/${r.slug}`} className="bl-row" style={{ gridTemplateColumns: "minmax(0,1fr) 40px" }}>
                <div>
                  <div className="bl-mono bl-meta">
                    <span style={{ color: "var(--ds-cobalto)" }}>{categoryLabel(r.category, loc)}</span>
                    <span aria-hidden="true">·</span>
                    <time dateTime={r.publishedAt}>{formatDate(r.publishedAt, loc)}</time>
                  </div>
                  <h2 className="bl-row-title" style={{ fontSize: "clamp(22px,2.2vw,32px)" }}>{pick(r.title, loc)}</h2>
                </div>
                <span className="bl-arrow" aria-hidden="true">→</span>
              </Link>
            ))}
          </section>
        )}
      </main>
      <Footer />
      <style>{BLOG_CSS}</style>
    </>
  );
}
