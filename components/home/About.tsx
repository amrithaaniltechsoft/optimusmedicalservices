"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { ScrollParallax } from "@/components/ui/ScrollMotion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SteppedConnectorLine } from "@/components/ui/SteppedConnectorLine";

function OptimusCrossIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
      <path
        d="M12.5 3h7l-2.5 6.5h6l-2.5 6H14l-1.5-12.5z"
        fill="#1278C1"
      />
      <path
        d="M15.5 25h-7l2.5-6.5H5l2.5-6H14l1.5 12.5z"
        fill="#8FC642"
      />
    </svg>
  );
}

export interface AboutStoryData {
  eyebrow: string;
  title: string;
  description: string;
  image1Src: string;
  image2Src: string;
  image3Src: string;
  foundationYear: string;
  foundationTitle: string;
  foundationSubtitle: string;
  values: string[];
}

interface AboutProps extends AboutStoryData {
  showReadMore?: boolean;
}

export function About({
  showReadMore = true,
  eyebrow,
  title,
  description,
  image1Src,
  image2Src,
  image3Src,
  foundationYear,
  foundationTitle,
  foundationSubtitle,
  values,
}: AboutProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (values.length <= 1) {
      return;
    }

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % values.length);
    }, 2400);
    return () => clearInterval(timer);
  }, [values.length]);

  const currentValue =
    values.length > 0 ? values[activeIndex % values.length] : null;

  return (
    <section id="about" className="relative overflow-hidden bg-optimus-paper py-16 sm:py-24 lg:py-32">
      <SteppedConnectorLine />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 xl:px-14">
        <ScrollParallax offset={16} className="text-center">
          <SectionHeading
            eyebrow={eyebrow}
            title={title}
            description={description}
            centered
          />

          {showReadMore && (
            <div className="mt-7 flex justify-center sm:mt-8">
              <Button href="/about-us" variant="secondary" size="md">
                Read more
              </Button>
            </div>
          )}
        </ScrollParallax>

        <ScrollParallax
          offset={24}
          className="relative mx-auto mt-10 max-w-5xl sm:mt-14 md:pb-8"
        >
          {(image1Src || image2Src || image3Src) && (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-5 sm:grid-rows-2 sm:gap-4">
              {image1Src && (
                <div className="relative col-span-2 min-h-[240px] overflow-hidden rounded-tl-[3rem] rounded-br-[2rem] sm:col-span-3 sm:row-span-2 sm:min-h-[440px] sm:rounded-tl-[5rem] sm:rounded-br-[3rem]">
                  <Image
                    src={image1Src}
                    alt={title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 60vw, 500px"
                    className="object-cover transition duration-700 hover:scale-105"
                  />
                </div>
              )}

              {image2Src && (
                <div className="relative col-span-1 min-h-[150px] overflow-hidden rounded-tr-[2rem] sm:col-span-2 sm:min-h-[210px] sm:rounded-tr-[3rem]">
                  <Image
                    src={image2Src}
                    alt={title}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 40vw, 350px"
                    className="object-cover transition duration-700 hover:scale-105"
                  />
                </div>
              )}

              {image3Src && (
                <div className="relative col-span-1 min-h-[150px] overflow-hidden rounded-bl-[2rem] sm:col-span-2 sm:min-h-[210px] sm:rounded-bl-[3rem]">
                  <Image
                    src={image3Src}
                    alt={title}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 40vw, 350px"
                    className="object-cover transition duration-700 hover:scale-105"
                  />
                </div>
              )}
            </div>
          )}

          {(foundationYear || foundationTitle || foundationSubtitle || currentValue) && (
            <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between md:mt-0">
              {(foundationYear || foundationTitle || foundationSubtitle) && (
                <div className="flex items-center gap-4 rounded-2xl bg-optimus-navy px-5 py-4 text-white md:absolute md:-bottom-2 md:left-6 md:rounded-l-none md:rounded-r-2xl md:px-6 lg:left-8">
                  {foundationYear && (
                    <div className="text-3xl font-semibold text-white sm:text-4xl lg:text-5xl">
                      {foundationYear}
                    </div>
                  )}
                  <div>
                    {foundationTitle && (
                      <p className="text-sm font-semibold">{foundationTitle}</p>
                    )}
                    {foundationSubtitle && (
                      <p className="mt-0.5 text-xs text-white/65">
                        {foundationSubtitle}
                      </p>
                    )}
                  </div>
                </div>
              )}

              {currentValue && (
                <div className="z-10 rounded-2xl border border-white/60 bg-white/85 px-5 py-4 shadow-lg backdrop-blur-md md:absolute md:-bottom-2 md:right-4 md:min-w-[230px] md:px-6 lg:-right-4 xl:-right-8">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentValue}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.3 }}
                      className="flex items-center gap-3.5"
                    >
                      <OptimusCrossIcon />
                      <span className="font-display text-lg font-semibold text-optimus-ink sm:text-xl lg:text-2xl">
                        {currentValue}
                      </span>
                    </motion.div>
                  </AnimatePresence>
                </div>
              )}
            </div>
          )}
        </ScrollParallax>
      </div>
    </section>
  );
}
