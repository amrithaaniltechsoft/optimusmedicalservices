import { Suspense } from "react";
import { cacheLife } from "next/cache";
import { getContactDetails } from "@/lib/contact";
import { FooterContent } from "@/components/global/FooterContent";

async function getCurrentYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

async function FooterWithContact() {
  const [details, year] = await Promise.all([
    getContactDetails(),
    getCurrentYear(),
  ]);

  return (
    <FooterContent
      phone={details.phone}
      phoneHref={details.phoneHref}
      email={details.email}
      address={details.address}
      year={year}
    />
  );
}

export function Footer() {
  return (
    <Suspense fallback={<FooterContent />}>
      <FooterWithContact />
    </Suspense>
  );
}
