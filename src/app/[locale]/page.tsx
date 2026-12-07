import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import Marquee from "@/components/home/Marquee";
import Philosophy from "@/components/home/Philosophy";
import WorkPreview from "@/components/home/WorkPreview";
import Process from "@/components/home/Process";
import CTA from "@/components/home/CTA";
import HomeFAQ from "@/components/home/HomeFAQ";
import Footer from "@/components/layout/Footer";
import { buildPageMeta } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return buildPageMeta("home", locale);
}

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <>
      <main>
        <Hero />
        <Marquee />
        <Philosophy />
        <WorkPreview />
        <Process />
        <HomeFAQ locale={locale} />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
