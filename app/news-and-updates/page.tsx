import { Suspense } from "react";
import type { Metadata } from "next";
import { DynamicPageHero } from "@/components/global/DynamicPageHero";
import { NewsGridSection } from "@/components/news/NewsGridSection";
import { HomeContactBanner } from "@/components/home/HomeContactBanner";
import { getPageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return getPageMetadata("news-and-updates", {
    title: "News & Updates",
    description:
      "Perspectives on medical claims, insurance investigation, and the evolving healthcare landscape.",
  });
}

export default function NewsAndUpdatesPage() {
  return (
    <main className="min-h-screen overflow-hidden">
      <Suspense
        fallback={
          <section className="min-h-[540px] bg-optimus-navy pb-14 pt-36 sm:min-h-[620px] sm:pb-16 sm:pt-44" />
        }
      >
        <DynamicPageHero
          pageKey="news-and-updates"
          eyebrow="Knowledge and insights"
          title="News & Updates."
          description="Perspectives on medical claims, insurance investigation, and the evolving healthcare landscape."
          image="/hero/news-hero.jpg"
        />
      </Suspense>
      <Suspense
        fallback={<section className="min-h-[520px] bg-white py-20 sm:py-28" />}
      >
        <NewsGridSection />
      </Suspense>
      <Suspense fallback={<section id="contact" className="min-h-[320px] bg-white py-16 sm:py-20" />}>
        <HomeContactBanner />
      </Suspense>
    </main>
  );
}
