import type { Metadata } from "next";
import LandingPage from "@/components/landing/LandingPage";
import { buildLandingMeta } from "@/lib/seo";
import { SVC_DEVELOPMENT } from "@/content/service-pages";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return buildLandingMeta(SVC_DEVELOPMENT, locale);
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  return <LandingPage landing={SVC_DEVELOPMENT} locale={locale} />;
}
