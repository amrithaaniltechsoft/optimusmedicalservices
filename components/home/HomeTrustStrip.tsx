import { fetchAdminJson } from "@/lib/admin-api";
import {
  DEFAULT_TRUST_STRIP_DATA,
  TrustStrip,
  type TrustStripData,
} from "@/components/home/TrustStrip";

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

async function getTrustStrip(): Promise<TrustStripData> {
  const data = await fetchAdminJson<TrustStripResponse>("/api/trust-strip");
  const strip = data?.trust_strip;

  if (!strip) {
    return DEFAULT_TRUST_STRIP_DATA;
  }

  return {
    heading: strip.heading?.trim() || DEFAULT_TRUST_STRIP_DATA.heading,
    imageSrc: strip.image_url?.trim() || DEFAULT_TRUST_STRIP_DATA.imageSrc,
    imageAlt: strip.image_alt?.trim() || DEFAULT_TRUST_STRIP_DATA.imageAlt,
    card1Title:
      strip.card_1_title?.trim() || DEFAULT_TRUST_STRIP_DATA.card1Title,
    card1Description:
      strip.card_1_description?.trim() ||
      DEFAULT_TRUST_STRIP_DATA.card1Description,
    card2Title:
      strip.card_2_title?.trim() || DEFAULT_TRUST_STRIP_DATA.card2Title,
    card2Description:
      strip.card_2_description?.trim() ||
      DEFAULT_TRUST_STRIP_DATA.card2Description,
  };
}

export async function HomeTrustStrip() {
  const strip = await getTrustStrip();

  return <TrustStrip {...strip} />;
}
