"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ScrollParallax } from "@/components/ui/ScrollMotion";
import { SteppedConnectorLine } from "@/components/ui/SteppedConnectorLine";
import { getServiceIcon } from "@/components/services/ServiceIcons";
import type { ServiceRecord } from "@/lib/services";

export function ServicesList({ services }: { services: ServiceRecord[] }) {
  if (services.length === 0) {
    return null;
  }

  return (
    <section className="relative overflow-hidden bg-white py-14 sm:py-20 lg:py-28">
      <SteppedConnectorLine />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 xl:px-14">
        <ScrollParallax offset={18}>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => {
              const Icon = getServiceIcon(service.number);
              return (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  className="service-card group relative flex min-h-[220px] flex-col justify-between overflow-hidden rounded-3xl border border-optimus-ink/25 bg-white p-6 text-optimus-ink sm:min-h-[240px] lg:min-h-[260px] lg:border-optimus-ink/40"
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
