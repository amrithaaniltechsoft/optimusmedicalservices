import Image from "next/image";
import { Check } from "lucide-react";
import { ServiceStickyCard } from "@/components/services/ServiceStickyCard";
import { RelatedServices } from "@/components/services/RelatedServices";
import type { ServiceRecord } from "@/lib/services";

export function ServiceDetailContent({
  service,
  relatedServices,
}: {
  service: ServiceRecord;
  relatedServices: ServiceRecord[];
}) {
  return (
    <>
      <section className="bg-white py-14 sm:py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-10 xl:gap-14 xl:px-14">
          <div className="space-y-9 sm:space-y-12 lg:col-span-8">
            {service.overview && (
              <div>
                <p className="section-kicker mb-2 text-optimus-muted">Overview</p>
                {service.overviewHeading ? (
                  <h2 className="font-display text-2xl font-semibold text-optimus-ink sm:text-3xl">
                    {service.overviewHeading}
                  </h2>
                ) : null}
                <p className="mt-4 text-sm leading-7 text-optimus-muted sm:text-base">
                  {service.overview}
                </p>
              </div>
            )}

            {service.image ? (
              <div className="relative aspect-[16/9] overflow-hidden rounded-3xl">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  className="object-cover"
                />
              </div>
            ) : null}

            {service.highlights.length > 0 && (
              <div className="border-t border-optimus-ink/10 pt-8 sm:pt-10">
                <p className="section-kicker mb-2 text-optimus-muted">
                  Verification scope
                </p>
                {service.highlightsHeading ? (
                  <h2 className="font-display text-2xl font-semibold text-optimus-ink sm:text-3xl">
                    {service.highlightsHeading}
                  </h2>
                ) : null}
                <ul className="mt-6 space-y-3.5">
                  {service.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-3.5">
                      <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-optimus-green-light text-optimus-ink">
                        <Check size={14} strokeWidth={2.5} />
                      </span>
                      <span className="text-sm leading-6 text-optimus-ink sm:text-base">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {service.process.length > 0 && (
              <div className="border-t border-optimus-ink/10 pt-8 sm:pt-10">
                <p className="section-kicker mb-2 text-optimus-muted">
                  Our workflow
                </p>
                {service.processHeading ? (
                  <h2 className="font-display text-2xl font-semibold text-optimus-ink sm:text-3xl">
                    {service.processHeading}
                  </h2>
                ) : null}
                <div className="mt-6 grid gap-6 sm:grid-cols-2 sm:gap-8">
                  {service.process.map((item, idx) => (
                    <div key={`${item.step}-${idx}`}>
                      <span className="font-editorial text-2xl font-semibold text-optimus-blue">
                        0{idx + 1}
                      </span>
                      <h3 className="font-display mt-1.5 text-base font-semibold text-optimus-ink">
                        {item.step}
                      </h3>
                      <p className="mt-1.5 text-sm leading-6 text-optimus-muted">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <ServiceStickyCard title={service.title} />
        </div>
      </section>

      <RelatedServices currentSlug={service.slug} services={relatedServices} />
    </>
  );
}
