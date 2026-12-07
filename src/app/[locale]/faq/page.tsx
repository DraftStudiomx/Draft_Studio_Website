import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/layout/Footer";
import JsonLd from "@/components/seo/JsonLd";
import FaqList from "@/components/landing/FaqList";
import Reveal from "@/components/landing/Reveal";
import { BOOKING_URL, SEO, SOCIAL_LINKS, pageUrls } from "@/lib/seo";
import { FAQ_PAGE } from "@/content/faq";

type Props = { params: Promise<{ locale: string }> };

const PATH = "/faq";
const WHATSAPP = SOCIAL_LINKS.find((s) => s.label === "WhatsApp")!.href;
const slug = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const isEn = locale === "en";
  const copy = FAQ_PAGE[isEn ? "en" : "es"].meta;
  const { esUrl, enUrl } = pageUrls(PATH);
  const canonical = isEn ? enUrl : esUrl;
  return {
    title: { absolute: `${copy.title} — ${SEO.siteName}` },
    description: copy.description,
    alternates: { canonical, languages: { es: esUrl, en: enUrl, "x-default": esUrl } },
    openGraph: {
      title: copy.title,
      description: copy.description,
      url: canonical,
      locale: isEn ? "en_US" : "es_MX",
      alternateLocale: isEn ? "es_MX" : "en_US",
      images: [{ url: SEO.defaultOgImage, width: 1200, height: 630, alt: `${copy.title} — Draft Studio` }],
    },
    twitter: { title: copy.title, description: copy.description, images: [SEO.defaultOgImage] },
  };
}

