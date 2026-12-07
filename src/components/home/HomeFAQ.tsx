import FaqList, { type FaqEntry } from "@/components/landing/FaqList";
import JsonLd from "@/components/seo/JsonLd";
import { SEO } from "@/lib/seo";

/* Home FAQ — no prices, "estudio" in copy. Answers also feed the FAQPage schema. */
const FAQ: Record<"es" | "en", { label: string; count: string; title: string; items: FaqEntry[] }> = {
  es: {
    label: "/ 06  Preguntas frecuentes",
    count: "[ 08 preguntas ]",
    title: "Lo que nos preguntan antes de empezar",
    items: [
      {
        q: "¿Qué hace Draft Studio?",
        a: "Somos un estudio digital en México. Diseñamos y desarrollamos sitios web a medida y e-commerce, hacemos SEO, automatizamos procesos con IA y auditamos sitios existentes, para negocios en México, USA y otros países.",
      },
      {
        q: "¿Cuánto cuesta un sitio web?",
        a: "Cada proyecto se cotiza a medida, porque depende del alcance: páginas, funciones, contenido e integraciones. Después de una llamada de diagnóstico te enviamos una propuesta con alcance, tiempos e inversión, sin sorpresas.",
      },
      {
        q: "¿Cuánto tarda un proyecto?",
        a: "Depende del alcance. En la propuesta definimos un calendario con fechas de entrega por etapa, y te mantenemos al tanto del avance en cada una.",
      },
      {
        q: "¿Trabajan con clientes fuera de México?",
        a: "Sí. Trabajamos con clientes en México, Estados Unidos y otros países, en español o inglés, en horario del centro (el mismo de Texas y Chicago). Todo el proceso puede hacerse por videollamada.",
      },
      {
        q: "¿Podré editar mi sitio yo mismo?",
        a: "Sí. Conectamos tu sitio a un CMS para que tú o tu equipo cambien textos, imágenes y proyectos sin tocar código.",
      },
      {
        q: "¿Qué pasa después del lanzamiento?",
        a: "Te entregamos el sitio funcionando y te enseñamos a usarlo. Si lo prefieres, nos quedamos con el mantenimiento: hosting, actualizaciones, monitoreo y mejoras continuas.",
      },
      {
        q: "Ya tengo sitio web. ¿Pueden mejorarlo?",
        a: "Sí. Empezamos con una auditoría de SEO, velocidad, diseño, mensaje y conversión, y te decimos qué arreglar primero y si conviene optimizar o reconstruir.",
        link: { label: "Auditoría y consultoría", href: "/services/website-audit" },
      },
      {
        q: "¿Qué pueden automatizar con IA?",
        a: "Tareas que se repiten todos los días: reservas y confirmaciones de citas, respuestas en WhatsApp, contenido para redes y procesos internos, conectados a las herramientas que ya usas.",
        link: { label: "Automatización con IA", href: "/ai-automation" },
      },
    ],
  },
  en: {
    label: "/ 06  FAQ",
    count: "[ 08 questions ]",
    title: "What clients ask before we start",
    items: [
      {
        q: "What does Draft Studio do?",
        a: "We're a digital studio based in Mexico. We design and build custom websites and e-commerce, do SEO, automate workflows with AI and audit existing sites, for businesses in the US, Mexico and beyond.",
      },
      {
        q: "How much does a website cost?",
        a: "Every project is quoted to fit its scope: pages, features, content and integrations. After a discovery call we send a proposal with scope, timeline and investment. No surprises.",
      },
      {
        q: "How long does a project take?",
        a: "It depends on the scope. The proposal includes a schedule with delivery dates for each stage, and we keep you posted on progress along the way.",
      },
      {
        q: "Do you work with US clients?",
        a: "Yes. We work with clients in the US, Mexico and other countries, in English or Spanish, on Central Time (same as Texas and Chicago). The whole process can run over video calls.",
        link: { label: "Nearshore web development", href: "/nearshore" },
      },
      {
        q: "Will I be able to edit my site myself?",
        a: "Yes. We connect your site to a CMS so you or your team can update copy, images and projects without touching code.",
      },
      {
        q: "What happens after launch?",
        a: "You get the site working and we show you how to use it. If you prefer, we stay on for maintenance: hosting, updates, monitoring and ongoing improvements.",
      },
      {
        q: "I already have a website. Can you improve it?",
        a: "Yes. We start with an audit of SEO, speed, design, messaging and conversion, and tell you what to fix first and whether to optimize or rebuild.",
        link: { label: "Website audit & consulting", href: "/services/website-audit" },
      },
      {
        q: "What can you automate with AI?",
        a: "Tasks your team repeats every day: appointment bookings and confirmations, WhatsApp replies, social media content and internal workflows, connected to the tools you already use.",
        link: { label: "AI automation", href: "/ai-automation" },
      },
    ],
  },
};

export default function HomeFAQ({ locale }: { locale: string }) {
  const isEn = locale === "en";
  const c = FAQ[isEn ? "en" : "es"];
  const prefix = isEn ? "/en" : "";
  const items = c.items.map((f) => (f.link ? { ...f, link: { ...f.link, href: `${prefix}${f.link.href}` } } : f));

  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${SEO.baseUrl}${prefix}/#faq`,
    inLanguage: isEn ? "en" : "es-MX",
    mainEntity: c.items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <section aria-label={c.title} style={{ background: "var(--ds-paper)", padding: "clamp(40px,6vh,72px) var(--gutter) clamp(90px,12vh,140px)" }}>
      <JsonLd data={schema} />
      <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: "20px", marginBottom: "clamp(30px,4vh,44px)" }}>
        <span style={{ display: "flex", alignItems: "center", gap: "10px", fontFamily: "var(--font-mono)", fontSize: "12px", letterSpacing: ".14em", textTransform: "uppercase", color: "var(--ds-graphite)" }}>
          <span style={{ width: "26px", height: "1px", background: "var(--ds-graphite)", display: "inline-block" }} />
          {c.label}
        </span>
        <span style={{ fontFamily: "var(--font-mono)", fontSize: "12px", letterSpacing: ".1em", color: "var(--ds-graph-300)" }}>{c.count}</span>
      </div>
      <div className="hfaq-grid">
        <h2 style={{ fontWeight: 600, fontSize: "clamp(36px,4.6vw,68px)", letterSpacing: "-0.045em", lineHeight: 1, maxWidth: "12ch" }}>{c.title}</h2>
        <FaqList items={items} />
      </div>
      <style>{`
        .hfaq-grid { display: grid; grid-template-columns: minmax(0,.4fr) minmax(0,.6fr); gap: clamp(28px,5vw,96px); align-items: start; }
        @media (max-width: 900px) { .hfaq-grid { grid-template-columns: 1fr; } }
      `}</style>
    </section>
  );
}
