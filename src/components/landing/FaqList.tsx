/** Accordion of questions (native <details>, answers stay in the HTML for search engines). */
export interface FaqEntry {
  q: string;
  a: string;
  /** Optional link shown under the answer. href is the final URL (locale already applied). */
  link?: { label: string; href: string };
}

export default function FaqList({ items, reveal = false }: { items: FaqEntry[]; reveal?: boolean }) {
  return (
    <div>
      {items.map((f, i) => (
        <details
          key={f.q}
          className="lp-faq"
          {...(reveal ? { "data-reveal": "" } : {})}
          style={{ borderTop: "1px solid var(--ds-rule)", borderBottom: i === items.length - 1 ? "1px solid var(--ds-rule)" : "none" }}
        >
          <summary>
            <h3 style={{ fontWeight: 600, fontSize: "clamp(18px,1.6vw,23px)", letterSpacing: "-0.02em", lineHeight: 1.3 }}>{f.q}</h3>
            <span className="lp-faq-icon" aria-hidden="true">+</span>
          </summary>
          <div style={{ padding: "0 0 26px" }}>
            <p style={{ fontSize: "clamp(16px,1.2vw,18px)", lineHeight: 1.6, color: "var(--ds-ink-700)", maxWidth: "64ch" }}>{f.a}</p>
            {f.link && (
              <a href={f.link.href} className="lp-faq-link">{f.link.label} →</a>
            )}
          </div>
        </details>
      ))}
      <style>{`
        .lp-faq summary { list-style: none; cursor: pointer; display: flex; justify-content: space-between; align-items: center; gap: 24px; padding: 24px 0; }
        .lp-faq summary::-webkit-details-marker { display: none; }
        .lp-faq-icon { font-family: var(--font-mono); font-size: 20px; color: var(--ds-graphite); transition: transform .35s cubic-bezier(.22,1,.36,1); flex-shrink: 0; }
        .lp-faq[open] .lp-faq-icon { transform: rotate(45deg); }
        .lp-faq-link { display: inline-block; margin-top: 14px; font-family: var(--font-mono); font-size: 12.5px; letter-spacing: .04em; color: var(--ds-ink); text-decoration: none; border-bottom: 1px solid var(--ds-graph-300); padding-bottom: 3px; transition: border-color .3s ease; }
        .lp-faq-link:hover { border-color: var(--ds-ink); }
      `}</style>
    </div>
  );
}
