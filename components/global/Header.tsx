import { Suspense } from "react";
import { getContactDetails } from "@/lib/contact";
import { getServicesList } from "@/lib/services";
import { HeaderNav } from "@/components/global/HeaderNav";

async function HeaderWithContact() {
  const [details, services] = await Promise.all([
    getContactDetails(),
    getServicesList(),
  ]);

  return (
    <HeaderNav
      phone={details?.phone}
      phoneHref={details?.phoneHref}
      services={services.map((service) => ({
        label: service.title,
        href: `/services/${service.slug}`,
      }))}
    />
  );
}

export function Header() {
  return (
    <Suspense fallback={<HeaderNav />}>
      <HeaderWithContact />
    </Suspense>
  );
}
