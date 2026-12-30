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
  eyebrow,
  title,
  description,
  image,
  rightSlot,
}: {
  pageKey: string;
  eyebrow: string;
  title: string;
  description: string;
  image?: string;
  rightSlot?: ReactNode;
}) {
  const data = await fetchAdminJson<PageHeroResponse>(
    `/api/page-heroes/${encodeURIComponent(pageKey)}`,
  );
  const hero = data?.hero;

  return (
    <PageHero
      eyebrow={hero?.eyebrow?.trim() || eyebrow}
      title={hero?.title?.trim() || title}
      description={hero?.description?.trim() || description}
      image={hero?.image_url?.trim() || image}
      rightSlot={rightSlot}
    />
  );
}
