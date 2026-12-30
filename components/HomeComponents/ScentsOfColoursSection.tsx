import HeadingMark from "@/components/ui/HeadingMark";
import HeadingReveal from "./HeadingReveal";
import Link from "next/link";
import { ArrowUpRight, Play } from "lucide-react";
import FeaturesSection from "@/components/HomeComponents/FeaturesSection";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export default function ScentsOfColoursSection() {
  return (
    <section id="colours"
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
        className="block h-auto min-h-[460px] w-full object-cover sm:min-h-[520px] md:min-h-0"
      />

      {/* Editorial gradient scrim for crisp contrast on the left */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0B0B0D]/80 via-[#0B0B0D]/40 to-transparent"
      />

      {/* Left-centered editorial overlay */}
      <div className="absolute inset-0 z-10 flex items-center pb-28 sm:pb-32 md:pb-20">
        <div className="w-full px-4 sm:px-6 md:px-10">
          <ScrollReveal className="max-w-xl lg:max-w-3xl text-left">
            {/* <p className="text-[11px] font-bold uppercase tracking-[0.26em] text-[#C8A464] sm:text-xs md:text-sm lg:text-base">
              The Chromatic Collection
            </p> */}

            <h2
              id="scents-of-colours-heading"
              className="mt-3 text-4xl font-bold uppercase leading-[0.95] tracking-tight text-white sm:text-5xl md:text-7xl lg:text-8xl xl:text-[7.5rem] 2xl:text-[8.5rem]"
            >
              <HeadingMark name="prism" position="start" />
              <HeadingReveal>
                <span>Scents of</span>
                <br />
                <span className="inline-flex items-center gap-[0.22em] whitespace-nowrap">
                  Colours
                  <Link
                    href="/find-your-scent"
                    aria-label="Find your scent"
                    className="group inline-flex h-[0.76em] w-[0.76em] shrink-0 items-center justify-center rounded-full border border-white/30 bg-[#0B0B0D]/25 shadow-[0_8px_32px_rgba(0,0,0,0.3),inset_0_1px_0_rgba(255,255,255,0.3)] backdrop-blur-xl backdrop-saturate-150 transition-all duration-300 hover:scale-105 hover:border-[#C8A464]/80 hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8A464]"
                  >
                    <Play
                      aria-hidden="true"
                      className="ml-[0.04em] h-[0.34em] w-[0.34em] fill-white/90 text-white transition-transform duration-300 group-hover:scale-110"
                      strokeWidth={1.5}
                    />
                  </Link>
                </span>
              </HeadingReveal>
            </h2>

            <p className="mt-3 max-w-[36ch] text-xs font-medium leading-relaxed text-[#F5EFE6]/90 sm:text-sm md:mt-4 md:text-base lg:max-w-[40ch] lg:text-lg">
              <Link
                href="/find-your-scent"
                aria-label="Find your scent — Every shade holds a mood. Step into our chromatic spectrum and uncover the fragrance crafted for your aura."
                className="group inline transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8A464]"
              >
                Every shade holds a mood. Step into our chromatic spectrum and
                uncover the fragrance crafted for your{" "}
                <span className="inline-flex items-center gap-1 whitespace-nowrap">
                  aura.
                  <ArrowUpRight
                    aria-hidden="true"
                    className="inline-block h-3.5 w-3.5 text-[#C8A464] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 sm:h-4 sm:w-4 lg:h-5 lg:w-5"
                    strokeWidth={2}
                  />
                </span>
              </Link>
            </p>
          </ScrollReveal>
        </div>
      </div>

      {/* Compact Features Strip Overlaid at Bottom Edge */}
      <div className="absolute inset-x-0 bottom-0 z-20">
        <FeaturesSection />
      </div>
    </section>
  );
}
