import { SteppedConnectorLine } from "@/components/ui/SteppedConnectorLine";
import { ScrollParallax } from "@/components/ui/ScrollMotion";

export interface AboutPillarItem {
  title: string;
  description: string;
}

export const DEFAULT_ABOUT_PILLARS: AboutPillarItem[] = [
  {
    title: "Integrity & Compliance",
    description:
      "Every investigation follows strict regulatory, clinical, and ethical standards so insurers and policyholders receive unbiased, verifiable facts.",
  },
  {
    title: "Medical Panel & Field Network",
    description:
      "Our 30–35 proficient doctors and 150–200 field investigators collaborate to validate hospital records, treatment protocols, and claimant history.",
  },
  {
    title: "Pan-India Reach",
    description:
      "From our roots in Kerala, we have expanded to 29 insurance partnerships and coverage across 16+ states with a decade of domain experience.",
  },
];

export function AboutPillars({
  pillars = DEFAULT_ABOUT_PILLARS,
}: {
  pillars?: AboutPillarItem[];
}) {
  const displayPillars =
    pillars.length > 0 ? pillars : DEFAULT_ABOUT_PILLARS;

  return (
    <section className="relative overflow-hidden bg-optimus-paper py-20 sm:py-28">
      <SteppedConnectorLine />
      <div className="relative mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
        <ScrollParallax offset={18} className="grid gap-10 md:grid-cols-3">
          {displayPillars.map((pillar, index) => (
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
