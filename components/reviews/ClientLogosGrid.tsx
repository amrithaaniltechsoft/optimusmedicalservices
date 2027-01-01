"use client";

import { useState } from "react";
import Image from "next/image";
import { ImageLightbox } from "@/components/ui/ImageLightbox";
import type { ClientLogoItem } from "@/lib/client-logos";

export function ClientLogosGrid({ logos }: { logos: ClientLogoItem[] }) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const lightboxImages = logos.map((logo) => ({
    src: logo.imageUrl,
    alt: logo.name,
    caption: logo.name !== "Client logo" ? logo.name : null,
  }));

  return (
    <>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
        {logos.map((logo, index) => (
          <button
            key={logo.id}
            type="button"
            onClick={() => setSelectedIndex(index)}
            aria-label={`View ${logo.name} larger`}
            className="group flex h-24 cursor-pointer items-center justify-center rounded-2xl border border-optimus-ink/10 bg-optimus-paper p-4 transition hover:border-optimus-ink/30 hover:bg-white hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-optimus-ink"
          >
            <div className="relative h-full w-full">
              <Image
                src={logo.imageUrl}
                alt={logo.name}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 180px"
                className="object-contain transition-transform duration-200 group-hover:scale-105"
              />
            </div>
          </button>
        ))}
      </div>

      <ImageLightbox
        images={lightboxImages}
        selectedIndex={selectedIndex}
        onChangeIndex={setSelectedIndex}
        prevLabel="Previous client logo"
        nextLabel="Next client logo"
      />
    </>
  );
}
