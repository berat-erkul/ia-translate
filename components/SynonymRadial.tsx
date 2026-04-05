"use client";

import Image from "next/image";

export interface ImageData {
  url: string | null;
  alt: string;
}

interface SynonymRadialProps {
  center: string;
  synonyms: string[];
  images: Record<string, ImageData>;
}

const SLOT_COUNT = 6;

export default function SynonymRadial({
  center,
  synonyms,
  images,
}: SynonymRadialProps) {
  const slots = Array.from({ length: SLOT_COUNT }, (_, i) => synonyms[i] ?? null);

  return (
    <section
      aria-label={`Synonyms for ${center}`}
      className="relative mx-auto aspect-square w-[280px] sm:w-[420px]"
    >
      {/* Center word */}
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="z-10 rounded-full bg-indigo-600 px-5 py-2.5 text-base font-bold text-white shadow-lg transition-transform duration-300 dark:bg-indigo-500 sm:text-xl">
          {center}
        </span>
      </div>

      {/* Surrounding slots */}
      {slots.map((word, i) => {
        if (!word) return null;
        const angle = (360 / SLOT_COUNT) * i - 90; // start from top
        const rad = (angle * Math.PI) / 180;
        // Responsive radius: smaller on mobile
        const radiusMobile = 105;
        const radiusDesktop = 150;
        const img = images[word];

        return (
          <div
            key={word}
            className="absolute flex flex-col items-center gap-1 transition-opacity duration-500 ease-out"
            style={
              {
                "--x-sm": `${Math.cos(rad) * radiusMobile}px`,
                "--y-sm": `${Math.sin(rad) * radiusMobile}px`,
                "--x-lg": `${Math.cos(rad) * radiusDesktop}px`,
                "--y-lg": `${Math.sin(rad) * radiusDesktop}px`,
                left: `calc(50% + var(--slot-x))`,
                top: `calc(50% + var(--slot-y))`,
                transform: "translate(-50%, -50%)",
              } as React.CSSProperties
            }
          >
            {img?.url ? (
              <div className="h-12 w-12 overflow-hidden rounded-lg border border-zinc-200 shadow-sm transition-transform duration-300 hover:scale-110 dark:border-zinc-700 sm:h-16 sm:w-16">
                <Image
                  src={img.url}
                  alt={img.alt}
                  width={64}
                  height={64}
                  className="h-full w-full object-cover"
                />
              </div>
            ) : (
              <div
                className="flex h-12 w-12 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-100 text-xs text-zinc-400 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-500 sm:h-16 sm:w-16"
                aria-label={img === undefined ? `Loading image for ${word}` : `No image for ${word}`}
              >
                {img === undefined ? "…" : "—"}
              </div>
            )}
            <span className="max-w-[72px] truncate rounded-md bg-white/80 px-2 py-0.5 text-xs font-medium text-zinc-800 shadow-sm backdrop-blur dark:bg-zinc-800/80 dark:text-zinc-200 sm:max-w-[80px] sm:text-sm">
              {word}
            </span>
          </div>
        );
      })}
    </section>
  );
}
