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

export const DEFAULT_CONTACT_BANNER_DATA: ContactBannerData = {
  eyebrow: "Let's start a conversation",
  heading: "Get answers to all your questions.",
  description:
    "Connect with our team to discuss your medical claims investigation and verification requirements.",
  buttonLabel: "Let's connect",
  buttonHref: "tel:07559904333",
  imageSrc: "/cta/c1.png",
  imageAlt: "Connect with Optimus Medical Services",
};

export function ContactBanner({
  eyebrow = DEFAULT_CONTACT_BANNER_DATA.eyebrow,
  heading = DEFAULT_CONTACT_BANNER_DATA.heading,
  description = DEFAULT_CONTACT_BANNER_DATA.description,
  buttonLabel = DEFAULT_CONTACT_BANNER_DATA.buttonLabel,
  buttonHref = DEFAULT_CONTACT_BANNER_DATA.buttonHref,
  imageSrc = DEFAULT_CONTACT_BANNER_DATA.imageSrc,
  imageAlt = DEFAULT_CONTACT_BANNER_DATA.imageAlt,
}: Partial<ContactBannerData>) {
  return (
    <section id="contact" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
        <ScrollParallax offset={18} className="grid gap-6 lg:grid-cols-12 lg:items-stretch">
          <div className="relative min-h-[240px] overflow-hidden rounded-3xl lg:col-span-4">
            <Image
              src={imageSrc}
              alt={imageAlt}
              fill
              unoptimized={imageSrc.startsWith("http")}
              sizes="(max-width: 1024px) 100vw, 33vw"
              className="object-cover"
            />
          </div>

          <div className="relative flex items-center overflow-hidden rounded-3xl bg-optimus-blue p-10 sm:p-14 lg:col-span-8">
            <div className="absolute -right-20 -top-40 size-[500px] rounded-full border border-white/10" />
            <div className="absolute -right-10 -top-28 size-[350px] rounded-full border border-white/10" />

            <div className="relative flex w-full flex-col justify-between gap-10 md:flex-row md:items-end">
              <div className="max-w-xl">
                <p className="section-kicker mb-4 !text-white">
                  {eyebrow}
                </p>
                <h2 className="font-display text-balance text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-5xl">
                  {heading}
                </h2>
                <p className="mt-5 text-sm leading-6 text-white/80">
                  {description}
                </p>
              </div>

              <Button href={buttonHref} variant="primary" size="lg" className="shrink-0">
                {buttonLabel}
              </Button>
            </div>
          </div>
        </ScrollParallax>
      </div>
    </section>
  );
}
