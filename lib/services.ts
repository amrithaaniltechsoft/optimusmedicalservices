import { fetchAdminJson } from "@/lib/admin-api";
import {
  getServiceBySlug,
  servicesData,
  type ServiceItem,
} from "@/data/services";

export interface ServiceRecord extends ServiceItem {
  image?: string;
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
  overview?: string | null;
  image_url?: string | null;
  highlights?: string[] | null;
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
    overview: item.overview?.trim() || "",
    image: item.image_url?.trim() || "/about/a1.png",
    highlights: (item.highlights ?? []).map((h) => h.trim()).filter(Boolean),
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

export async function getServicesList(): Promise<ServiceRecord[]> {
  const data = await fetchAdminJson<ServicesListResponse>("/api/services");
  if (!data?.services) {
    return servicesData;
  }

  const mapped = data.services
    .map((item, idx) => mapApiService(item, idx))
    .filter((item): item is ServiceRecord => item !== null);

  return mapped.length > 0 ? mapped : servicesData;
}

export async function getServiceDetailBySlug(slug: string): Promise<{
  service: ServiceRecord | null;
  related: ServiceRecord[];
}> {
  const data = await fetchAdminJson<ServiceDetailResponse>(
    `/api/services/${encodeURIComponent(slug)}`,
  );

  if (data) {
    const service = data.service ? mapApiService(data.service, 0) : null;
    const related = (data.related ?? [])
      .map((item, idx) => mapApiService(item, idx))
      .filter((item): item is ServiceRecord => item !== null);

    return { service, related };
  }

  const fallback = getServiceBySlug(slug) ?? null;
  const fallbackRelated = servicesData.filter((item) => item.slug !== slug);

  return {
    service: fallback,
    related: fallbackRelated,
  };
}
