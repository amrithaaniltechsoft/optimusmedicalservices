import { getCustomerReviews } from "@/lib/reviews";
import { ReviewsGrid } from "@/components/reviews/ReviewsGrid";

export async function CustomerReviewsSection() {
  const reviews = await getCustomerReviews();

  return <ReviewsGrid reviews={reviews} />;
}
