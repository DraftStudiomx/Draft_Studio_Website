import type { Metadata } from "next";
import LandingPage from "@/components/landing/LandingPage";
import { buildLandingMeta } from "@/lib/seo";
import { AI_WHATSAPP } from "@/content/ai";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return buildLandingMeta(AI_WHATSAPP, locale);
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  return <LandingPage landing={AI_WHATSAPP} locale={locale} />;
}
