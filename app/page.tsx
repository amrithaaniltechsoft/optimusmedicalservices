import { Suspense } from "react";
import type { Metadata } from "next";
import { HomeHero } from "@/components/home/HomeHero";
import { HomeAbout } from "@/components/home/HomeAbout";
import { HomeServices } from "@/components/home/HomeServices";
import { HomeCompanyScale } from "@/components/home/HomeCompanyScale";
import { HomeTrustStrip } from "@/components/home/HomeTrustStrip";
import { HomeReviews } from "@/components/home/HomeReviews";
import { HomeNews } from "@/components/home/HomeNews";
import { HomeContactBanner } from "@/components/home/HomeContactBanner";
import { getPageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return getPageMetadata("home", {
    title: {
      absolute: "Optimus Medical Services | Claims Verification & Investigation",
    },
    description:
      "Established in 2016, Optimus Medical Services specializes in health insurance medical claim investigations, claims verification and investigation services.",
  });
}

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden">
      <Suspense
        fallback={
          <section
            id="home"
            className="relative min-h-screen overflow-hidden bg-optimus-navy"
          />
        }
      >
        <HomeHero />
      </Suspense>
      <Suspense
        fallback={
          <section
            id="about"
            className="min-h-[640px] bg-optimus-paper py-24 sm:py-32"
          />
        }
      >
        <HomeAbout />
      </Suspense>
      <Suspense
        fallback={
          <section id="services" className="min-h-[520px] bg-white py-24 sm:py-32" />
        }
      >
        <HomeServices />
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
      <Suspense
        fallback={
          <section id="reviews" className="min-h-[520px] bg-optimus-paper py-24 sm:py-32" />
        }
      >
        <HomeReviews />
      </Suspense>
      <Suspense
        fallback={
          <section id="news" className="min-h-[520px] bg-white py-24 sm:py-32" />
        }
      >
        <HomeNews />
      </Suspense>
      <Suspense fallback={<section id="contact" className="min-h-[320px] bg-white py-16 sm:py-20" />}>
        <HomeContactBanner />
      </Suspense>
    </main>
  );
}
