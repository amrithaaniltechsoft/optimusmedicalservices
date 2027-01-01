"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { ClientLogoItem } from "@/lib/client-logos";

export function ClientLogosGrid({ logos }: { logos: ClientLogoItem[] }) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const selectedLogo = selectedIndex !== null ? logos[selectedIndex] : null;

  useEffect(() => {
    if (selectedIndex === null) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setSelectedIndex(null);
      } else if (event.key === "ArrowRight" && logos.length > 1) {
        setSelectedIndex((prev) =>
          prev === null ? 0 : (prev + 1) % logos.length,
        );
      } else if (event.key === "ArrowLeft" && logos.length > 1) {
        setSelectedIndex((prev) =>
          prev === null ? 0 : (prev - 1 + logos.length) % logos.length,
        );
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedIndex, logos.length]);

  const lightbox =
    selectedLogo && typeof document !== "undefined"
      ? createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={selectedLogo.name}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
            onClick={(event) => {
              if (event.target === event.currentTarget) {
                setSelectedIndex(null);
              }
            }}
          >
            <div className="relative w-full max-w-2xl rounded-3xl border border-optimus-ink/10 bg-white p-6 shadow-2xl sm:p-10">
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Close image preview"
                className="absolute right-4 top-4 flex size-10 cursor-pointer items-center justify-center rounded-full border border-optimus-ink/10 bg-optimus-paper text-optimus-ink transition hover:bg-optimus-ink hover:text-white"
              >
                <X size={18} />
              </button>

              <div className="relative mx-auto h-64 w-full sm:h-80 md:h-96">
                <Image
                  src={selectedLogo.imageUrl}
                  alt={selectedLogo.name}
                  fill
                  sizes="(max-width: 640px) 90vw, 640px"
                  className="object-contain"
                />
              </div>

              {selectedLogo.name && selectedLogo.name !== "Client logo" ? (
                <p className="mt-4 text-center font-display text-base font-semibold text-optimus-ink sm:text-lg">
                  {selectedLogo.name}
                </p>
              ) : null}

              {logos.length > 1 ? (
                <div className="mt-6 flex items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIndex((prev) =>
                        prev === null
                          ? 0
                          : (prev - 1 + logos.length) % logos.length,
                      )
                    }
                    aria-label="Previous client logo"
                    className="flex size-10 cursor-pointer items-center justify-center rounded-full border border-optimus-ink/15 text-optimus-ink transition hover:border-optimus-ink hover:bg-optimus-ink hover:text-white"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIndex((prev) =>
                        prev === null ? 0 : (prev + 1) % logos.length,
                      )
                    }
                    aria-label="Next client logo"
                    className="flex size-10 cursor-pointer items-center justify-center rounded-full border border-optimus-ink/15 text-optimus-ink transition hover:border-optimus-ink hover:bg-optimus-ink hover:text-white"
                  >
                    <ChevronRight size={18} />
                  </button>
                </div>
              ) : null}
            </div>
          </div>,
          document.body,
        )
      : null;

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
      {lightbox}
    </>
  );
}
