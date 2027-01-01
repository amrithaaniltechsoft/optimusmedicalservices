import { cache } from "react";
import { fetchAdminJson } from "@/lib/admin-api";
import { formatShortPhone } from "@/lib/contact-format";

export interface ContactDetailsData {
  eyebrow: string;
  heading: string;
  description: string;
  address: string;
  phone: string;
  phoneHref: string;
  phone2: string;
  phone2Href: string;
  email: string;
  officeImageSrc: string;
  officeImageAlt: string;
}

interface ContactDetailsResponse {
  contact_details?: {
    eyebrow?: string | null;
    heading?: string | null;
    description?: string | null;
    address?: string | null;
    phone?: string | null;
    phone_href?: string | null;
    phone_2?: string | null;
    phone_2_href?: string | null;
    email?: string | null;
    office_image_url?: string | null;
    office_image_alt?: string | null;
  } | null;
}

function normalizePhoneHref(href?: string | null, display?: string | null): string {
  const trimmedHref = href?.trim() || "";
  if (trimmedHref) {
    return trimmedHref;
  }

  const digits = formatShortPhone(display).replace(/[^\d+]/g, "");
  return digits ? `tel:${digits}` : "";
}

export const getContactDetails = cache(
  async (): Promise<ContactDetailsData | null> => {
    const data = await fetchAdminJson<ContactDetailsResponse>(
      "/api/contact-details",
    );
    const details = data?.contact_details;

    if (!details) {
      return null;
    }

    const phone = details.phone?.trim() || "";
    const phone2 = details.phone_2?.trim() || "";

    return {
      eyebrow: details.eyebrow?.trim() || "",
      heading: details.heading?.trim() || "",
      description: details.description?.trim() || "",
      address: details.address?.trim() || "",
      phone,
      phoneHref: normalizePhoneHref(details.phone_href, phone),
      phone2,
      phone2Href: normalizePhoneHref(details.phone_2_href, phone2),
      email: details.email?.trim() || "",
      officeImageSrc: details.office_image_url?.trim() || "",
      officeImageAlt: details.office_image_alt?.trim() || "",
    };
  },
);

export { formatShortPhone } from "@/lib/contact-format";
