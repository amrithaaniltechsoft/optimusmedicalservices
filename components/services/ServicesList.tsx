"use client";

import { ArrowUpRight } from "lucide-react";
import { ScrollParallax } from "@/components/ui/ScrollMotion";
import { SteppedConnectorLine } from "@/components/ui/SteppedConnectorLine";
import { getServiceIcon } from "@/components/services/ServiceIcons";
import { servicesData } from "@/data/services";
import type { ServiceRecord } from "@/lib/services";

export function ServicesList({
  services = servicesData,
}: {
  services?: ServiceRecord[];
}) {
  const displayServices = services.length > 0 ? services : servicesData;

  return (
    <section className="relative overflow-hidden bg-white py-20 sm:py-28">
      <SteppedConnectorLine />
      <div className="relative mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
        <ScrollParallax offset={18}>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {displayServices.map((service) => {
              const Icon = getServiceIcon(service.number);
              return (
                <a
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  className="service-card group relative flex min-h-[260px] flex-col justify-between overflow-hidden rounded-3xl border border-optimus-ink/40 bg-white p-6 text-optimus-ink"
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
