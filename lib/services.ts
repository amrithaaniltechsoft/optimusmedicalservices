import { cache } from "react";
import { fetchAdminJson } from "@/lib/admin-api";

export interface ServiceRecord {
  slug: string;
  number: string;
  title: string;
  shortDescription: string;
  overviewHeading: string;
  overview: string;
  image: string;
  highlightsHeading: string;
  highlights: string[];
  processHeading: string;
  process: { step: string; detail: string }[];
  metaTitle?: string | null;
  metaDescription?: string | null;
  metaKeywords?: string | null;
}

interface ApiService {
  id?: number;
  number?: string | null;
  slug?: string | null;
  title?: string | null;
  short_description?: string | null;
  overview_heading?: string | null;
  overview?: string | null;
  image_url?: string | null;
  highlights_heading?: string | null;
  highlights?: string[] | null;
  process_heading?: string | null;
  process?: Array<{ step?: string | null; detail?: string | null }> | null;
  meta_title?: string | null;
  meta_description?: string | null;
  meta_keywords?: string | null;
}

interface ServicesListResponse {
  services?: ApiService[] | null;
}

interface ServiceDetailResponse {
  service?: ApiService | null;
  related?: ApiService[] | null;
}

function mapApiService(item: ApiService, index: number): ServiceRecord | null {
  const slug = item.slug?.trim();
  const title = item.title?.trim();
  if (!slug || !title) {
    return null;
  }

  const number =
    item.number?.trim() || String(index + 1).padStart(2, "0");

  return {
    slug,
    number,
    title,
    shortDescription: item.short_description?.trim() || "",
    overviewHeading:
      item.overview_heading?.trim() || `How we verify ${title}`,
    overview: item.overview?.trim() || "",
    image: item.image_url?.trim() || "",
    highlightsHeading:
      item.highlights_heading?.trim() || "What we audit & validate",
    highlights: (item.highlights ?? []).map((h) => h.trim()).filter(Boolean),
    processHeading:
      item.process_heading?.trim() || "Step-by-step investigation process",
    process: (item.process ?? [])
      .filter((p) => p?.step?.trim())
      .map((p) => ({
        step: p.step!.trim(),
        detail: p.detail?.trim() || "",
      })),
    metaTitle: item.meta_title?.trim() || null,
    metaDescription: item.meta_description?.trim() || null,
    metaKeywords: item.meta_keywords?.trim() || null,
  };
}

export const getServicesList = cache(async (): Promise<ServiceRecord[]> => {
  const data = await fetchAdminJson<ServicesListResponse>("/api/services");
  if (!data?.services) {
    return [];
  }

  return data.services
    .map((item, idx) => mapApiService(item, idx))
    .filter((item): item is ServiceRecord => item !== null);
});

export async function getServiceDetailBySlug(slug: string): Promise<{
  service: ServiceRecord | null;
  related: ServiceRecord[];
}> {
  const data = await fetchAdminJson<ServiceDetailResponse>(
    `/api/services/${encodeURIComponent(slug)}`,
  );

  if (!data) {
    return { service: null, related: [] };
  }

  const service = data.service ? mapApiService(data.service, 0) : null;
  const related = (data.related ?? [])
    .map((item, idx) => mapApiService(item, idx))
    .filter((item): item is ServiceRecord => item !== null);

  return { service, related };
}
