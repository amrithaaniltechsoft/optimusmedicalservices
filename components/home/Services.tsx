"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ScrollParallax } from "@/components/ui/ScrollMotion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getServiceIcon } from "@/components/services/ServiceIcons";
import { servicesData } from "@/data/services";
import type { ServiceRecord } from "@/lib/services";

export function Services({
  services = servicesData.slice(0, 6),
}: {
  services?: ServiceRecord[];
}) {
  const displayServices =
    services.length > 0 ? services.slice(0, 6) : servicesData.slice(0, 6);

  return (
    <section id="services" className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
        <ScrollParallax offset={14} className="mb-14 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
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
                <a
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  className={`service-card group relative flex min-h-[260px] flex-col justify-between overflow-hidden rounded-3xl border border-optimus-ink/40 p-6 text-optimus-ink ${
                    index === 6 ? "md:col-span-2 lg:col-span-1" : ""
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="inline-flex origin-top-left transition-transform duration-300 group-hover:scale-55 [&>svg]:stroke-[0.8] [&>svg]:transition-all [&>svg]:duration-300 group-hover:[&>svg]:stroke-[1.2]">
                      <Icon />
                    </div>
                    <ArrowUpRight
                      size={18}
                      className="text-optimus-ink/60 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                    />
                  </div>

                  <div className="mt-4">
                    <h3 className="max-w-sm text-lg font-semibold leading-snug tracking-tight sm:text-xl">
                      {service.title}
                    </h3>
                    <p className="mt-0 max-h-0 translate-y-4 overflow-hidden text-sm leading-6 text-optimus-muted opacity-0 transition-all duration-300 group-hover:mt-2.5 group-hover:max-h-40 group-hover:translate-y-0 group-hover:opacity-100">
                      {service.shortDescription}
                    </p>
                  </div>
                </a>
              );
            })}
          </div>
        </ScrollParallax>
      </div>
    </section>
  );
}
