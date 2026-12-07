import type { Metadata } from "next";
import { permanentRedirect } from "next/navigation";
import LandingPage from "@/components/landing/LandingPage";
import { buildLandingMeta } from "@/lib/seo";
import { MARKET_MEXICO } from "@/content/markets";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return buildLandingMeta(MARKET_MEXICO, locale);
}

/* Spanish-only page. In English, its counterpart is /en/nearshore. */
export default async function Page({ params }: Props) {
  const { locale } = await params;
  if (locale !== "es") permanentRedirect("/en/nearshore");
  return <LandingPage landing={MARKET_MEXICO} locale={locale} />;
}
