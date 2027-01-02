"use client";

import { Check } from "lucide-react";
import { ScrollParallax } from "@/components/ui/ScrollMotion";
import { SteppedConnectorLine } from "@/components/ui/SteppedConnectorLine";
import { getServiceIcon } from "@/components/services/ServiceIcons";
import type { ServiceRecord } from "@/lib/services";

export function ServicesList({ services }: { services: ServiceRecord[] }) {
  if (services.length === 0) {
    return null;
  }

  return (
    <section className="relative overflow-hidden bg-white pt-14 pb-0 sm:pt-20 sm:pb-2 lg:pt-24 lg:pb-2">
      <SteppedConnectorLine />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 xl:px-14">
        <div className="mx-auto mb-12 max-w-3xl text-center sm:mb-16">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-optimus-green">
            OUR SERVICES
          </p>
          <p className="mt-3 text-base leading-7 text-optimus-muted sm:text-lg">
            We provide comprehensive insurance support, claims management,
            investigation and fraud analytics services to insurance companies
            and corporate organisations.
          </p>
        </div>

        <ScrollParallax offset={18}>
          <div className="grid gap-6 lg:grid-cols-3">
            {services.map((service, index) => {
              const Icon = getServiceIcon(service.number);
              return (
                <article
                  key={service.slug}
                  id={service.slug}
                  className="scroll-mt-28 flex h-full flex-col rounded-3xl border border-optimus-ink/15 bg-optimus-paper p-6 text-optimus-ink sm:p-8"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="inline-flex origin-top-left scale-75 [&>svg]:stroke-[1]">
                      <Icon />
                    </div>
                    <span className="font-display text-sm font-semibold text-optimus-blue">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h2 className="font-display mt-4 text-xl font-semibold leading-snug tracking-tight text-optimus-ink sm:text-2xl">
                    {index + 1}. {service.title}
                  </h2>

                  {service.shortDescription ? (
                    <p className="mt-2.5 text-sm leading-6 text-optimus-muted">
                      {service.shortDescription}
                    </p>
                  ) : null}

                  {service.highlights.length > 0 ? (
                    <ul className="mt-6 space-y-3 border-t border-optimus-ink/10 pt-6">
                      {service.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-3">
                          <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-optimus-green-light text-optimus-ink">
                            <Check size={12} strokeWidth={2.5} />
                          </span>
                          <span className="text-sm leading-6 text-optimus-ink">
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </article>
              );
            })}
          </div>
        </ScrollParallax>
      </div>
    </section>
  );
}
