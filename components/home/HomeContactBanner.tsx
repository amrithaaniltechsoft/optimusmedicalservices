import { fetchAdminJson } from "@/lib/admin-api";
import {
  ContactBanner,
  type ContactBannerData,
} from "@/components/home/ContactBanner";

interface ContactBannerResponse {
  contact_banner?: {
    eyebrow?: string | null;
    heading?: string | null;
    description?: string | null;
    button_label?: string | null;
    button_href?: string | null;
    image_url?: string | null;
    image_alt?: string | null;
  } | null;
}

async function getContactBanner(): Promise<ContactBannerData | null> {
  const data =
    await fetchAdminJson<ContactBannerResponse>("/api/contact-banner");
  const banner = data?.contact_banner;

  if (!banner) {
    return null;
  }

  return {
    eyebrow: banner.eyebrow?.trim() || "",
    heading: banner.heading?.trim() || "",
    description: banner.description?.trim() || "",
    buttonLabel: banner.button_label?.trim() || "",
    buttonHref: banner.button_href?.trim() || "",
    imageSrc: banner.image_url?.trim() || "",
    imageAlt: banner.image_alt?.trim() || "",
  };
}

export async function HomeContactBanner() {
  const banner = await getContactBanner();

  if (!banner) {
    return null;
  }

  return <ContactBanner {...banner} />;
}
