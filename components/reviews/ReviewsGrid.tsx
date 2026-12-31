"use client";

import { useState } from "react";
import { Quote } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ScrollParallax } from "@/components/ui/ScrollMotion";
import { SteppedConnectorLine } from "@/components/ui/SteppedConnectorLine";
import type { CustomerReviewItem } from "@/lib/reviews";

export function ReviewsGrid({ reviews }: { reviews: CustomerReviewItem[] }) {
  const [visibleCount, setVisibleCount] = useState(8);
  const visibleReviews = reviews.slice(0, visibleCount);
  const hasMore = visibleCount < reviews.length;

  if (reviews.length === 0) {
    return null;
  }

  return (
    <section className="relative overflow-hidden bg-optimus-paper py-14 sm:py-20 lg:py-28">
      <SteppedConnectorLine />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 xl:px-14">
        <ScrollParallax offset={18} className="grid gap-4 pb-4 sm:grid-cols-2 lg:grid-cols-3 lg:pb-6 xl:grid-cols-4 xl:pb-24">
          {visibleReviews.map((review, index) => (
            <div
              key={review.id ?? `${review.person}-${index}`}
              className={`flex h-full min-w-0 flex-col justify-between rounded-3xl border border-optimus-ink/10 bg-white p-5 sm:p-6 ${index % 4 === 1
                ? "xl:translate-y-8"
                : index % 4 === 2
                  ? "xl:translate-y-16"
                  : index % 4 === 3
                    ? "xl:translate-y-24"
                    : ""
                }`}
            >
              <div>
                <div className="mb-4 flex items-center justify-between sm:mb-6">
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

              <div className="mt-6 flex items-center gap-3.5 border-t border-optimus-ink/10 pt-5 sm:mt-8 sm:gap-4 sm:pt-6">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-optimus-navy text-xs font-semibold text-white">
                  {review.person
                    .split(" ")
                    .map((part) => part[0])
                    .join("")
                    .slice(0, 2)}
                </div>
                <div className="min-w-0">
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
          <div className="mt-8 flex justify-center lg:mt-10">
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
