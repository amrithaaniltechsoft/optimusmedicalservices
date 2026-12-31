import Image from "next/image";
import { MapPin, Stethoscope } from "lucide-react";
import { ScrollParallax } from "@/components/ui/ScrollMotion";

export interface TrustStripData {
  heading: string;
  imageSrc: string;
  imageAlt: string;
  card1Title: string;
  card1Description: string;
  card2Title: string;
  card2Description: string;
}

export function TrustStrip({
  heading,
  imageSrc,
  imageAlt,
  card1Title,
  card1Description,
  card2Title,
  card2Description,
}: TrustStripData) {
  return (
    <section className="relative min-h-[460px] overflow-hidden bg-optimus-navy py-14 text-white sm:min-h-[560px] sm:py-20">
      {imageSrc ? (
        <Image
          src={imageSrc}
          alt={imageAlt || heading}
          fill
          sizes="100vw"
          className="object-cover"
        />
      ) : null}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/75 to-black/45 sm:via-black/65 sm:to-black/35" />

      <div className="relative mx-auto flex min-h-[380px] max-w-7xl flex-col justify-between gap-10 px-5 sm:min-h-[440px] sm:gap-16 sm:px-8 lg:px-10 xl:px-14">
        <ScrollParallax offset={14} className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-balance text-2xl font-semibold leading-tight text-white sm:text-3xl lg:text-4xl">
            {heading}
          </h2>
        </ScrollParallax>

        <ScrollParallax offset={20} className="mx-auto grid w-full max-w-4xl gap-4 sm:gap-6 md:grid-cols-2">
          <div className="relative overflow-hidden rounded-3xl p-[1.5px]">
            <div className="pointer-events-none absolute inset-[-100%] animate-[spin_6s_linear_infinite] bg-[conic-gradient(from_0deg,transparent_0deg,transparent_240deg,#1278C1_300deg,#8FC642_360deg)]" />
            <div className="relative h-full rounded-[calc(1.5rem-1.5px)] bg-white/5 p-5 backdrop-blur-md sm:p-7">
              <div className="mb-4 flex items-center gap-3">
                <Stethoscope size={23} className="text-white" />
                <h3 className="text-lg font-semibold text-white">
                  {card1Title}
                </h3>
              </div>
              <p className="text-sm leading-6 text-white/80">
                {card1Description}
              </p>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-3xl p-[1.5px]">
            <div className="pointer-events-none absolute inset-[-100%] animate-[spin_6s_linear_infinite] bg-[conic-gradient(from_0deg,transparent_0deg,transparent_240deg,#1278C1_300deg,#8FC642_360deg)]" />
            <div className="relative h-full rounded-[calc(1.5rem-1.5px)] bg-white/5 p-5 backdrop-blur-md sm:p-7">
              <div className="mb-4 flex items-center gap-3">
                <MapPin size={23} className="text-white" />
                <h3 className="text-lg font-semibold text-white">
                  {card2Title}
                </h3>
              </div>
              <p className="text-sm leading-6 text-white/80">
                {card2Description}
              </p>
            </div>
          </div>
        </ScrollParallax>
      </div>
    </section>
  );
}
