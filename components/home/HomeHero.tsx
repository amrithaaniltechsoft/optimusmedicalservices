import { fetchAdminJson } from "@/lib/admin-api";
import { DEFAULT_HERO_DATA, Hero, type HeroProps } from "@/components/home/Hero";

interface HomeBannerResponse {
  banner?: {
    kicker?: string | null;
    heading?: string | null;
    description?: string | null;
    alt_text?: string | null;
    image_url?: string | null;
  } | null;
}

async function getHomeBanner(): Promise<Required<HeroProps>> {
  const data = await fetchAdminJson<HomeBannerResponse>("/api/home-banner");
  const banner = data?.banner;

  if (!banner) {
    return DEFAULT_HERO_DATA;
  }

  return {
    imageSrc: banner.image_url?.trim() || DEFAULT_HERO_DATA.imageSrc,
    imageAlt: banner.alt_text?.trim() || DEFAULT_HERO_DATA.imageAlt,
    kicker: banner.kicker?.trim() || DEFAULT_HERO_DATA.kicker,
    heading: banner.heading?.trim() || DEFAULT_HERO_DATA.heading,
    description: banner.description?.trim() || DEFAULT_HERO_DATA.description,
  };
}

export async function HomeHero() {
  const banner = await getHomeBanner();

  return <Hero {...banner} />;
}
