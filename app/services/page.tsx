import { Suspense } from "react";
import type { Metadata } from "next";
import { DynamicPageHero } from "@/components/global/DynamicPageHero";
import { ServicesListSection } from "@/components/services/ServicesListSection";
import { HomeContactBanner } from "@/components/home/HomeContactBanner";
import { getPageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return getPageMetadata("services", {
    title: "Services",
    description:
      "Comprehensive health insurance medical claim investigation and verification services across India.",
  });
}

export default function ServicesPage() {
  return (
    <main className="min-h-screen overflow-hidden">
      <Suspense
        fallback={
          <section className="min-h-[540px] bg-optimus-navy pb-14 pt-36 sm:min-h-[620px] sm:pb-16 sm:pt-44" />
        }
      >
        <DynamicPageHero
          pageKey="services"
          eyebrow="Our expertise"
          title="Precision in every claim. Confidence in every decision."
          description="Thorough medical claim investigation and verification solutions tailored for insurers, TPAs, and corporate health plans."
          image="/hero/services-hero.jpg"
        />
      </Suspense>
      <Suspense
        fallback={<section className="min-h-[520px] bg-white py-20 sm:py-28" />}
      >
        <ServicesListSection />
      </Suspense>
      <Suspense fallback={<section id="contact" className="min-h-[320px] bg-white py-16 sm:py-20" />}>
        <HomeContactBanner />
      </Suspense>
    </main>
  );
}
