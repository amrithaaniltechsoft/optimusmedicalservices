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

export const DEFAULT_CONTACT_DETAILS: ContactDetailsData = {
  eyebrow: "Contact details",
  heading: "Reach our team directly",
  description:
    "Available 24/7 for health insurance claims investigation and verification enquiries across India.",
  address:
    "X7GX+487, Jawahar Nagar, Kadavanthra, Kochi, Ernakulam, Kerala 682020",
  phone: "075599 04333 (Available 24/7)",
  phoneHref: "tel:07559904333",
  email: "info@optimusmedicalservices.com",
  officeImageSrc: "/contact/contact-office.jpg",
  officeImageAlt: "Optimus Medical Services Kochi office",
};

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

export const getContactDetails = cache(async (): Promise<ContactDetailsData> => {
  const data = await fetchAdminJson<ContactDetailsResponse>(
    "/api/contact-details",
  );
  const details = data?.contact_details;

  if (!details) {
    return DEFAULT_CONTACT_DETAILS;
  }

  return {
    eyebrow: details.eyebrow?.trim() || DEFAULT_CONTACT_DETAILS.eyebrow,
    heading: details.heading?.trim() || DEFAULT_CONTACT_DETAILS.heading,
    description:
      details.description?.trim() || DEFAULT_CONTACT_DETAILS.description,
    address: details.address?.trim() || DEFAULT_CONTACT_DETAILS.address,
    phone: details.phone?.trim() || DEFAULT_CONTACT_DETAILS.phone,
    phoneHref:
      details.phone_href?.trim() || DEFAULT_CONTACT_DETAILS.phoneHref,
    email: details.email?.trim() || DEFAULT_CONTACT_DETAILS.email,
    officeImageSrc:
      details.office_image_url?.trim() ||
      DEFAULT_CONTACT_DETAILS.officeImageSrc,
    officeImageAlt:
      details.office_image_alt?.trim() ||
      DEFAULT_CONTACT_DETAILS.officeImageAlt,
  };
});

export function formatShortPhone(phone: string): string {
  return phone.replace(/\s*\(.*?\)\s*$/, "").trim() || phone;
}
