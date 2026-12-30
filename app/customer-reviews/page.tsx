import { Suspense } from "react";
import type { Metadata } from "next";
import { DynamicPageHero } from "@/components/global/DynamicPageHero";
import { CustomerReviewsSection } from "@/components/reviews/CustomerReviewsSection";
import { HomeContactBanner } from "@/components/home/HomeContactBanner";
import { getPageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return getPageMetadata("customer-reviews", {
    title: "Customer Reviews",
    description:
      "Hear from insurance partners and TPAs who trust Optimus Medical Services for medical claims verification.",
  });
}

export default function CustomerReviewsPage() {
  return (
    <main className="min-h-screen overflow-hidden">
      <Suspense
        fallback={
          <section className="min-h-[540px] bg-optimus-navy pb-14 pt-36 sm:min-h-[620px] sm:pb-16 sm:pt-44" />
        }
      >
        <DynamicPageHero
          pageKey="customer-reviews"
          eyebrow="Client experiences"
          title="Hear from those who trust us."
          description="Discover how Optimus Medical Insurance Investigation Services has delivered reliability, accuracy, and peace of mind to our valued clients."
          image="/hero/reviews-hero.jpg"
        />
      </Suspense>
      <Suspense
        fallback={
          <section className="min-h-[520px] bg-optimus-paper py-20 sm:py-28" />
        }
      >
        <CustomerReviewsSection />
      </Suspense>
      <Suspense fallback={<section id="contact" className="min-h-[320px] bg-white py-16 sm:py-20" />}>
        <HomeContactBanner />
      </Suspense>
    </main>
  );
}
