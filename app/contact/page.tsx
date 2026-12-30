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
    <main className="min-h-screen overflow-hidden">
      <Suspense
        fallback={
          <section className="min-h-[540px] bg-optimus-navy pb-14 pt-36 sm:min-h-[620px] sm:pb-16 sm:pt-44" />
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
