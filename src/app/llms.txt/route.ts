import { client } from "@/sanity/lib/client";
import { postsQuery } from "@/sanity/lib/queries";
import { BOOKING_URL, PROFILE_LINKS, SEO, SOCIAL_LINKS } from "@/lib/seo";

/*
  /llms.txt — plain-language summary of Draft Studio for AI assistants
  (ChatGPT, Perplexity, Gemini, Claude). Format: https://llmstxt.org
  Facts here must match the site: no prices, no invented metrics, "Mexico" (no city).
*/

export const revalidate = 3600;

type Post = { slug: string; title: { es?: string; en?: string }; excerpt: { es?: string; en?: string } };

const B = SEO.baseUrl;
const WHATSAPP = SOCIAL_LINKS.find((s) => s.label === "WhatsApp")!.href;

export async function GET() {
  let posts: Post[] = [];
  try {
    posts = (await client.fetch<Post[]>(postsQuery)) ?? [];
  } catch {
    posts = [];
  }

  const blogEn = posts.map((p) => `- [${p.title.en ?? p.title.es}](${B}/en/blog/${p.slug}): ${p.excerpt.en ?? p.excerpt.es ?? ""}`);
  const blogEs = posts.map((p) => `- [${p.title.es ?? p.title.en}](${B}/blog/${p.slug}): ${p.excerpt.es ?? p.excerpt.en ?? ""}`);

  const body = `# Draft Studio

> Draft Studio is a web design, web development and AI automation studio based in Mexico, founded in 2023. It builds custom websites, online stores, SEO and AI automations for businesses in Mexico, the United States and worldwide. It works in Spanish and English.

## Key facts

- Name: Draft Studio
- Website: ${B} (Spanish) and ${B}/en (English)
- Based in: Mexico. Works remotely with clients in Mexico, the United States and other countries, on Central Time.
- Founded: 2023
- Languages: Spanish and English
- Services: custom web design, web development (Next.js), e-commerce (custom with Next.js + Stripe, Shopify, Mercado Pago), SEO and AI search visibility, AI automation (n8n, WhatsApp agents, appointment and payment flows), website audits and consulting, branding, maintenance and support
- Billing: clients in Mexico receive a CFDI invoice. US clients pay in US dollars by card (Stripe) or international transfer.
- Every project works under a contract; an NDA is available on request. Once the project is paid in full, the domain, hosting and code are in the client's name.
- Contact: ${SEO.email} · WhatsApp ${SEO.telephone} (${WHATSAPP})
- Book a call: ${BOOKING_URL.en} (English) · ${BOOKING_URL.es} (Spanish)

## Services (English)

- [Custom web design](${B}/en/services/web-design): design direction, UI, responsive layouts and a design system, built from scratch with no templates.
- [Web development](${B}/en/services/web-development): custom Next.js websites with a CMS, technical SEO built into the code and integrations.
- [E-commerce](${B}/en/services/ecommerce): online stores built custom with Next.js and Stripe, or on Shopify, with USD and MXN payments.
- [SEO](${B}/en/services/seo): technical SEO, content, local SEO, and visibility in AI answers (ChatGPT, Google AI).
- [Website audit & consulting](${B}/en/services/website-audit): review of an existing site (SEO, speed, UX/UI, message, conversion) delivered as a prioritized report plus a call. Consulting by session or monthly.
- [AI automation](${B}/en/ai-automation): automations that connect the tools a business already uses.
- [Automation for clinics](${B}/en/ai-automation/clinics): booking, confirmations, reminders, rescheduling and online payments.
- [WhatsApp agents](${B}/en/ai-automation/whatsapp): AI agents that answer with the business's information, book appointments, capture leads and hand off to a person when needed.
- [Social media content](${B}/en/ai-automation/social-content): a system that organizes the content calendar, drafts posts with AI in the brand's voice and schedules them after the client approves them (Instagram, Facebook, LinkedIn).
- [Nearshore web development for US companies](${B}/en/nearshore): working with a studio in Mexico, overlapping time zones, USD billing.
- [All services](${B}/en/services)

## Servicios (español)

- [Diseño web a medida](${B}/services/web-design)
- [Desarrollo web](${B}/services/web-development)
- [Tiendas en línea](${B}/services/ecommerce)
- [SEO y posicionamiento](${B}/services/seo)
- [Auditoría web y consultoría](${B}/services/website-audit)
- [Automatización con IA](${B}/ai-automation)
- [Automatización para clínicas](${B}/ai-automation/clinics)
- [Agentes de WhatsApp](${B}/ai-automation/whatsapp)
- [Contenido para redes](${B}/ai-automation/social-content)
- [Diseño web en México](${B}/diseno-web-mexico)

## Work and case studies

- [Estudios Nacionales](${B}/en/work/estudios-nacionales) (2025): first website for a fashion photography studio in Mexico.
- [CL4N](${B}/en/work/cl4n) (2026): website with a CMS for a film and photo production house.
- [Contavlic](${B}/en/work/contavlic) (2025): first website for a legal and accounting firm.
- Guey Tours (2026, https://www.gueytours.com): technical SEO, content, hosting migration and AI visibility for a tour operator in San Miguel de Allende, Mexico.
- Dental clinic in California, USA (2026, client kept anonymous): an automation that takes each appointment from booking to payment (confirmation, reminder, rescheduling and Stripe payment) using Google Calendar, Doctoralia, n8n, Stripe, SMS and email. See [automation for clinics](${B}/en/ai-automation/clinics).
- [All work](${B}/en/work)

## Blog (English)

${blogEn.join("\n") || "- No posts yet."}

## Blog (español)

${blogEs.join("\n") || "- Aún no hay artículos."}

## More

- [FAQ (English)](${B}/en/faq) · [Preguntas frecuentes](${B}/faq)
- [About the studio](${B}/en/studio)
- [Contact](${B}/en/contact)
- Profiles: ${SOCIAL_LINKS.filter((s) => s.label !== "WhatsApp").map((s) => s.href).join(" · ")}
- Listings: ${PROFILE_LINKS.map((s) => `${s.label} ${s.href}`).join(" · ")}
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=0, s-maxage=3600",
    },
  });
}
