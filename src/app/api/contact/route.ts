import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

// Prevent static analysis from trying to call this at build time
export const dynamic = "force-dynamic";

// Destination email — where Draft Studio receives leads
const TO_EMAIL   = "hey@draftstudio.mx";
// From address — must match a verified domain in Resend
const FROM_EMAIL = "noreply@draftstudio.mx";
const WHATSAPP   = "https://wa.me/524424850730";

// Brand tokens (Manual de marca v2.0 · Cobalto)
const INK      = "#0E0E12";
const PAPER    = "#F1EEE5";
const PAPER200 = "#E4E0D3";
const GRAPHITE = "#6B6B72";
const INK700   = "#3A3A40";
const COBALTO  = "#2B41E5";
const SANS     = "Geist, -apple-system, 'Segoe UI', Helvetica, Arial, sans-serif";
const MONO     = "'Geist Mono', ui-monospace, Menlo, Consolas, monospace";

const SERVICE_LABELS: Record<string, { es: string; en: string }> = {
  "web-design":      { es: "Diseño web",              en: "Web design" },
  "web-development": { es: "Desarrollo web",          en: "Web development" },
  "seo":             { es: "SEO",                     en: "SEO" },
  "branding":        { es: "Identidad visual",        en: "Branding" },
  "ai-automation":   { es: "IA y automatización",     en: "AI & automation" },
  "maintenance":     { es: "Mantenimiento y soporte", en: "Maintenance & support" },
  "other":           { es: "Otro",                    en: "Other" },
};

