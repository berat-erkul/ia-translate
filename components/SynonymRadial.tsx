"use client";

interface SynonymRadialProps {
  center: string;
  synonyms: string[];
}

const SLOT_COUNT = 6;
const RADIUS = 130; // px — circle radius for desktop

export default function SynonymRadial({ center, synonyms }: SynonymRadialProps) {
  const slots = Array.from({ length: SLOT_COUNT }, (_, i) => synonyms[i] ?? null);

  return (
    <div className="relative mx-auto aspect-square w-[320px] sm:w-[360px]">
      {/* Center word */}
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="z-10 rounded-full bg-indigo-600 px-5 py-2.5 text-lg font-bold text-white shadow-lg dark:bg-indigo-500 sm:text-xl">
          {center}
        </span>
      </div>

      {/* Surrounding slots */}
      {slots.map((word, i) => {
        if (!word) return null;
        const angle = (360 / SLOT_COUNT) * i - 90; // start from top
        const rad = (angle * Math.PI) / 180;
        const x = Math.cos(rad) * RADIUS;
        const y = Math.sin(rad) * RADIUS;

        return (
          <div
            key={i}
            className="absolute flex items-center justify-center"
            style={{
              left: `calc(50% + ${x}px)`,
              top: `calc(50% + ${y}px)`,
              transform: "translate(-50%, -50%)",
            }}
          >
            <span className="rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-sm font-medium text-zinc-800 shadow-sm transition-transform hover:scale-110 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200 sm:text-base">
              {word}
            </span>
          </div>
        );
      })}
    </div>
  );
}
