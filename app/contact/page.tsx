import { Suspense } from "react";
import type { Metadata } from "next";
import { DynamicPageHero } from "@/components/global/DynamicPageHero";
import { ContactDetailsSection } from "@/components/contact/ContactDetailsSection";
import { getPageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return getPageMetadata("contact");
}

export default function ContactPage() {
  return (
    <main className="min-h-screen overflow-x-clip">
      <Suspense
        fallback={
          <section className="min-h-[420px] bg-optimus-navy pb-10 pt-28 sm:min-h-[540px] sm:pb-14 sm:pt-36 lg:min-h-[620px] lg:pb-16 lg:pt-44" />
        }
      >
        <DynamicPageHero pageKey="contact" />
      </Suspense>
      <Suspense
        fallback={
          <section className="min-h-[520px] bg-optimus-paper py-20 sm:py-28" />
        }
      >
        <ContactDetailsSection />
      </Suspense>
    </main>
  );
}
