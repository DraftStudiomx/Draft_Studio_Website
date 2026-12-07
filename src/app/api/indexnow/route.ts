import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { parseBody } from "next-sanity/webhook";
import { submitIndexNow } from "@/lib/indexnow";

/*
  Sanity webhook → refresh the affected pages and notify IndexNow (Bing).
  Configure in sanity.io/manage → API → Webhooks:
    URL:        https://draftstudio.mx/api/indexnow
    Trigger:    Create, Update  ·  Filter: _type in ["post", "project"]
    Projection: { _type, "slug": slug.current }
    Secret:     same value as the SANITY_WEBHOOK_SECRET env var in Vercel
*/

export const dynamic = "force-dynamic";

const BASE = "https://draftstudio.mx";

type Payload = { _type?: string; slug?: string };

export async function POST(req: NextRequest) {
  const secret = process.env.SANITY_WEBHOOK_SECRET;
  if (!secret) return NextResponse.json({ error: "not configured" }, { status: 503 });

  const { isValidSignature, body } = await parseBody<Payload>(req, secret, true);
  if (!isValidSignature) return NextResponse.json({ error: "invalid signature" }, { status: 401 });
  if (!body?._type || !body.slug) return NextResponse.json({ ok: true, skipped: true });

  const urls: string[] = [];
  if (body._type === "post") {
    revalidatePath("/[locale]/blog", "page");
    revalidatePath("/[locale]/blog/[slug]", "page");
    urls.push(`${BASE}/blog`, `${BASE}/en/blog`, `${BASE}/blog/${body.slug}`, `${BASE}/en/blog/${body.slug}`);
  } else if (body._type === "project") {
    revalidatePath("/[locale]/work", "page");
    revalidatePath("/[locale]/work/[slug]", "page");
    urls.push(`${BASE}/work`, `${BASE}/en/work`, `${BASE}/work/${body.slug}`, `${BASE}/en/work/${body.slug}`);
  } else {
    return NextResponse.json({ ok: true, skipped: true });
  }
  revalidatePath("/sitemap.xml");
  revalidatePath("/llms.txt");

  let status = 0;
  try {
    status = await submitIndexNow(urls);
  } catch {
    status = -1;
  }
  return NextResponse.json({ ok: true, revalidated: true, indexnow: status, urls });
}
