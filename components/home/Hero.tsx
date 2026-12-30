"use client";

import Image from "next/image";
import { ArrowDownRight } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { ScrollParallax } from "@/components/ui/ScrollMotion";
import { fadeUp } from "@/components/ui/motion";

export interface HeroProps {
  imageSrc?: string;
  imageAlt?: string;
  kicker?: string;
  heading?: string;
  description?: string;
}

export const DEFAULT_HERO_DATA: Required<HeroProps> = {
  imageSrc: "/hero/h6.png",
  imageAlt: "Medical claims verification and healthcare investigation",
  kicker: "Optimus Medical Services",
  heading: "Your Trusted Partner in Claims Verification.",
  description:
    "Investigating. Protecting. Delivering Truth. We specialize in health insurance medical claim investigations, bringing accuracy, integrity and transparency to every verification.",
};

export function Hero({
  imageSrc = DEFAULT_HERO_DATA.imageSrc,
  imageAlt = DEFAULT_HERO_DATA.imageAlt,
  kicker = DEFAULT_HERO_DATA.kicker,
  heading = DEFAULT_HERO_DATA.heading,
  description = DEFAULT_HERO_DATA.description,
}: HeroProps) {
  return (
    <section id="home" className="relative min-h-screen overflow-hidden bg-optimus-navy">
      <Image
        src={imageSrc}
        alt={imageAlt}
        fill
        priority
        unoptimized={imageSrc.startsWith("http")}
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/20 to-transparent" />

      <div className="relative mx-auto flex min-h-screen max-w-7xl items-end px-6 pb-12 pt-28 sm:px-10 lg:px-14">
        <ScrollParallax offset={18} className="w-full">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              visible: {
                transition: { staggerChildren: 0.13 },
              },
            }}
            className="flex w-full flex-col justify-between gap-10 text-white lg:flex-row lg:items-end"
          >
            <div className="max-w-2xl">
              <motion.p variants={fadeUp} className="section-kicker mb-4 !text-white">
                {kicker}
              </motion.p>

              <motion.h1
                variants={fadeUp}
                className="font-display text-balance text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl"
              >
                {heading}
              </motion.h1>

            </div>

            <div className="flex flex-col items-start gap-6 lg:max-w-md lg:items-end lg:text-right">
              <motion.p
                variants={fadeUp}
                className="text-sm leading-6 text-white/85"
              >
                {description}
              </motion.p>

              <motion.div
                variants={fadeUp}
                className="flex flex-wrap items-center gap-3 lg:justify-end"
              >
                <Button href="#about" variant="primary" size="md">
                  Discover Optimus
                </Button>
                <Button
                  href="#services"
                  variant="tertiary"
                  size="md"
                  icon={<ArrowDownRight size={16} />}
                >
                  Explore our services
                </Button>
              </motion.div>
            </div>
          </motion.div>
        </ScrollParallax>
      </div>

    </section>
  );
}
