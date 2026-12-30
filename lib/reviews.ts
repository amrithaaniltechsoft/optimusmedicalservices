import { fetchAdminJson } from "@/lib/admin-api";

export interface CustomerReviewItem {
  id?: number;
  person: string;
  company: string;
  rating: number;
  quote: string;
}

export const DEFAULT_CUSTOMER_REVIEWS: CustomerReviewItem[] = [
  {
    quote:
      "Optimus Medical Service has significantly improved our claim processing efficiency. Their detailed verification services have reduced fraudulent claims, saving us both time and money.",
    person: "Rajesh Nair",
    company: "Star Health Insurance",
    rating: 5,
  },
  {
    quote:
      "We have been working with Optimus for years, and their commitment to accuracy and transparency is unparalleled. They always ensure timely verification of claims.",
    person: "Priya Menon",
    company: "HDFC ERGO General Insurance",
    rating: 5,
  },
  {
    quote:
      "Optimus Medical Service Pvt. Ltd. has been a game-changer for our insurance business. Their verification solutions have enhanced our customer trust and streamlined our operations.",
    person: "Arun Kumar",
    company: "ICICI Lombard",
    rating: 5,
  },
  {
    quote:
      "Their field investigators and medical panel provide thorough, well-documented reports that help our claims team settle genuine cases faster.",
    person: "Deepa Krishnan",
    company: "Care Health Insurance",
    rating: 5,
  },
  {
    quote:
      "Consistent turnaround times and clear clinical audits make Optimus our go-to partner for complex cashless and reimbursement verifications.",
    person: "Vikram Reddy",
    company: "Niva Bupa Health",
    rating: 5,
  },
  {
    quote:
      "From retail policies to group corporate claims, their attention to detail and compliance standards have been exemplary across South India.",
    person: "Meera Thomas",
    company: "Bajaj Allianz",
    rating: 5,
  },
  {
    quote:
      "Optimus consistently delivers well-structured, evidence-backed reports that help us resolve high-value cashless claims with complete confidence.",
    person: "Suresh Iyer",
    company: "Tata AIG General Insurance",
    rating: 5,
  },
  {
    quote:
      "Their medical panel's clinical acumen and fast turnaround have made a measurable difference in our pre-authorization verification workflow.",
    person: "Ananya Verma",
    company: "ManipalCigna Health",
    rating: 5,
  },
  {
    quote:
      "Reliable ground verification even in tier-2 and tier-3 towns. Their field team is thorough, professional, and always on schedule.",
    person: "Karthik Subramanian",
    company: "Aditya Birla Health",
    rating: 5,
  },
  {
    quote:
      "Their bill verification audits catch billing discrepancies early, protecting both our policyholders and our loss ratios.",
    person: "Neha Kulkarni",
    company: "SBI General Insurance",
    rating: 5,
  },
  {
    quote:
      "For critical illness and personal accident claims, Optimus provides clear, defensible dossiers that stand up to every compliance check.",
    person: "Rohan Deshmukh",
    company: "Reliance General Insurance",
    rating: 5,
  },
  {
    quote:
      "A dependable partner for SME and group policy verifications across multiple states—consistent quality and transparent communication.",
    person: "Lakshmi Pillai",
    company: "Cholamandalam MS",
    rating: 5,
  },
];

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

  const reviews: CustomerReviewItem[] = (data?.reviews ?? [])
    .filter((item) => item?.person?.trim() && item?.quote?.trim())
    .map((item) => ({
      id: item.id,
      person: item.person!.trim(),
      company: item.company?.trim() || "",
      rating: Math.min(5, Math.max(1, Number(item.rating ?? 5))),
      quote: item.quote!.trim(),
    }));

  return reviews.length > 0 ? reviews : DEFAULT_CUSTOMER_REVIEWS;
}
