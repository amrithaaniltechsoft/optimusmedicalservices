import { getCustomerReviews } from "@/lib/reviews";
import { ReviewsGrid } from "@/components/reviews/ReviewsGrid";

export async function CustomerReviewsSection() {
  const reviews = await getCustomerReviews();

  if (reviews.length === 0) {
    return null;
  }

  return <ReviewsGrid reviews={reviews} />;
}
