import { fetchAdminJson } from "@/lib/admin-api";
import {
  CompanyScale,
  type CompanyScaleData,
  type CompanyScaleStat,
} from "@/components/home/CompanyScale";

interface CompanyScaleResponse {
  scale?: {
    eyebrow?: string | null;
    title?: string | null;
    description?: string | null;
    button_label?: string | null;
    stats?: Array<{
      target?: number | null;
      suffix?: string | null;
      label?: string | null;
    }> | null;
  } | null;
}

async function getCompanyScale(): Promise<CompanyScaleData | null> {
  const data = await fetchAdminJson<CompanyScaleResponse>("/api/company-scale");
  const scale = data?.scale;

  if (!scale) {
    return null;
  }

  const stats: CompanyScaleStat[] = (scale.stats ?? [])
    .filter((item) => item?.label?.trim())
    .map((item) => ({
      target: Number(item.target ?? 0),
      suffix: item.suffix ?? "",
      label: item.label!.trim(),
    }));

  return {
    eyebrow: scale.eyebrow?.trim() || "",
    title: scale.title?.trim() || "",
    description: scale.description?.trim() || "",
    buttonLabel: scale.button_label?.trim() || "",
    stats,
  };
}

export async function HomeCompanyScale() {
  const scale = await getCompanyScale();

  if (!scale) {
    return null;
  }

  return <CompanyScale {...scale} />;
}
