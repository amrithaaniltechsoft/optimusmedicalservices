import { Suspense } from "react";
import { getContactDetails } from "@/lib/contact";
import { HeaderNav } from "@/components/global/HeaderNav";

async function HeaderWithContact() {
  const details = await getContactDetails();

  return (
    <HeaderNav
      phone={details?.phone}
      phoneHref={details?.phoneHref}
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
