import type { Metadata } from "next";
import { permanentRedirect } from "next/navigation";
import LandingPage from "@/components/landing/LandingPage";
import { buildLandingMeta } from "@/lib/seo";
import { MARKET_NEARSHORE } from "@/content/markets";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return buildLandingMeta(MARKET_NEARSHORE, locale);
}

/* English-only page. In Spanish, its counterpart is /diseno-web-mexico. */
export default async function Page({ params }: Props) {
  const { locale } = await params;
  if (locale !== "en") permanentRedirect("/diseno-web-mexico");
  return <LandingPage landing={MARKET_NEARSHORE} locale={locale} />;
}
