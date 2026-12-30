import { fetchAdminJson } from "@/lib/admin-api";
import {
  AboutPillars,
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

  return (data?.pillars ?? [])
    .filter((item) => item?.title?.trim())
    .map((item) => ({
      title: item.title!.trim(),
      description: item.description?.trim() || "",
    }));
}

export async function AboutPillarsSection() {
  const pillars = await getAboutPillars();

  if (pillars.length === 0) {
    return null;
  }

  return <AboutPillars pillars={pillars} />;
}
