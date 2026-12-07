import Link from "next/link";
import Footer from "@/components/layout/Footer";
import JsonLd from "@/components/seo/JsonLd";
import { BOOKING_URL, SOCIAL_LINKS, landingSchema } from "@/lib/seo";
import Reveal from "./Reveal";
import FaqList from "./FaqList";
import type { Landing } from "./types";

const WHATSAPP = SOCIAL_LINKS.find((s) => s.label === "WhatsApp")!.href;
const pad = (n: number) => String(n + 1).padStart(2, "0");

const mono: React.CSSProperties = {
  fontFamily: "var(--font-mono)",
  fontSize: "12px",
  letterSpacing: ".1em",
  textTransform: "uppercase",
  color: "var(--ds-graphite)",
};

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ ...mono, display: "flex", alignItems: "center", gap: "14px" }}>
      <span style={{ width: "34px", height: "1px", background: "var(--ds-graph-300)", display: "inline-block" }} />
      {children}
    </div>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="lp-h2" data-reveal style={{ fontWeight: 600, fontSize: "clamp(32px,4.2vw,60px)", letterSpacing: "-0.045em", lineHeight: 1, marginBottom: "clamp(28px,4.5vh,48px)" }}>
      {children}
    </h2>
  );
}

export default function LandingPage({ landing, locale }: { landing: Landing; locale: string }) {
  const isEn = locale === "en";
  const c = isEn ? landing.en : landing.es;
  const prefix = isEn ? "/en" : "";
  const booking = isEn ? BOOKING_URL.en : BOOKING_URL.es;

  return (
    <>
      <JsonLd data={landingSchema(landing, locale)} />
      <Reveal />
      <main>
        {/* ── Header ─────────────────────────────────────────────── */}
        <header className="lp-header" style={{ padding: "clamp(140px,20vh,210px) var(--gutter) clamp(48px,8vh,88px)" }}>
          <nav aria-label="Breadcrumb" style={{ ...mono, fontSize: "11px", marginBottom: "clamp(18px,3vh,28px)" }}>
            <Link href={prefix || "/"} className="lp-crumb">{isEn ? "Home" : "Inicio"}</Link>
            {c.breadcrumb.parent && (
              <>
                <span aria-hidden="true"> / </span>
                <Link href={`${prefix}${c.breadcrumb.parent.path}`} className="lp-crumb">{c.breadcrumb.parent.name}</Link>
              </>
            )}
            <span aria-hidden="true"> / </span>
            <span style={{ color: "var(--ds-ink)" }}>{c.breadcrumb.name}</span>
          </nav>
          <Eyebrow>{c.eyebrow}</Eyebrow>
          <h1 className="lp-h1" style={{ fontWeight: 600, fontSize: "clamp(48px,7.4vw,112px)", lineHeight: 0.94, letterSpacing: "-0.05em", maxWidth: "15ch", marginTop: "clamp(20px,3vh,30px)" }}>
            {c.h1}
          </h1>
          <div style={{ marginTop: "clamp(28px,4.5vh,44px)", borderTop: "1px solid var(--ds-rule)", paddingTop: "24px", display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "32px", flexWrap: "wrap" }}>
            <p style={{ fontSize: "clamp(18px,1.55vw,24px)", lineHeight: 1.45, letterSpacing: "-0.01em", color: "var(--ds-ink)", maxWidth: "46ch" }}>
              {c.lead}
            </p>
            <div style={{ display: "flex", gap: "14px", flexWrap: "wrap", alignItems: "center" }}>
              <a href={booking} target="_blank" rel="noopener noreferrer" className="lp-btn">{c.primaryCta} →</a>
              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="lp-link">{c.secondaryCta}</a>
            </div>
          </div>
        </header>

        {/* ── Items ──────────────────────────────────────────────── */}
        <section aria-label={c.itemsTitle} style={{ padding: "0 var(--gutter) clamp(72px,11vh,130px)" }}>
          <SectionTitle>{c.itemsTitle}</SectionTitle>
          {c.items.map((item, i) => {
            const inner = (
              <div className="lp-row-grid">
                <span style={{ fontFamily: "var(--font-mono)", fontSize: "13px", letterSpacing: ".06em", color: "var(--ds-cobalto)", paddingTop: ".45em" }}>{pad(i)}</span>
                <h3 style={{ fontWeight: 600, fontSize: "clamp(24px,2.6vw,38px)", letterSpacing: "-0.035em", lineHeight: 1.02 }}>{item.title}</h3>
                <p style={{ fontSize: "clamp(16px,1.2vw,18px)", lineHeight: 1.55, color: "var(--ds-ink-700)", maxWidth: "46ch", paddingTop: "4px" }}>{item.desc}</p>
                <span className="lp-arrow" aria-hidden="true">{item.href ? "→" : ""}</span>
              </div>
            );
            const last = i === c.items.length - 1;
            const style: React.CSSProperties = { display: "block", borderTop: "1px solid var(--ds-rule)", borderBottom: last ? "1px solid var(--ds-rule)" : "none", color: "inherit", textDecoration: "none" };
            return item.href ? (
              <Link key={item.title} href={`${prefix}${item.href}`} className="lp-row is-link" data-reveal style={style}>{inner}</Link>
            ) : (
              <div key={item.title} className="lp-row" data-reveal style={style}>{inner}</div>
            );
          })}
        </section>

        {/* ── Case ───────────────────────────────────────────────── */}
        {c.case && (
          <section aria-label={c.case.label} style={{ padding: "0 var(--gutter) clamp(72px,11vh,130px)" }}>
            <div className="lp-case" data-reveal style={{ background: "var(--ds-paper-200)", borderRadius: "4px", padding: "clamp(32px,5vw,72px)" }}>
              <div style={{ ...mono, fontSize: "11px" }}>{c.case.label}</div>
              <h2 style={{ fontWeight: 600, fontSize: "clamp(30px,3.8vw,54px)", letterSpacing: "-0.045em", lineHeight: 1.02, maxWidth: "20ch", marginTop: "18px" }}>{c.case.title}</h2>
              <p style={{ fontSize: "clamp(16px,1.25vw,19px)", lineHeight: 1.6, color: "var(--ds-ink-700)", maxWidth: "62ch", marginTop: "22px" }}>{c.case.context}</p>

              <div style={{ ...mono, fontSize: "11px", marginTop: "clamp(36px,6vh,56px)", marginBottom: "18px" }}>{c.case.flowTitle}</div>
              <ol className="lp-flow" style={{ listStyle: "none", padding: 0, margin: 0 }}>
                {c.case.flow.map((step, i) => (
                  <li key={step.title} style={{ borderTop: "1px solid var(--ds-graph-300)", paddingTop: "16px" }}>
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: "12px", color: "var(--ds-cobalto)" }}>{pad(i)}</span>
                    <div style={{ fontWeight: 600, fontSize: "19px", letterSpacing: "-0.02em", marginTop: "10px" }}>{step.title}</div>
                    <p style={{ fontSize: "15px", lineHeight: 1.5, color: "var(--ds-ink-700)", marginTop: "8px" }}>{step.desc}</p>
                  </li>
                ))}
              </ol>

              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px 10px", alignItems: "center", marginTop: "clamp(32px,5vh,48px)" }}>
                <span style={{ ...mono, fontSize: "11px", marginRight: "6px" }}>{c.case.stackLabel}</span>
                {c.case.stack.map((s) => <span key={s} className="lp-chip">{s}</span>)}
              </div>

              {(c.case.note || c.case.link) && (
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "20px", flexWrap: "wrap", marginTop: "28px" }}>
                  {c.case.note && <p style={{ fontSize: "13px", color: "var(--ds-graphite)" }}>{c.case.note}</p>}
                  {c.case.link && <Link href={`${prefix}${c.case.link.href}`} className="lp-link">{c.case.link.label} →</Link>}
                </div>
              )}
            </div>
          </section>
        )}

        {/* ── Related work ───────────────────────────────────────── */}
        {c.related && (
          <section aria-label={c.related.title} style={{ padding: "0 var(--gutter) clamp(72px,11vh,130px)" }}>
            <SectionTitle>{c.related.title}</SectionTitle>
            {c.related.items.map((p, i) => {
              const style: React.CSSProperties = { display: "block", borderTop: "1px solid var(--ds-rule)", borderBottom: i === c.related!.items.length - 1 ? "1px solid var(--ds-rule)" : "none", color: "inherit", textDecoration: "none" };
              const inner = (
                <div className="lp-row-grid">
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: "13px", letterSpacing: ".06em", color: "var(--ds-graphite)", paddingTop: ".45em" }}>{p.year}</span>
                  <h3 style={{ fontWeight: 600, fontSize: "clamp(24px,2.6vw,38px)", letterSpacing: "-0.035em", lineHeight: 1.02 }}>{p.name}</h3>
                  <p style={{ fontSize: "clamp(16px,1.2vw,18px)", lineHeight: 1.55, color: "var(--ds-ink-700)", maxWidth: "46ch", paddingTop: "4px" }}>{p.desc}</p>
                  <span className="lp-arrow" aria-hidden="true">{p.url ? "↗" : "→"}</span>
                </div>
              );
              return p.url ? (
                <a key={p.name} href={p.url} target="_blank" rel="noopener noreferrer" className="lp-row is-link" data-reveal style={style}>{inner}</a>
              ) : (
                <Link key={p.name} href={`${prefix}/work/${p.slug}`} className="lp-row is-link" data-reveal style={style}>{inner}</Link>
              );
            })}
          </section>
        )}

        {/* ── Steps ──────────────────────────────────────────────── */}
        {c.steps && c.stepsTitle && (
          <section aria-label={c.stepsTitle} style={{ padding: "0 var(--gutter) clamp(72px,11vh,130px)" }}>
            <SectionTitle>{c.stepsTitle}</SectionTitle>
            <ol className="lp-steps" style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {c.steps.map((s, i) => (
                <li key={s.title} data-reveal style={{ borderTop: "1px solid var(--ds-rule)", paddingTop: "20px" }}>
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: "12px", color: "var(--ds-cobalto)" }}>{pad(i)}</span>
                  <h3 style={{ fontWeight: 600, fontSize: "clamp(20px,1.7vw,24px)", letterSpacing: "-0.025em", marginTop: "12px" }}>{s.title}</h3>
                  <p style={{ fontSize: "15.5px", lineHeight: 1.55, color: "var(--ds-ink-700)", marginTop: "10px", maxWidth: "34ch" }}>{s.desc}</p>
                </li>
              ))}
            </ol>
            {c.chips && (
              <div data-reveal style={{ display: "flex", flexWrap: "wrap", gap: "8px 10px", alignItems: "center", marginTop: "clamp(40px,6vh,64px)" }}>
                <span style={{ ...mono, fontSize: "11px", marginRight: "6px" }}>{c.chipsTitle}</span>
                {c.chips.map((s) => <span key={s} className="lp-chip">{s}</span>)}
              </div>
            )}
          </section>
        )}

        {/* ── FAQ ────────────────────────────────────────────────── */}
        <section aria-label={c.faqTitle} className="lp-faq-wrap" style={{ padding: "0 var(--gutter) clamp(40px,6vh,72px)" }}>
          <SectionTitle>{c.faqTitle}</SectionTitle>
          <FaqList items={c.faq} reveal />
        </section>

        {/* ── CTA ────────────────────────────────────────────────── */}
        <section aria-label={c.ctaTitle} data-reveal style={{ padding: "clamp(80px,13vh,150px) var(--gutter) clamp(90px,14vh,160px)", textAlign: "center" }}>
          <div style={{ ...mono, letterSpacing: ".14em", display: "flex", justifyContent: "center", alignItems: "center", gap: "12px", marginBottom: "clamp(26px,4vh,40px)" }}>
            <span style={{ width: "30px", height: "1px", background: "var(--ds-graph-300)", display: "inline-block" }} />
            {c.ctaEyebrow}
            <span style={{ width: "30px", height: "1px", background: "var(--ds-graph-300)", display: "inline-block" }} />
          </div>
          <h2 style={{ fontWeight: 600, fontSize: "clamp(38px,6vw,84px)", lineHeight: 1, letterSpacing: "-0.045em", maxWidth: "17ch", margin: "0 auto" }}>{c.ctaTitle}</h2>
          <p style={{ margin: "clamp(22px,3.4vh,32px) auto 0", fontSize: "clamp(16px,1.25vw,19px)", lineHeight: 1.5, color: "var(--ds-graphite)", maxWidth: "46ch" }}>{c.ctaSub}</p>
          <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: "22px", flexWrap: "wrap", marginTop: "clamp(32px,5vh,50px)" }}>
            <a href={booking} target="_blank" rel="noopener noreferrer" className="lp-btn">{c.primaryCta} →</a>
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="lp-link">{c.secondaryCta}</a>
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
        .lp-row { padding: clamp(28px,4.4vh,46px) clamp(14px,2vw,32px); transition: background-color .5s cubic-bezier(.22,1,.36,1); }
        .lp-row-grid { display: grid; grid-template-columns: auto minmax(0,.42fr) minmax(0,.58fr) 48px; gap: clamp(18px,3.6vw,56px); align-items: start; transition: transform .5s cubic-bezier(.22,1,.36,1); }
        .lp-arrow { justify-self: end; align-self: center; width: 44px; height: 44px; border-radius: 50%; display: grid; place-items: center; font-size: 15px; color: var(--ds-ink); border: 1px solid transparent; transition: background-color .35s ease, color .35s ease, border-color .35s ease; }
        .lp-row.is-link .lp-arrow { border-color: var(--ds-graph-300); }
        .lp-row.is-link:hover { background: var(--ds-paper-200); }
        .lp-row.is-link:hover .lp-row-grid { transform: translateX(8px); }
        .lp-row.is-link:hover .lp-arrow { background: var(--ds-cobalto); border-color: var(--ds-cobalto); color: var(--ds-paper); }
        .lp-chip { font-family: var(--font-mono); font-size: 11.5px; letter-spacing: .03em; color: var(--ds-ink-700); border: 1px solid var(--ds-graph-300); border-radius: 999px; padding: 6px 13px; }
        .lp-flow { display: grid; grid-template-columns: repeat(5, minmax(0,1fr)); gap: clamp(16px,2vw,28px); }
        .lp-steps { display: grid; grid-template-columns: repeat(4, minmax(0,1fr)); gap: clamp(20px,2.6vw,40px); }
        @media (max-width: 1000px) {
          .lp-flow { grid-template-columns: repeat(2, minmax(0,1fr)); }
          .lp-steps { grid-template-columns: repeat(2, minmax(0,1fr)); }
        }
        @media (max-width: 768px) {
          .lp-header { padding: 120px var(--gutter) 48px !important; }
          .lp-row { padding: 28px 0; }
          .lp-row-grid { grid-template-columns: auto 1fr; gap: 10px 16px; }
          .lp-row-grid > p { grid-column: 2; }
          .lp-arrow { display: none; }
          .lp-flow, .lp-steps { grid-template-columns: 1fr; }
        }
      `}</style>
    </>
  );
}
