"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ScrollParallax } from "@/components/ui/ScrollMotion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getServiceIcon } from "@/components/services/ServiceIcons";
import type { ServiceRecord } from "@/lib/services";

export function Services({ services }: { services: ServiceRecord[] }) {
  const displayServices = services.slice(0, 6);

  if (displayServices.length === 0) {
    return null;
  }

  return (
    <section id="services" className="bg-white py-16 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 xl:px-14">
        <ScrollParallax offset={14} className="mb-10 flex flex-col justify-between gap-6 sm:mb-14 sm:gap-8 lg:flex-row lg:items-end lg:gap-6 xl:gap-8">
          <SectionHeading
            eyebrow="Our expertise"
            title="Precision in every claim. Confidence in every decision."
          />
          <div className="flex flex-col items-start gap-5 lg:max-w-md lg:items-end lg:text-right">
            <p className="text-sm leading-6 text-optimus-muted">
              Ensuring the authenticity of health insurance claims, our Health
              Claims Investigation service thoroughly verifies medical documents,
              treatment details, and claimant history to detect fraud and ensure
              fair claim settlements.
            </p>
            <Link
              href="/services"
              className="inline-flex shrink-0 items-center gap-3 text-sm font-semibold text-optimus-ink transition hover:gap-5"
            >
              View all services
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </ScrollParallax>

        <ScrollParallax offset={22}>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {displayServices.map((service, index) => {
              const Icon = getServiceIcon(service.number);
              return (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  className={`service-card group relative flex min-h-[220px] flex-col justify-between overflow-hidden rounded-3xl border border-optimus-ink/25 p-6 text-optimus-ink sm:min-h-[240px] lg:min-h-[260px] lg:border-optimus-ink/40 ${
                    index === 6 ? "md:col-span-2 lg:col-span-1" : ""
                  }`}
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
                      {service.title}
                    </h3>
                    <p className="mt-2 line-clamp-3 text-sm leading-6 text-optimus-muted transition-all duration-300 lg:mt-0 lg:max-h-0 lg:translate-y-4 lg:overflow-hidden lg:opacity-0 lg:line-clamp-none lg:group-hover:mt-2.5 lg:group-hover:max-h-40 lg:group-hover:translate-y-0 lg:group-hover:opacity-100">
                      {service.shortDescription}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </ScrollParallax>
      </div>
    </section>
  );
}
