import type { ReactNode } from "react";
import { fetchAdminJson } from "@/lib/admin-api";
import { PageHero } from "@/components/global/PageHero";

interface PageHeroResponse {
  hero?: {
    eyebrow?: string | null;
    title?: string | null;
    description?: string | null;
    image_url?: string | null;
  } | null;
}

export async function DynamicPageHero({
  pageKey,
  rightSlot,
}: {
  pageKey: string;
  rightSlot?: ReactNode;
}) {
  const data = await fetchAdminJson<PageHeroResponse>(
    `/api/page-heroes/${encodeURIComponent(pageKey)}`,
  );
  const hero = data?.hero;

  if (!hero) {
    return null;
  }

  return (
    <PageHero
      eyebrow={hero.eyebrow?.trim() || ""}
      title={hero.title?.trim() || ""}
      description={hero.description?.trim() || ""}
      image={hero.image_url?.trim() || undefined}
      rightSlot={rightSlot}
    />
  );
}
