"use client";

import LogoLoop from "@/components/ui/LogoLoop";

const HIGHLIGHTS = [
  "12-hour long-lasting guarantee",
  "3-day return or exchange",
  "Made for Indian weather",
  "All-India Cash on Delivery",
];

export default function MarqueeBanner({paused=false}:{paused?:boolean}) {
  return (
    <div className="w-full bg-[#050914]/95 py-2 md:py-3 text-white border-t border-white/10">
      <LogoLoop
        items={HIGHLIGHTS}
        speed={paused?0:55}
        hoverSpeed={0}
        gap={36}
        fadeOut
        fadeOutColor="#243727"
        ariaLabel="Olour Perfumes Guarantees"
        renderItem={(text) => (
          <div className="inline-flex items-center gap-9">
            <span className="text-[11px] sm:text-xs md:text-sm font-medium tracking-wide text-white/95">
              {text}
            </span>
            <span
              className="h-3 w-px shrink-0 bg-white/40"
              aria-hidden="true"
            />
          </div>
        )}
      />
    </div>
  );
}
