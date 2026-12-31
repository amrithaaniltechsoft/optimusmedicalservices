import { SteppedConnectorLine } from "@/components/ui/SteppedConnectorLine";
import { ScrollParallax } from "@/components/ui/ScrollMotion";

export interface AboutPillarItem {
  title: string;
  description: string;
}

export function AboutPillars({ pillars }: { pillars: AboutPillarItem[] }) {
  if (pillars.length === 0) {
    return null;
  }

  return (
    <section className="relative overflow-hidden bg-optimus-paper py-14 sm:py-20 lg:py-28">
      <SteppedConnectorLine />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 xl:px-14">
        <ScrollParallax offset={18} className="grid gap-8 md:grid-cols-3 lg:gap-8 xl:gap-10">
          {pillars.map((pillar, index) => (
            <div key={`${pillar.title}-${index}`} className="border-t border-optimus-ink/15 pt-5 sm:pt-6">
              <h3 className="font-display text-xl font-semibold text-optimus-ink sm:text-2xl xl:text-3xl">
                {pillar.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-optimus-ink/85 sm:mt-4 sm:text-base sm:leading-7">
                {pillar.description}
              </p>
            </div>
          ))}
        </ScrollParallax>
      </div>
    </section>
  );
}
