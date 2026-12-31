import type { ReactNode } from "react";
import Image from "next/image";

export function PageHero({
  title,
  description,
  image,
  rightSlot,
}: {
  eyebrow?: string;
  title: string;
  description: string;
  image?: string;
  rightSlot?: ReactNode;
}) {
  return (
    <section className="relative flex min-h-[420px] items-end overflow-hidden bg-optimus-navy pb-10 pt-28 text-white sm:min-h-[540px] sm:pb-14 sm:pt-36 lg:min-h-[620px] lg:pb-16 lg:pt-44">
      {image && (
        <>
          <Image
            src={image}
            alt={title}
            fill
            preload
            fetchPriority="high"
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-optimus-navy/90 via-optimus-navy/45 to-optimus-navy/20" />
        </>
      )}
      <div className="relative mx-auto flex w-full max-w-7xl flex-col justify-between gap-6 px-5 sm:gap-8 sm:px-8 lg:flex-row lg:items-end lg:px-10 xl:px-14">
        <div className="max-w-3xl">
          <h1 className="font-display mt-3 text-balance text-3xl font-semibold leading-[1.1] tracking-tight text-white sm:mt-5 sm:text-5xl lg:text-6xl xl:text-7xl">
            {title}
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-6 text-white/85 sm:mt-5 sm:text-base sm:text-white/80">
            {description}
          </p>
        </div>
        {rightSlot && <div className="hidden shrink-0 lg:block">{rightSlot}</div>}
      </div>
    </section>
  );
}
