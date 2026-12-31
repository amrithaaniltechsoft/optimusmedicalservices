"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { ScrollParallax } from "@/components/ui/ScrollMotion";

export interface CompanyScaleStat {
  target: number;
  suffix: string;
  label: string;
}

export interface CompanyScaleData {
  eyebrow: string;
  title: string;
  description: string;
  buttonLabel: string;
  stats: CompanyScaleStat[];
}

function AnimatedStatNumber({ target, suffix }: { target: number; suffix: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, target, {
      duration: 1.6,
      ease: "easeOut",
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });
    return () => controls.stop();
  }, [inView, target]);

  return (
    <p ref={ref} className="stat-number relative text-4xl font-semibold text-white sm:text-5xl lg:text-6xl">
      {display.toLocaleString()}
      {suffix}
    </p>
  );
}

function StatAbstractIcon({ index }: { index: number }) {
  const variant = index % 4;
  if (variant === 0) {
    return (
      <svg width="110" height="110" viewBox="0 0 110 110" fill="none" className="pointer-events-none absolute -bottom-3 -right-3 text-white/[0.07]">
        <circle cx="85" cy="85" r="55" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="85" cy="85" r="35" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="85" cy="85" r="15" stroke="#8FC642" strokeOpacity="0.35" strokeWidth="1.5" />
      </svg>
    );
  }
  if (variant === 1) {
    return (
      <svg width="110" height="110" viewBox="0 0 110 110" fill="none" className="pointer-events-none absolute -bottom-3 -right-3 text-white/[0.07]">
        <rect x="35" y="35" width="60" height="60" rx="14" stroke="currentColor" strokeWidth="1.5" />
        <rect x="55" y="55" width="40" height="40" rx="10" stroke="#8FC642" strokeOpacity="0.35" strokeWidth="1.5" />
      </svg>
    );
  }
  if (variant === 2) {
    return (
      <svg width="110" height="110" viewBox="0 0 110 110" fill="none" className="pointer-events-none absolute -bottom-3 -right-3 text-white/[0.07]">
        <path d="M25 95L95 25" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M50 95L95 50" stroke="#8FC642" strokeOpacity="0.35" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M75 95L95 75" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg width="110" height="110" viewBox="0 0 110 110" fill="none" className="pointer-events-none absolute -bottom-3 -right-3 text-white/[0.07]">
      <path d="M20 75H42L52 50L64 88L74 62L84 75H105" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="84" cy="75" r="4" stroke="#8FC642" strokeOpacity="0.4" strokeWidth="1.5" />
    </svg>
  );
}

export function CompanyScale({
  eyebrow,
  title,
  description,
  buttonLabel,
  stats,
}: CompanyScaleData) {
  return (
    <section className="relative overflow-hidden bg-optimus-navy py-16 text-white sm:py-24 lg:py-32">
      <div className="pointer-events-none absolute -right-40 -top-40 size-[500px] rounded-full border border-white/10" />
      <div className="pointer-events-none absolute -right-20 -top-20 size-[350px] rounded-full border border-white/10" />
      <div className="pointer-events-none absolute -left-24 -top-44 h-88 w-[520px] rounded-full bg-optimus-green/25 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-44 -right-24 h-88 w-[520px] rounded-full bg-optimus-green/25 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 xl:px-14">
        <ScrollParallax offset={14} className="flex flex-col justify-between gap-8 sm:gap-10 lg:flex-row lg:items-end lg:gap-8 xl:gap-10">
          <div className="max-w-2xl">
            {eyebrow && (
              <p className="section-kicker mb-4 !text-white sm:mb-5">
                {eyebrow}
              </p>
            )}
            <h2 className="font-display text-balance text-3xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-5xl xl:text-6xl">
              {title}
            </h2>
          </div>

          <div className="flex flex-col items-start gap-6 sm:gap-7 lg:max-w-md lg:items-end lg:text-right">
            {description && (
              <p className="text-sm leading-6 text-white/75">
                {description}
              </p>
            )}

            {buttonLabel && (
              <Button href="/about-us" variant="primary" size="md">
                {buttonLabel}
              </Button>
            )}
          </div>
        </ScrollParallax>

        {stats.length > 0 && (
          <ScrollParallax offset={22} className="mt-10 grid grid-cols-1 gap-4 sm:mt-16 sm:grid-cols-2 lg:grid-cols-12">
            {stats.map((stat, index) => (
              <div
                key={`${stat.label}-${index}`}
                className={`relative flex min-h-[160px] flex-col justify-between overflow-hidden rounded-3xl border border-white/20 p-6 sm:min-h-[190px] sm:p-7 ${
                  index % 4 === 0 || index % 4 === 3 ? "lg:col-span-7" : "lg:col-span-5"
                }`}
              >
                <StatAbstractIcon index={index} />
                <AnimatedStatNumber target={stat.target} suffix={stat.suffix} />
                <p className="relative mt-6 text-base leading-6 text-white/75 sm:mt-10 sm:text-lg sm:text-white/70">
                  {stat.label}
                </p>
              </div>
            ))}
          </ScrollParallax>
        )}
      </div>
    </section>
  );
}