/** Escape user input before inserting it into email HTML. */
function esc(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

const label = (text: string) =>
  `<p style="font-family:${MONO};font-size:11px;text-transform:uppercase;letter-spacing:.08em;color:${GRAPHITE};margin:0 0 8px;">${text}</p>`;

function shell(eyebrow: string, inner: string, footer: string) {
  return `
  <div style="background:${PAPER};padding:32px 16px;">
    <div style="font-family:${SANS};max-width:560px;margin:0 auto;color:${INK};">
      <p style="font-family:${MONO};font-size:11px;text-transform:uppercase;letter-spacing:.1em;color:${GRAPHITE};border-bottom:1px solid ${PAPER200};padding-bottom:12px;margin:0 0 28px;">
        <span style="color:${COBALTO};">●</span>&nbsp; Draft Studio — ${eyebrow}
      </p>
      ${inner}
      <p style="font-family:${MONO};font-size:11px;letter-spacing:.06em;text-transform:uppercase;color:${GRAPHITE};border-top:1px solid ${PAPER200};padding-top:18px;margin-top:36px;line-height:1.7;">
        ${footer}
      </p>
    </div>
  </div>`;
}

export async function POST(req: NextRequest) {
  if (!process.env.RESEND_API_KEY) {
    console.error("[contact/route] RESEND_API_KEY is not set");
    return NextResponse.json(
      { error: "Failed to send email. Please try again." },
      { status: 500 }
    );
  }
  const resend = new Resend(process.env.RESEND_API_KEY);
  try {
    const raw = (await req.json()) as {
      name:     string;
      email:    string;
      company?: string;
      need?:    string;
      project:  string;
      locale?:  string;
    };
    const isEn    = raw.locale === "en";
    const name    = esc((raw.name ?? "").trim());
    const email   = (raw.email ?? "").trim();
    const company = raw.company ? esc(raw.company.trim()) : "";
    const svc     = raw.need ? SERVICE_LABELS[raw.need] : undefined;
    const need    = svc ? svc.es : raw.need ? esc(raw.need) : "";
    const needLoc = svc ? (isEn ? svc.en : svc.es) : need;
    const project = esc((raw.project ?? "").trim());

    // Basic validation
    if (!name || !email || !project) {
      return NextResponse.json(
        { error: "Missing required fields." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Invalid email address." },
        { status: 400 }
      );
    }

    // ── 1. Lead notification to Draft Studio (always in Spanish) ──────────────
    const row = (k: string, v: string) =>
      `<tr><td style="padding:7px 0;color:${GRAPHITE};width:120px;font-family:${MONO};font-size:12px;text-transform:uppercase;letter-spacing:.06em;">${k}</td><td style="padding:7px 0;font-size:15px;">${v}</td></tr>`;

    const notify = await resend.emails.send({
      from:    `Draft Studio · Web <${FROM_EMAIL}>`,
      to:      TO_EMAIL,
      replyTo: email,
      subject: `Nuevo lead: ${name}${company ? ` · ${company}` : ""}${need ? ` · ${need}` : ""}`,
      html: shell("Nuevo lead", `
        <h1 style="font-size:28px;font-weight:600;letter-spacing:-0.03em;line-height:1.1;margin:0 0 22px;">${name}</h1>
        <table style="width:100%;border-collapse:collapse;line-height:1.5;">
          ${row("Correo", `<a href="mailto:${esc(email)}" style="color:${COBALTO};text-decoration:none;">${esc(email)}</a>`)}
          ${company ? row("Empresa", company) : ""}
          ${need ? row("Servicio", need) : ""}
          ${row("Idioma", isEn ? "Inglés (/en)" : "Español")}
        </table>
        <div style="margin-top:24px;padding:20px;background:${PAPER200};">
          ${label("Proyecto")}
          <p style="font-size:15px;line-height:1.6;margin:0;white-space:pre-wrap;">${project}</p>
        </div>
        <p style="margin-top:22px;font-size:14px;color:${INK700};">
          Responde este correo para contestarle directo a ${name}.
        </p>`,
        "Formulario · draftstudio.mx/contact"),
    });

    if (notify.error) {
      console.error("[contact/route] Resend notification error:", notify.error);
      return NextResponse.json(
        { error: "Failed to send email. Please try again." },
        { status: 500 }
      );
    }

    // ── 2. Confirmation to the lead, in their language ────────────────────────
    const first = name.split(" ")[0];
    const copy = isEn
      ? {
          subject: "We received your message — Draft Studio",
          eyebrow: "Message received",
          h1:      `Got it, ${first}.`,
          p1:      "We read every message ourselves. You'll get a reply within 24 business hours (Mon–Fri, 9:00–18:00 CT) with next steps.",
          p2:      `If it's urgent, message us on <a href="${WHATSAPP}" style="color:${COBALTO};text-decoration:none;">WhatsApp</a>. Meanwhile, see our work at <a href="https://draftstudio.mx/en/work" style="color:${COBALTO};text-decoration:none;">draftstudio.mx/work</a>.`,
          yours:   "Your message",
          svc:     "Service",
          footer:  "Draft Studio · Digital studio · Mexico · Global<br/>Not a website. It's THE website.",
        }
      : {
          subject: "Recibimos tu mensaje — Draft Studio",
          eyebrow: "Mensaje recibido",
          h1:      `Recibido, ${first}.`,
          p1:      "Leemos cada mensaje nosotros mismos. Te respondemos en menos de 24 horas hábiles (L–V, 9:00–18:00) con los siguientes pasos.",
          p2:      `Si es urgente, escríbenos por <a href="${WHATSAPP}" style="color:${COBALTO};text-decoration:none;">WhatsApp</a>. Mientras, puedes ver proyectos en <a href="https://draftstudio.mx/work" style="color:${COBALTO};text-decoration:none;">draftstudio.mx/work</a>.`,
          yours:   "Tu mensaje",
          svc:     "Servicio",
          footer:  "Draft Studio · Estudio digital · México · Global<br/>No es una página web. Es LA página web.",
        };

    const confirm = await resend.emails.send({
      from:    `Draft Studio <${FROM_EMAIL}>`,
      to:      email,
      replyTo: TO_EMAIL,
      subject: copy.subject,
      html: shell(copy.eyebrow, `
        <h1 style="font-size:32px;font-weight:600;letter-spacing:-0.04em;line-height:1.05;margin:0 0 20px;">${copy.h1}</h1>
        <p style="font-size:16px;line-height:1.6;color:${INK700};margin:0 0 14px;">${copy.p1}</p>
        <p style="font-size:16px;line-height:1.6;color:${INK700};margin:0 0 26px;">${copy.p2}</p>
        <div style="padding:20px;background:${PAPER200};">
          ${needLoc ? `${label(copy.svc)}<p style="font-size:15px;margin:0 0 16px;">${needLoc}</p>` : ""}
          ${label(copy.yours)}
          <p style="font-size:15px;line-height:1.6;margin:0;white-space:pre-wrap;color:${INK700};">${project}</p>
        </div>`,
        `${copy.footer}<br/><a href="https://draftstudio.mx${isEn ? "/en" : ""}" style="color:${COBALTO};text-decoration:none;">draftstudio.mx</a>`),
    });

    // A failed confirmation should not lose the lead (notification already sent)
    if (confirm.error) {
      console.error("[contact/route] Resend confirmation error:", confirm.error);
    }

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (err) {
    console.error("[contact/route] Resend error:", err);
    return NextResponse.json(
      { error: "Failed to send email. Please try again." },
      { status: 500 }
    );
  }
}
