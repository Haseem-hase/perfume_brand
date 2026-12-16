import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function ScentsOfColoursSection() {
  return (
    <section
      aria-labelledby="scents-of-colours-heading"
      className="relative w-full overflow-hidden bg-[#0B0B0D]"
    >
      <video
        src="/assets/Videos/find.mp4"
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        className="block h-auto min-h-[380px] w-full object-cover sm:min-h-[460px] md:min-h-0"
      />

      {/* Editorial gradient scrim for crisp contrast on the left */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0B0B0D]/80 via-[#0B0B0D]/40 to-transparent"
      />

      {/* Left-centered editorial overlay */}
      <div className="absolute inset-0 z-10 flex items-center">
        <div className="w-full px-6 sm:px-10 lg:px-16 xl:px-20">
          <div className="max-w-xl lg:max-w-3xl text-left">
            {/* <p className="text-[11px] font-bold uppercase tracking-[0.26em] text-[#C8A464] sm:text-xs md:text-sm lg:text-base">
              The Chromatic Collection
            </p> */}

            <h2
              id="scents-of-colours-heading"
              className="mt-3 text-4xl font-bold uppercase leading-[0.95] tracking-tight text-white sm:text-5xl md:text-7xl lg:text-8xl xl:text-[7.5rem] 2xl:text-[8.5rem]"
            >
              Scents of
              <br />
              Colours
            </h2>

            <p className="mt-4 max-w-[38ch] text-sm font-medium leading-relaxed text-[#F5EFE6]/90 sm:text-base md:mt-5 md:text-xl md:font-semibold lg:max-w-[42ch] lg:text-2xl xl:text-[1.65rem]">
              <Link
                href="/find-your-scent"
                aria-label="Find your scent — Every shade holds a mood. Step into our chromatic spectrum and uncover the fragrance crafted for your aura."
                className="group inline transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8A464]"
              >
                Every shade holds a mood. Step into our chromatic spectrum and
                uncover the fragrance crafted for your{" "}
                <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                  aura.
                  <ArrowUpRight
                    aria-hidden="true"
                    className="inline-block h-4 w-4 text-[#C8A464] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 sm:h-5 sm:w-5 lg:h-6 lg:w-6"
                    strokeWidth={2}
                  />
                </span>
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
