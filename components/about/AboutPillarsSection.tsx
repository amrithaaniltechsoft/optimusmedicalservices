import { fetchAdminJson } from "@/lib/admin-api";
import {
  AboutPillars,
  DEFAULT_ABOUT_PILLARS,
  type AboutPillarItem,
} from "@/components/about/AboutPillars";

interface AboutPillarsResponse {
  pillars?: Array<{
    title?: string | null;
    description?: string | null;
  }> | null;
}

async function getAboutPillars(): Promise<AboutPillarItem[]> {
  const data = await fetchAdminJson<AboutPillarsResponse>("/api/about-pillars");

  const pillars: AboutPillarItem[] = (data?.pillars ?? [])
    .filter((item) => item?.title?.trim())
    .map((item) => ({
      title: item.title!.trim(),
      description: item.description?.trim() || "",
    }));

  return pillars.length > 0 ? pillars : DEFAULT_ABOUT_PILLARS;
}

export async function AboutPillarsSection() {
  const pillars = await getAboutPillars();

  return <AboutPillars pillars={pillars} />;
}
