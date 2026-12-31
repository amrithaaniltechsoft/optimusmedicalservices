"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { getServiceIcon } from "@/components/services/ServiceIcons";
import type { ServiceRecord } from "@/lib/services";

export function RelatedServices({
  currentSlug,
  services,
}: {
  currentSlug: string;
  services: ServiceRecord[];
}) {
  const otherServices = services.filter((s) => s.slug !== currentSlug);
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

  if (otherServices.length === 0) {
    return null;
  }

  return (
    <section className="border-t border-optimus-ink/10 bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 xl:px-14">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="section-kicker mb-2 text-optimus-muted">
              More solutions
            </p>
            <h2 className="font-display text-2xl font-semibold text-optimus-blue sm:text-3xl">
              Explore other services
            </h2>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm font-semibold text-optimus-ink transition hover:gap-3"
          >
            View all services
            <ArrowUpRight size={17} />
          </Link>
        </div>

        <div className="overflow-hidden py-2 -my-2" ref={emblaRef}>
          <div className="-ml-4 flex">
            {otherServices.map((other) => {
              const Icon = getServiceIcon(other.number);
              return (
                <div
                  key={other.slug}
                  className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/3"
                >
                  <Link
                    href={`/services/${other.slug}`}
                    className="service-card group relative flex min-h-[220px] flex-col justify-between overflow-hidden rounded-3xl border border-optimus-ink/25 bg-white p-6 text-optimus-ink sm:min-h-[250px] lg:h-[280px] lg:border-optimus-ink/40"
                  >
                    <div className="flex items-start justify-between">
                      <div className="inline-flex origin-top-left transition-transform duration-300 lg:group-hover:scale-55 [&>svg]:stroke-[0.8] [&>svg]:transition-all [&>svg]:duration-300 lg:group-hover:[&>svg]:stroke-[1.2]">
                        <Icon />
                      </div>
                      <ArrowUpRight
                        size={18}
                        className="text-optimus-ink/60 transition-opacity duration-200 lg:opacity-0 lg:group-hover:opacity-100"
                      />
                    </div>

                    <div className="mt-4">
                      <h3 className="max-w-sm text-lg font-semibold leading-snug tracking-tight sm:text-xl">
                        {other.title}
                      </h3>
                      <p className="mt-2 line-clamp-3 text-sm leading-6 text-optimus-muted transition-all duration-300 lg:mt-0 lg:max-h-0 lg:translate-y-4 lg:overflow-hidden lg:opacity-0 lg:line-clamp-none lg:group-hover:mt-2.5 lg:group-hover:max-h-40 lg:group-hover:translate-y-0 lg:group-hover:opacity-100">
                        {other.shortDescription}
                      </p>
                    </div>
                  </Link>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {otherServices.map((other, index) => (
              <button
                key={other.slug}
                type="button"
                onClick={() => emblaApi?.scrollTo(index)}
                aria-label={`Go to ${other.title}`}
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
              aria-label="Previous service"
              className="flex size-11 items-center justify-center rounded-full border border-optimus-ink/15 bg-white text-optimus-ink transition hover:border-optimus-ink/35"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={scrollNext}
              aria-label="Next service"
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
