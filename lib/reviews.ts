import { fetchAdminJson } from "@/lib/admin-api";

export interface CustomerReviewItem {
  id?: number;
  person: string;
  company: string;
  rating: number;
  quote: string;
}

interface CustomerReviewsResponse {
  reviews?: Array<{
    id?: number;
    person?: string | null;
    company?: string | null;
    rating?: number | null;
    quote?: string | null;
  }> | null;
}

export async function getCustomerReviews(): Promise<CustomerReviewItem[]> {
  const data = await fetchAdminJson<CustomerReviewsResponse>(
    "/api/customer-reviews",
  );

  return (data?.reviews ?? [])
    .filter((item) => item?.person?.trim() && item?.quote?.trim())
    .map((item) => ({
      id: item.id,
      person: item.person!.trim(),
      company: item.company?.trim() || "",
      rating: Math.min(5, Math.max(1, Number(item.rating ?? 5))),
      quote: item.quote!.trim(),
    }));
}
