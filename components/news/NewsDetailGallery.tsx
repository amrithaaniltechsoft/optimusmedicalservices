"use client";

import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ImageLightbox } from "@/components/ui/ImageLightbox";

export function NewsDetailGallery({
  images,
  title,
}: {
  images: string[];
  title: string;
}) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: images.length > 1,
    align: "start",
  });
  const [activeSlide, setActiveSlide] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  useEffect(() => {
    if (!emblaApi) {
      return;
    }

    const onSelect = () => setActiveSlide(emblaApi.selectedScrollSnap());
    onSelect();
    emblaApi.on("select", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi]);

  if (images.length === 0) {
    return null;
  }

  const lightboxImages = images.map((src, index) => ({
    src,
    alt: index === 0 ? title : `${title} - photo ${index + 1}`,
  }));

  return (
    <div>
      <div className="overflow-hidden rounded-3xl" ref={emblaRef}>
        <div className="flex">
          {images.map((src, index) => (
            <div key={`${src}-${index}`} className="min-w-0 shrink-0 grow-0 basis-full">
              <button
                type="button"
                onClick={() => setLightboxIndex(index)}
                aria-label={`View ${title} image ${index + 1} larger`}
                className="group relative block aspect-[16/9] w-full cursor-pointer overflow-hidden rounded-3xl border border-optimus-ink/10 bg-optimus-paper"
              >
                <Image
                  src={src}
                  alt={index === 0 ? title : `${title} - photo ${index + 1}`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  className="object-contain p-2 transition duration-500 group-hover:scale-[1.02]"
                />
              </button>
            </div>
          ))}
        </div>
      </div>

      {images.length > 1 ? (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {images.map((src, index) => (
              <button
                key={`${src}-dot-${index}`}
                type="button"
                onClick={() => emblaApi?.scrollTo(index)}
                aria-label={`Go to image ${index + 1}`}
                className={`h-2 cursor-pointer rounded-full transition-all ${
                  activeSlide === index
                    ? "w-7 bg-optimus-blue"
                    : "w-2 bg-optimus-ink/20"
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={scrollPrev}
              aria-label="Previous image"
              className="flex size-10 cursor-pointer items-center justify-center rounded-full border border-optimus-ink/15 bg-white text-optimus-ink transition hover:border-optimus-ink/35"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={scrollNext}
              aria-label="Next image"
              className="flex size-10 cursor-pointer items-center justify-center rounded-full border border-optimus-ink/15 bg-white text-optimus-ink transition hover:border-optimus-ink/35"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      ) : null}

      <ImageLightbox
        images={lightboxImages}
        selectedIndex={lightboxIndex}
        onChangeIndex={setLightboxIndex}
      />
    </div>
  );
}
