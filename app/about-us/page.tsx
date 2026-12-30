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
  return getPageMetadata("about-us", {
    title: "About Us",
    description:
      "Established in 2016, Optimus Medical Services specializes in health insurance medical claim investigations across 16+ states in India.",
  });
}

export default function AboutUsPage() {
  return (
    <main className="min-h-screen overflow-hidden">
      <Suspense
        fallback={
          <section className="min-h-[540px] bg-optimus-navy pb-14 pt-36 sm:min-h-[620px] sm:pb-16 sm:pt-44" />
        }
      >
        <DynamicPageHero
          pageKey="about-us"
          eyebrow="The Optimus story"
          title="Investigating. Protecting. Delivering Truth."
          description="Established in 2016 in Kerala, Optimus Medical Services has grown into a trusted partner for health insurance medical claim investigations and verification across India."
          image="/hero/about-hero.jpg"
        />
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
