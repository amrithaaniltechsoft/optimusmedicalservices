import { getCustomerReviews } from "@/lib/reviews";
import { Reviews } from "@/components/home/Reviews";

export async function HomeReviews() {
  const reviews = await getCustomerReviews();

  if (reviews.length === 0) {
    return null;
  }

  return <Reviews reviews={reviews} />;
}
