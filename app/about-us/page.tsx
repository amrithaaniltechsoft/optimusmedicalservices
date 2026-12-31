import { Suspense } from "react";
import type { Metadata } from "next";
import { DynamicPageHero } from "@/components/global/DynamicPageHero";
import { AboutPillarsSection } from "@/components/about/AboutPillarsSection";
import { HomeAbout } from "@/components/home/HomeAbout";
import { HomeCompanyScale } from "@/components/home/HomeCompanyScale";
import { HomeTrustStrip } from "@/components/home/HomeTrustStrip";
import { HomeContactBanner } from "@/components/home/HomeContactBanner";
import { getPageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return getPageMetadata("about-us");
}

export default function AboutUsPage() {
  return (
    <main className="min-h-screen overflow-x-clip">
      <Suspense
        fallback={
          <section className="min-h-[420px] bg-optimus-navy pb-10 pt-28 sm:min-h-[540px] sm:pb-14 sm:pt-36 lg:min-h-[620px] lg:pb-16 lg:pt-44" />
        }
      >
        <DynamicPageHero pageKey="about-us" />
      </Suspense>
      <Suspense
        fallback={
          <section
            id="about"
            className="min-h-[640px] bg-optimus-paper py-24 sm:py-32"
          />
        }
      >
        <HomeAbout showReadMore={false} />
      </Suspense>
      <Suspense
        fallback={
          <section className="min-h-[320px] bg-optimus-paper py-20 sm:py-28" />
        }
      >
        <AboutPillarsSection />
      </Suspense>
      <Suspense
        fallback={
          <section className="min-h-[640px] bg-optimus-navy py-24 sm:py-32" />
        }
      >
        <HomeCompanyScale />
      </Suspense>
      <Suspense
        fallback={
          <section className="min-h-[560px] bg-optimus-navy py-16 sm:py-20" />
        }
      >
        <HomeTrustStrip />
      </Suspense>
      <Suspense fallback={<section id="contact" className="min-h-[320px] bg-white py-16 sm:py-20" />}>
        <HomeContactBanner />
      </Suspense>
    </main>
  );
}
