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

export const DEFAULT_TRUST_STRIP_DATA: TrustStripData = {
  heading: "Behind every valid claim is a trusted investigation.",
  imageSrc: "/banner/b1.png",
  imageAlt: "Medical investigation team across South India",
  card1Title: "Our greatest asset",
  card1Description:
    "Our workforce consists of 30 to 35 proficient doctors and 150 to 200 field investigators.",
  card2Title: "Strengthening trust across South India",
  card2Description:
    "Our services now extend across Tamil Nadu, Karnataka, Andhra Pradesh, and Telangana.",
};

export function TrustStrip({
  heading = DEFAULT_TRUST_STRIP_DATA.heading,
  imageSrc = DEFAULT_TRUST_STRIP_DATA.imageSrc,
  imageAlt = DEFAULT_TRUST_STRIP_DATA.imageAlt,
  card1Title = DEFAULT_TRUST_STRIP_DATA.card1Title,
  card1Description = DEFAULT_TRUST_STRIP_DATA.card1Description,
  card2Title = DEFAULT_TRUST_STRIP_DATA.card2Title,
  card2Description = DEFAULT_TRUST_STRIP_DATA.card2Description,
}: Partial<TrustStripData>) {
  return (
    <section className="relative min-h-[560px] overflow-hidden bg-optimus-navy py-16 text-white sm:py-20">
      <Image
        src={imageSrc}
        alt={imageAlt}
        fill
        unoptimized={imageSrc.startsWith("http")}
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/65 to-black/35" />

      <div className="relative mx-auto flex min-h-[440px] max-w-7xl flex-col justify-between gap-16 px-6 sm:px-10 lg:px-14">
        <ScrollParallax offset={14} className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-balance text-3xl font-semibold leading-tight text-white sm:text-4xl">
            {heading}
          </h2>
        </ScrollParallax>

        <ScrollParallax offset={20} className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
          <div className="relative overflow-hidden rounded-3xl p-[1.5px]">
            <div className="pointer-events-none absolute inset-[-100%] animate-[spin_6s_linear_infinite] bg-[conic-gradient(from_0deg,transparent_0deg,transparent_240deg,#1278C1_300deg,#8FC642_360deg)]" />
            <div className="relative h-full rounded-[calc(1.5rem-1.5px)] bg-white/5 p-7 backdrop-blur-md">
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
            <div className="relative h-full rounded-[calc(1.5rem-1.5px)] bg-white/5 p-7 backdrop-blur-md">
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
