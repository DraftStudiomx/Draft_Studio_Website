import type { Metadata } from "next";
import LandingPage from "@/components/landing/LandingPage";
import { buildLandingMeta } from "@/lib/seo";
import { SVC_ECOMMERCE } from "@/content/service-pages";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return buildLandingMeta(SVC_ECOMMERCE, locale);
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  return <LandingPage landing={SVC_ECOMMERCE} locale={locale} />;
}
