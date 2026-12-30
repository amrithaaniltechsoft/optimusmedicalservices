"use client";

import { useState } from "react";
import { Quote } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ScrollParallax } from "@/components/ui/ScrollMotion";
import { SteppedConnectorLine } from "@/components/ui/SteppedConnectorLine";
import {
  DEFAULT_CUSTOMER_REVIEWS,
  type CustomerReviewItem,
} from "@/lib/reviews";

export function ReviewsGrid({
  reviews = DEFAULT_CUSTOMER_REVIEWS,
}: {
  reviews?: CustomerReviewItem[];
}) {
  const allReviews = reviews.length > 0 ? reviews : DEFAULT_CUSTOMER_REVIEWS;
  const [visibleCount, setVisibleCount] = useState(8);
  const visibleReviews = allReviews.slice(0, visibleCount);
  const hasMore = visibleCount < allReviews.length;

  return (
    <section className="relative overflow-hidden bg-optimus-paper py-20 sm:py-28">
      <SteppedConnectorLine />
      <div className="relative mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
        <ScrollParallax offset={18} className="grid gap-4 pb-20 sm:grid-cols-2 lg:grid-cols-4">
          {visibleReviews.map((review, index) => (
            <div
              key={review.id ?? `${review.person}-${index}`}
              className={`flex h-full flex-col justify-between rounded-3xl border border-optimus-ink/10 bg-white p-6 ${index % 4 === 1
                ? "lg:translate-y-8"
                : index % 4 === 2
                  ? "lg:translate-y-16"
                  : index % 4 === 3
                    ? "lg:translate-y-24"
                    : ""
                }`}
            >
              <div>
                <div className="mb-6 flex items-center justify-between">
                  <div className="flex gap-1 text-optimus-green">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <span
                        key={star}
                        className={`text-lg leading-none ${star <= review.rating
                          ? "text-optimus-green"
                          : "text-optimus-ink/15"
                          }`}
                      >
                        ★
                      </span>
                    ))}
                  </div>
                  <Quote
                    size={22}
                    strokeWidth={1.5}
                    className="text-optimus-ink/20"
                  />
                </div>

                <p className="text-sm leading-6 text-optimus-ink sm:text-base">
                  “{review.quote}”
                </p>
              </div>

              <div className="mt-8 flex items-center gap-4 border-t border-optimus-ink/10 pt-6">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-optimus-navy text-xs font-semibold text-white">
                  {review.person
                    .split(" ")
                    .map((part) => part[0])
                    .join("")
                    .slice(0, 2)}
                </div>
                <div>
                  <p className="text-sm font-semibold text-optimus-ink">
                    {review.person}
                  </p>
                  <p className="text-xs text-optimus-muted">{review.company}</p>
                </div>
              </div>
            </div>
          ))}
        </ScrollParallax>

        {hasMore && (
          <div className="mt-10 flex justify-center">
            <Button
              variant="secondary"
              size="md"
              onClick={() => setVisibleCount((prev) => prev + 4)}
            >
              Read more
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
