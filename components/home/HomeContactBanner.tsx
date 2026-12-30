import { fetchAdminJson } from "@/lib/admin-api";
import {
  ContactBanner,
  DEFAULT_CONTACT_BANNER_DATA,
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

async function getContactBanner(): Promise<ContactBannerData> {
  const data =
    await fetchAdminJson<ContactBannerResponse>("/api/contact-banner");
  const banner = data?.contact_banner;

  if (!banner) {
    return DEFAULT_CONTACT_BANNER_DATA;
  }

  return {
    eyebrow: banner.eyebrow?.trim() || DEFAULT_CONTACT_BANNER_DATA.eyebrow,
    heading: banner.heading?.trim() || DEFAULT_CONTACT_BANNER_DATA.heading,
    description:
      banner.description?.trim() || DEFAULT_CONTACT_BANNER_DATA.description,
    buttonLabel:
      banner.button_label?.trim() || DEFAULT_CONTACT_BANNER_DATA.buttonLabel,
    buttonHref:
      banner.button_href?.trim() || DEFAULT_CONTACT_BANNER_DATA.buttonHref,
    imageSrc: banner.image_url?.trim() || DEFAULT_CONTACT_BANNER_DATA.imageSrc,
    imageAlt: banner.image_alt?.trim() || DEFAULT_CONTACT_BANNER_DATA.imageAlt,
  };
}

export async function HomeContactBanner() {
  const banner = await getContactBanner();

  return <ContactBanner {...banner} />;
}
