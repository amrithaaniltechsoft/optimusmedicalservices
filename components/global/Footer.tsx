import { Suspense } from "react";
import { cacheLife } from "next/cache";
import { getContactDetails } from "@/lib/contact";
import { getServicesList } from "@/lib/services";
import { FooterContent } from "@/components/global/FooterContent";

async function getCurrentYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

async function FooterWithContact() {
  const [details, services, year] = await Promise.all([
    getContactDetails(),
    getServicesList(),
    getCurrentYear(),
  ]);

  return (
    <FooterContent
      phone={details?.phone}
      phoneHref={details?.phoneHref}
      phone2={details?.phone2}
      phone2Href={details?.phone2Href}
      email={details?.email}
      address={details?.address}
      services={services.map((service) => ({
        label: service.title,
        href: `/services/${service.slug}`,
      }))}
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
