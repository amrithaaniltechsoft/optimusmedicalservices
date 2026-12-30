import { cache } from "react";
import { fetchAdminJson } from "@/lib/admin-api";

export interface ContactDetailsData {
  eyebrow: string;
  heading: string;
  description: string;
  address: string;
  phone: string;
  phoneHref: string;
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
    email?: string | null;
    office_image_url?: string | null;
    office_image_alt?: string | null;
  } | null;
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

    return {
      eyebrow: details.eyebrow?.trim() || "",
      heading: details.heading?.trim() || "",
      description: details.description?.trim() || "",
      address: details.address?.trim() || "",
      phone: details.phone?.trim() || "",
      phoneHref: details.phone_href?.trim() || "",
      email: details.email?.trim() || "",
      officeImageSrc: details.office_image_url?.trim() || "",
      officeImageAlt: details.office_image_alt?.trim() || "",
    };
  },
);

export function formatShortPhone(phone?: string | null): string {
  if (!phone) {
    return "";
  }

  return phone.replace(/\s*\(.*?\)\s*$/, "").trim() || phone;
}
