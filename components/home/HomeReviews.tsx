import { getCustomerReviews } from "@/lib/reviews";
import { Reviews } from "@/components/home/Reviews";

export async function HomeReviews() {
  const reviews = await getCustomerReviews();

  return <Reviews reviews={reviews} />;
}
