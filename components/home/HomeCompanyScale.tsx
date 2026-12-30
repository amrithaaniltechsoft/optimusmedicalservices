import { fetchAdminJson } from "@/lib/admin-api";
import {
  CompanyScale,
  DEFAULT_COMPANY_SCALE_DATA,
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

async function getCompanyScale(): Promise<CompanyScaleData> {
  const data = await fetchAdminJson<CompanyScaleResponse>("/api/company-scale");
  const scale = data?.scale;

  if (!scale) {
    return DEFAULT_COMPANY_SCALE_DATA;
  }

  const stats: CompanyScaleStat[] = (scale.stats ?? [])
    .filter((item) => item?.label?.trim())
    .map((item) => ({
      target: Number(item.target ?? 0),
      suffix: item.suffix ?? "",
      label: item.label!.trim(),
    }));

  return {
    eyebrow: scale.eyebrow?.trim() || DEFAULT_COMPANY_SCALE_DATA.eyebrow,
    title: scale.title?.trim() || DEFAULT_COMPANY_SCALE_DATA.title,
    description:
      scale.description?.trim() || DEFAULT_COMPANY_SCALE_DATA.description,
    buttonLabel:
      scale.button_label?.trim() || DEFAULT_COMPANY_SCALE_DATA.buttonLabel,
    stats: stats.length > 0 ? stats : DEFAULT_COMPANY_SCALE_DATA.stats,
  };
}

export async function HomeCompanyScale() {
  const scale = await getCompanyScale();

  return <CompanyScale {...scale} />;
}
