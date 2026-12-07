export const BLOG_CSS = `
.bl-mono { font-family: var(--font-mono); font-size: 12px; letter-spacing: .1em; text-transform: uppercase; color: var(--ds-graphite); }
.bl-header { padding: clamp(140px,20vh,210px) var(--gutter) clamp(40px,6vh,64px); }
.bl-crumbs { font-size: 11px; margin-bottom: clamp(18px,3vh,28px); }
.bl-crumb { color: var(--ds-graphite); text-decoration: none; transition: color .25s ease; }
.bl-crumb:hover { color: var(--ds-ink); }
.bl-h1 { font-weight: 600; font-size: clamp(56px,9vw,140px); line-height: .94; letter-spacing: -0.05em; }
.bl-lead { margin-top: clamp(28px,4.5vh,44px); border-top: 1px solid var(--ds-rule); padding-top: 24px; font-size: clamp(18px,1.55vw,24px); line-height: 1.45; letter-spacing: -0.01em; max-width: 52ch; }
.bl-list { padding: 0 var(--gutter) clamp(80px,12vh,140px); }
.bl-empty { color: var(--ds-graphite); padding: 40px 0; }
.bl-row { display: grid; grid-template-columns: 64px minmax(0,1fr) 40px; gap: clamp(16px,3vw,48px); align-items: start; padding: clamp(28px,4.5vh,44px) 0; border-top: 1px solid var(--ds-rule); color: var(--ds-ink); text-decoration: none; }
.bl-row:last-child { border-bottom: 1px solid var(--ds-rule); }
.bl-idx { padding-top: 6px; }
.bl-meta { display: flex; flex-wrap: wrap; gap: 6px 10px; font-size: 11px; }
.bl-row-title { font-weight: 600; font-size: clamp(26px,3vw,44px); line-height: 1.05; letter-spacing: -0.04em; margin-top: 14px; max-width: 26ch; transition: color .3s ease; }
.bl-row-excerpt { margin-top: 14px; color: var(--ds-ink-700); font-size: clamp(15px,1.15vw,17px); line-height: 1.55; max-width: 62ch; }
.bl-arrow { font-size: 24px; justify-self: end; padding-top: 28px; transition: transform .4s cubic-bezier(.22,1,.36,1); }
.bl-row:hover .bl-arrow { transform: translateX(6px); }
.bl-row:hover .bl-row-title { color: var(--ds-cobalto); }

/* Article */
.ar-header { padding: clamp(140px,20vh,210px) var(--gutter) clamp(36px,5vh,56px); max-width: calc(760px + 2 * var(--gutter)); margin: 0 auto; }
.ar-h1 { font-weight: 600; font-size: clamp(38px,5.4vw,80px); line-height: 1; letter-spacing: -0.045em; margin-top: clamp(18px,3vh,28px); }
.ar-excerpt { margin-top: clamp(22px,3.5vh,34px); font-size: clamp(18px,1.5vw,23px); line-height: 1.45; letter-spacing: -0.01em; color: var(--ds-ink-700); }
.ar-byline { margin-top: clamp(26px,4vh,40px); padding-top: 18px; border-top: 1px solid var(--ds-rule); display: flex; flex-wrap: wrap; gap: 6px 12px; font-size: 11px; }
.ar-body { padding: 0 var(--gutter) clamp(60px,9vh,100px); max-width: calc(760px + 2 * var(--gutter)); margin: 0 auto; font-size: clamp(17px,1.2vw,19px); line-height: 1.7; color: var(--ds-ink); }
.ar-body p { margin: 0 0 1.25em; }
.ar-body h2 { font-weight: 600; font-size: clamp(26px,2.4vw,34px); line-height: 1.12; letter-spacing: -0.035em; margin: 2.1em 0 .7em; }
.ar-body h3 { font-weight: 600; font-size: clamp(20px,1.6vw,24px); line-height: 1.2; letter-spacing: -0.02em; margin: 1.7em 0 .5em; }
.ar-body ul, .ar-body ol { margin: 0 0 1.4em; padding-left: 1.2em; }
.ar-body ul { list-style: disc outside; }
.ar-body ol { list-style: decimal outside; }
.ar-body li { margin: .45em 0; padding-left: .3em; }
.ar-body ul li::marker { color: var(--ds-cobalto); }
.ar-body ol li::marker { font-family: var(--font-mono); font-size: .8em; color: var(--ds-graphite); }
.ar-body blockquote { margin: 1.8em 0; padding: 4px 0 4px 22px; border-left: 2px solid var(--ds-cobalto); font-size: 1.08em; color: var(--ds-ink-700); }
.ar-body a { color: var(--ds-ink); text-decoration: underline; text-decoration-color: var(--ds-cobalto); text-underline-offset: 3px; text-decoration-thickness: 1px; transition: color .25s ease; }
.ar-body a:hover { color: var(--ds-cobalto); }
.ar-body code { font-family: var(--font-mono); font-size: .86em; background: rgba(14,14,18,.06); padding: 2px 5px; border-radius: 3px; }
.ar-body strong { font-weight: 600; }
.ar-body figure { margin: 2em 0; }
.ar-body figcaption { margin-top: 10px; font-family: var(--font-mono); font-size: 11px; letter-spacing: .06em; color: var(--ds-graphite); }
.ar-cta { margin: clamp(40px,6vh,64px) 0 0; padding: clamp(28px,4vh,40px); border: 1px solid var(--ds-rule); border-radius: 4px; }
.ar-cta h2 { margin: 0 0 .4em; }
.ar-cta p { color: var(--ds-graphite); margin-bottom: 1.4em; }
.ar-related { padding: 0 var(--gutter) clamp(80px,12vh,140px); max-width: calc(760px + 2 * var(--gutter)); margin: 0 auto; }
.lp-btn { font-family: var(--font-mono); font-size: 12px; letter-spacing: .05em; text-transform: uppercase; background: var(--ds-cobalto); color: var(--ds-paper) !important; text-decoration: none !important; display: inline-flex; align-items: center; padding: 17px 26px; border-radius: 3px; transition: background-color .35s cubic-bezier(.22,1,.36,1); }
.lp-btn:hover { background: var(--ds-ink); }
.lp-link { font-family: var(--font-mono); font-size: 13px; letter-spacing: .03em; color: var(--ds-ink) !important; text-decoration: none !important; position: relative; padding: 6px 2px; }

@media (max-width: 768px) {
  .bl-header, .ar-header { padding-top: 120px; }
  .bl-row { grid-template-columns: minmax(0,1fr); gap: 10px; }
  .bl-idx, .bl-arrow { display: none; }
}
`;
