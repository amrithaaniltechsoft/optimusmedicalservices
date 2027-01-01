"use client";

import { useEffect } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export interface LightboxImageItem {
  src: string;
  alt: string;
  caption?: string | null;
}

/**
 * Full-screen image preview modal with Escape, backdrop click, and optional prev/next navigation.
 */
export function ImageLightbox({
  images,
  selectedIndex,
  onChangeIndex,
  closeLabel = "Close image preview",
  prevLabel = "Previous image",
  nextLabel = "Next image",
}: {
  images: LightboxImageItem[];
  selectedIndex: number | null;
  onChangeIndex: (index: number | null) => void;
  closeLabel?: string;
  prevLabel?: string;
  nextLabel?: string;
}) {
  const selected = selectedIndex !== null ? images[selectedIndex] : null;

  useEffect(() => {
    if (selectedIndex === null) {
      return;
    }

    const currentIndex = selectedIndex;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onChangeIndex(null);
      } else if (event.key === "ArrowRight" && images.length > 1) {
        onChangeIndex((currentIndex + 1) % images.length);
      } else if (event.key === "ArrowLeft" && images.length > 1) {
        onChangeIndex((currentIndex - 1 + images.length) % images.length);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedIndex, images.length, onChangeIndex]);

  if (!selected || typeof document === "undefined") {
    return null;
  }

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={selected.alt}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onChangeIndex(null);
        }
      }}
    >
      <div className="relative w-full max-w-3xl rounded-3xl border border-optimus-ink/10 bg-white p-6 shadow-2xl sm:p-10">
        <button
          type="button"
          onClick={() => onChangeIndex(null)}
          aria-label={closeLabel}
          className="absolute right-4 top-4 flex size-10 cursor-pointer items-center justify-center rounded-full border border-optimus-ink/10 bg-optimus-paper text-optimus-ink transition hover:bg-optimus-ink hover:text-white"
        >
          <X size={18} />
        </button>

        <div className="relative mx-auto h-64 w-full sm:h-80 md:h-[28rem]">
          <Image
            src={selected.src}
            alt={selected.alt}
            fill
            sizes="(max-width: 768px) 92vw, 768px"
            className="object-contain"
          />
        </div>

        {selected.caption ? (
          <p className="mt-4 text-center font-display text-base font-semibold text-optimus-ink sm:text-lg">
            {selected.caption}
          </p>
        ) : null}

        {images.length > 1 && selectedIndex !== null ? (
          <div className="mt-6 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() =>
                onChangeIndex((selectedIndex - 1 + images.length) % images.length)
              }
              aria-label={prevLabel}
              className="flex size-10 cursor-pointer items-center justify-center rounded-full border border-optimus-ink/15 text-optimus-ink transition hover:border-optimus-ink hover:bg-optimus-ink hover:text-white"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={() => onChangeIndex((selectedIndex + 1) % images.length)}
              aria-label={nextLabel}
              className="flex size-10 cursor-pointer items-center justify-center rounded-full border border-optimus-ink/15 text-optimus-ink transition hover:border-optimus-ink hover:bg-optimus-ink hover:text-white"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        ) : null}
      </div>
    </div>,
    document.body,
  );
}
