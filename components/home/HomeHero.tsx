import { fetchAdminJson } from "@/lib/admin-api";
import { Hero, type HeroProps } from "@/components/home/Hero";

interface HomeBannerResponse {
  banner?: {
    kicker?: string | null;
    heading?: string | null;
    description?: string | null;
    alt_text?: string | null;
    image_url?: string | null;
  } | null;
}

async function getHomeBanner(): Promise<HeroProps | null> {
  const data = await fetchAdminJson<HomeBannerResponse>("/api/home-banner");
  const banner = data?.banner;

  if (!banner) {
    return null;
  }

  return {
    imageSrc: banner.image_url?.trim() || "",
    imageAlt: banner.alt_text?.trim() || "",
    kicker: banner.kicker?.trim() || "",
    heading: banner.heading?.trim() || "",
    description: banner.description?.trim() || "",
  };
}

export async function HomeHero() {
  const banner = await getHomeBanner();

  if (!banner) {
    return null;
  }

  return <Hero {...banner} />;
}
