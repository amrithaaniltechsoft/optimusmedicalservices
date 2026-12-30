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
    <section className="relative overflow-hidden bg-optimus-paper py-20 sm:py-28">
      <SteppedConnectorLine />
      <div className="relative mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
        <ScrollParallax offset={18} className="grid gap-10 md:grid-cols-3">
          {pillars.map((pillar, index) => (
            <div key={`${pillar.title}-${index}`} className="border-t border-optimus-ink/15 pt-6">
              <h3 className="font-display text-2xl font-semibold text-optimus-ink sm:text-3xl">
                {pillar.title}
              </h3>
              <p className="mt-4 text-base leading-7 text-optimus-ink/85">
                {pillar.description}
              </p>
            </div>
          ))}
        </ScrollParallax>
      </div>
    </section>
  );
}
