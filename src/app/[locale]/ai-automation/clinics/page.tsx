import type { Metadata } from "next";
import LandingPage from "@/components/landing/LandingPage";
import { buildLandingMeta } from "@/lib/seo";
import { AI_CLINICS } from "@/content/ai";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return buildLandingMeta(AI_CLINICS, locale);
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  return <LandingPage landing={AI_CLINICS} locale={locale} />;
}