export default async function FaqPage({ params }: Props) {
  const { locale } = await params;
  const isEn = locale === "en";
  const c = FAQ_PAGE[isEn ? "en" : "es"];
  const prefix = isEn ? "/en" : "";
  const root = `${SEO.baseUrl}${prefix}`;
  const url = `${root}${PATH}`;
  const booking = isEn ? BOOKING_URL.en : BOOKING_URL.es;

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        url,
        inLanguage: isEn ? "en" : "es-MX",
        mainEntity: c.groups.flatMap((g) =>
          g.items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        ),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: isEn ? "Home" : "Inicio", item: root },
          { "@type": "ListItem", position: 2, name: c.h1, item: url },
        ],
      },
    ],
  };

  const mono: React.CSSProperties = { fontFamily: "var(--font-mono)", fontSize: "12px", letterSpacing: ".1em", textTransform: "uppercase", color: "var(--ds-graphite)" };

  return (
    <>
      <JsonLd data={schema} />
      <Reveal />
      <main>
        {/* Header */}
        <header className="lp-header" style={{ padding: "clamp(140px,20vh,210px) var(--gutter) clamp(40px,6vh,64px)" }}>
          <nav aria-label="Breadcrumb" style={{ ...mono, fontSize: "11px", marginBottom: "clamp(18px,3vh,28px)" }}>
            <Link href={prefix || "/"} className="lp-crumb">{isEn ? "Home" : "Inicio"}</Link>
            <span aria-hidden="true"> / </span>
            <span style={{ color: "var(--ds-ink)" }}>{c.h1}</span>
          </nav>
          <div style={{ ...mono, display: "flex", alignItems: "center", gap: "14px" }}>
            <span style={{ width: "34px", height: "1px", background: "var(--ds-graph-300)", display: "inline-block" }} />
            {c.eyebrow}
          </div>
          <h1 style={{ fontWeight: 600, fontSize: "clamp(48px,7.4vw,112px)", lineHeight: 0.94, letterSpacing: "-0.05em", maxWidth: "14ch", marginTop: "clamp(20px,3vh,30px)" }}>
            {c.h1}
          </h1>
          <p style={{ marginTop: "clamp(28px,4.5vh,44px)", borderTop: "1px solid var(--ds-rule)", paddingTop: "24px", fontSize: "clamp(18px,1.55vw,24px)", lineHeight: 1.45, letterSpacing: "-0.01em", maxWidth: "52ch" }}>
            {c.lead}
          </p>
          {/* Topic index */}
          <nav aria-label={isEn ? "Topics" : "Temas"} style={{ display: "flex", flexWrap: "wrap", gap: "8px 10px", marginTop: "clamp(28px,4vh,40px)" }}>
            {c.groups.map((g) => (
              <a key={g.title} href={`#${slug(g.title)}`} className="faq-topic">{g.title}</a>
            ))}
          </nav>
        </header>

        {/* Groups */}
        <div style={{ padding: "0 var(--gutter) clamp(40px,6vh,72px)" }}>
          {c.groups.map((g, i) => (
            <section key={g.title} id={slug(g.title)} aria-label={g.title} className="faq-group" style={{ borderTop: i === 0 ? "none" : "1px solid var(--ds-rule)" }}>
              <div className="faq-group-head" data-reveal>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: "12px", color: "var(--ds-cobalto)" }}>{String(i + 1).padStart(2, "0")}</span>
                <h2 style={{ fontWeight: 600, fontSize: "clamp(26px,2.8vw,40px)", letterSpacing: "-0.04em", lineHeight: 1.05, marginTop: "12px" }}>{g.title}</h2>
                {g.link && (
                  <Link href={`${prefix}${g.link.href}`} className="lp-link" style={{ display: "inline-block", marginTop: "18px" }}>{g.link.label} →</Link>
                )}
              </div>
              <FaqList
                reveal
                items={g.items.map((f) => (f.link ? { ...f, link: { ...f.link, href: `${prefix}${f.link.href}` } } : f))}
              />
            </section>
          ))}
        </div>

        {/* CTA */}
        <section aria-label={c.ctaTitle} data-reveal style={{ padding: "clamp(80px,13vh,150px) var(--gutter) clamp(90px,14vh,160px)", textAlign: "center" }}>
          <h2 style={{ fontWeight: 600, fontSize: "clamp(38px,6vw,84px)", lineHeight: 1, letterSpacing: "-0.045em", maxWidth: "17ch", margin: "0 auto" }}>{c.ctaTitle}</h2>
          <p style={{ margin: "clamp(22px,3.4vh,32px) auto 0", fontSize: "clamp(16px,1.25vw,19px)", lineHeight: 1.5, color: "var(--ds-graphite)", maxWidth: "46ch" }}>{c.ctaSub}</p>
          <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: "22px", flexWrap: "wrap", marginTop: "clamp(32px,5vh,50px)" }}>
            <a href={booking} target="_blank" rel="noopener noreferrer" className="lp-btn">{c.ctaBtn} →</a>
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="lp-link">WhatsApp</a>
          </div>
        </section>
      </main>

      <Footer />

      <style>{`
        .lp-crumb { color: var(--ds-graphite); text-decoration: none; transition: color .25s ease; }
        .lp-crumb:hover { color: var(--ds-ink); }
        .lp-btn { font-family: var(--font-mono); font-size: 12px; letter-spacing: .05em; text-transform: uppercase; background: var(--ds-cobalto); color: var(--ds-paper); text-decoration: none; display: inline-flex; align-items: center; padding: 17px 26px; border-radius: 3px; transition: background-color .35s cubic-bezier(.22,1,.36,1); }
        .lp-btn:hover { background: var(--ds-ink); }
        .lp-link { font-family: var(--font-mono); font-size: 13px; letter-spacing: .03em; color: var(--ds-ink); text-decoration: none; position: relative; padding: 6px 2px; }
        .lp-link::after { content: ""; position: absolute; left: 2px; right: 2px; bottom: 0; height: 1px; background: var(--ds-ink); transform: scaleX(0); transform-origin: left; transition: transform .4s cubic-bezier(.22,1,.36,1); }
        .lp-link:hover::after { transform: scaleX(1); }
        .faq-topic { font-family: var(--font-mono); font-size: 11.5px; letter-spacing: .03em; color: var(--ds-ink-700); border: 1px solid var(--ds-graph-300); border-radius: 999px; padding: 7px 14px; text-decoration: none; transition: border-color .3s ease, color .3s ease; }
        .faq-topic:hover { border-color: var(--ds-ink); color: var(--ds-ink); }
        .faq-group { display: grid; grid-template-columns: minmax(0,.36fr) minmax(0,.64fr); gap: clamp(24px,5vw,96px); align-items: start; padding: clamp(40px,6vh,72px) 0; scroll-margin-top: 90px; }
        .faq-group-head { position: sticky; top: 110px; }
        @media (max-width: 900px) {
          .faq-group { grid-template-columns: 1fr; gap: 18px; }
          .faq-group-head { position: static; }
        }
        @media (max-width: 768px) { .lp-header { padding: 120px var(--gutter) 40px !important; } }
      `}</style>
    </>
  );
}
