import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { ScrollParallax } from "@/components/ui/ScrollMotion";

export interface ContactBannerData {
  eyebrow: string;
  heading: string;
  description: string;
  buttonLabel: string;
  buttonHref: string;
  imageSrc: string;
  imageAlt: string;
}

export function ContactBanner({
  eyebrow,
  heading,
  description,
  buttonLabel,
  buttonHref,
  imageSrc,
  imageAlt,
}: ContactBannerData) {
  return (
    <section id="contact" className="bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 xl:px-14">
        <ScrollParallax offset={18} className="grid gap-5 sm:gap-6 lg:grid-cols-12 lg:items-stretch">
          {imageSrc ? (
            <div className="relative min-h-[220px] overflow-hidden rounded-3xl sm:min-h-[240px] lg:col-span-4">
              <Image
                src={imageSrc}
                alt={imageAlt || heading}
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover"
              />
            </div>
          ) : null}

          <div
            className={`relative flex items-center overflow-hidden rounded-3xl bg-optimus-blue p-7 sm:p-10 xl:p-14 ${
              imageSrc ? "lg:col-span-8" : "lg:col-span-12"
            }`}
          >
            <div className="pointer-events-none absolute -right-20 -top-40 size-[500px] rounded-full border border-white/10" />
            <div className="pointer-events-none absolute -right-10 -top-28 size-[350px] rounded-full border border-white/10" />

            <div className="relative flex w-full flex-col justify-between gap-7 sm:gap-10 md:flex-row md:items-end lg:gap-6 xl:gap-10">
              <div className="max-w-xl">
                {eyebrow && (
                  <p className="section-kicker mb-3 !text-white sm:mb-4">
                    {eyebrow}
                  </p>
                )}
                <h2 className="font-display text-balance text-2xl font-semibold leading-tight text-white sm:text-4xl lg:text-4xl xl:text-5xl">
                  {heading}
                </h2>
                {description && (
                  <p className="mt-4 text-sm leading-6 text-white/80 sm:mt-5">
                    {description}
                  </p>
                )}
              </div>

              {buttonLabel && buttonHref && (
                <Button
                  href={buttonHref}
                  variant="primary"
                  size="lg"
                  className="w-full shrink-0 sm:w-auto"
                >
                  {buttonLabel}
                </Button>
              )}
            </div>
          </div>
        </ScrollParallax>
      </div>
    </section>
  );
}
