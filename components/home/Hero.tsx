"use client";

import Image from "next/image";
import { ArrowDownRight } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { ScrollParallax } from "@/components/ui/ScrollMotion";
import { fadeUp } from "@/components/ui/motion";

export interface HeroProps {
  imageSrc: string;
  imageAlt: string;
  kicker: string;
  heading: string;
  description: string;
}

export function Hero({
  imageSrc,
  imageAlt,
  kicker,
  heading,
  description,
}: HeroProps) {
  return (
    <section id="home" className="relative min-h-[100svh] overflow-hidden bg-optimus-navy">
      {imageSrc ? (
        <Image
          src={imageSrc}
          alt={imageAlt || heading}
          fill
          preload
          fetchPriority="high"
          sizes="100vw"
          className="object-cover"
        />
      ) : null}
      <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/45 to-black/10 sm:via-black/20 sm:to-transparent" />

      <div className="relative mx-auto flex min-h-[100svh] max-w-7xl items-end px-5 pb-10 pt-24 sm:px-8 sm:pb-12 sm:pt-28 lg:px-10 xl:px-14">
        <ScrollParallax offset={18} className="w-full">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              visible: {
                transition: { staggerChildren: 0.13 },
              },
            }}
            className="flex w-full flex-col justify-between gap-7 text-white sm:gap-10 lg:flex-row lg:items-end lg:gap-8 xl:gap-10"
          >
            <div className="max-w-2xl">
              {kicker && (
                <motion.p variants={fadeUp} className="section-kicker mb-3 !text-white sm:mb-4">
                  {kicker}
                </motion.p>
              )}

              {heading && (
                <motion.h1
                  variants={fadeUp}
                  className="font-display text-balance text-3xl font-semibold leading-[1.1] tracking-tight sm:text-5xl lg:text-5xl xl:text-6xl"
                >
                  {heading}
                </motion.h1>
              )}
            </div>

            <div className="flex flex-col items-start gap-5 sm:gap-6 lg:max-w-md lg:items-end lg:text-right">
              {description && (
                <motion.p
                  variants={fadeUp}
                  className="text-sm leading-6 text-white/85"
                >
                  {description}
                </motion.p>
              )}

              <motion.div
                variants={fadeUp}
                className="flex w-full flex-col items-stretch gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center lg:justify-end"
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
