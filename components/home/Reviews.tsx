"use client";

import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SteppedConnectorLine } from "@/components/ui/SteppedConnectorLine";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  DEFAULT_CUSTOMER_REVIEWS,
  type CustomerReviewItem,
} from "@/lib/reviews";

export function Reviews({
  reviews = DEFAULT_CUSTOMER_REVIEWS.slice(0, 6),
}: {
  reviews?: CustomerReviewItem[];
}) {
  const displayReviews =
    reviews.length > 0 ? reviews : DEFAULT_CUSTOMER_REVIEWS.slice(0, 6);

  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "start",
  });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap());
    onSelect();
    emblaApi.on("select", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi]);

  return (
    <section id="reviews" className="relative overflow-hidden bg-optimus-paper py-24 sm:py-32">
      <SteppedConnectorLine />
      <div className="relative mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
        <div className="mb-14 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Client experiences"
            title={
              <>
                Hear from those who
                <br />
                trust us.
              </>
            }
          />

          <div className="flex flex-col items-start gap-5 lg:max-w-md lg:items-end lg:text-right">
            <p className="text-sm leading-6 text-optimus-muted">
              Discover how Optimus Medical Insurance Investigation Services has
              delivered reliability, accuracy, and peace of mind to our valued
              clients.
            </p>
            <Button href="#contact" variant="secondary" size="md" className="shrink-0">
              Work with us
            </Button>
          </div>
        </div>

        <div className="overflow-hidden" ref={emblaRef}>
          <div className="-ml-3 flex">
            {displayReviews.map((review, index) => (
              <div
                key={review.id ?? `${review.person}-${index}`}
                className="min-w-0 shrink-0 grow-0 basis-full pl-3 sm:basis-1/2 lg:basis-1/4"
              >
                <div className="flex h-full flex-col justify-between rounded-3xl border border-optimus-ink/10 bg-white p-6">
                  <div>
                    <div className="mb-6 flex items-center justify-between">
                      <div className="flex gap-1 text-optimus-green">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <span
                            key={star}
                            className={`text-lg leading-none ${
                              star <= review.rating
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
                      <p className="text-xs text-optimus-muted">
                        {review.company}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 flex items-center justify-between">
          <div className="flex gap-2">
            {displayReviews.map((review, index) => (
              <button
                key={review.id ?? `${review.person}-${index}`}
                type="button"
                onClick={() => emblaApi?.scrollTo(index)}
                aria-label={`Go to review ${index + 1}`}
                className={`h-2 rounded-full transition-all ${
                  selectedIndex === index
                    ? "w-7 bg-optimus-blue"
                    : "w-2 bg-optimus-ink/20"
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={scrollPrev}
              aria-label="Previous review"
              className="flex size-11 items-center justify-center rounded-full border border-optimus-ink/15 bg-white text-optimus-ink transition hover:border-optimus-ink/35"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={scrollNext}
              aria-label="Next review"
              className="flex size-11 items-center justify-center rounded-full border border-optimus-ink/15 bg-white text-optimus-ink transition hover:border-optimus-ink/35"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
