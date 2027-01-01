import { Suspense } from "react";
import type { Metadata } from "next";
import { DynamicPageHero } from "@/components/global/DynamicPageHero";
import { ClientLogosSection } from "@/components/reviews/ClientLogosSection";
import { CustomerReviewsSection } from "@/components/reviews/CustomerReviewsSection";
import { HomeContactBanner } from "@/components/home/HomeContactBanner";
import { getPageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return getPageMetadata("customer-reviews");
}

export default function ClientsPage() {
  return (
    <main className="min-h-screen overflow-x-clip">
      <Suspense
        fallback={
          <section className="min-h-[420px] bg-optimus-navy pb-10 pt-28 sm:min-h-[540px] sm:pb-14 sm:pt-36 lg:min-h-[620px] lg:pb-16 lg:pt-44" />
        }
      >
        <DynamicPageHero pageKey="customer-reviews" />
      </Suspense>
      <Suspense fallback={null}>
        <ClientLogosSection />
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
