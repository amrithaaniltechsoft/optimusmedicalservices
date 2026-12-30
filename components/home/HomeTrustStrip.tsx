import { fetchAdminJson } from "@/lib/admin-api";
import { TrustStrip, type TrustStripData } from "@/components/home/TrustStrip";

interface TrustStripResponse {
  trust_strip?: {
    heading?: string | null;
    image_url?: string | null;
    image_alt?: string | null;
    card_1_title?: string | null;
    card_1_description?: string | null;
    card_2_title?: string | null;
    card_2_description?: string | null;
  } | null;
}

async function getTrustStrip(): Promise<TrustStripData | null> {
  const data = await fetchAdminJson<TrustStripResponse>("/api/trust-strip");
  const strip = data?.trust_strip;

  if (!strip) {
    return null;
  }

  return {
    heading: strip.heading?.trim() || "",
    imageSrc: strip.image_url?.trim() || "",
    imageAlt: strip.image_alt?.trim() || "",
    card1Title: strip.card_1_title?.trim() || "",
    card1Description: strip.card_1_description?.trim() || "",
    card2Title: strip.card_2_title?.trim() || "",
    card2Description: strip.card_2_description?.trim() || "",
  };
}

export async function HomeTrustStrip() {
  const strip = await getTrustStrip();

  if (!strip) {
    return null;
  }

  return <TrustStrip {...strip} />;
}
