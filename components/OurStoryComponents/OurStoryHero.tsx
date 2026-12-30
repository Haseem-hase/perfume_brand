import HeadingMark from "@/components/ui/HeadingMark";
import Image from "next/image";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export default function OurStoryHero() {
  return (
    <section className="relative w-full overflow-hidden -mt-11 flex flex-col p-4 pt-14 md:min-h-screen md:p-10 md:pt-14">
      {/* Rounded Card Container Matching HeroSection Margins */}
      <div className="relative w-full min-h-[380px] sm:min-h-[460px] md:min-h-0 md:flex-1 overflow-hidden rounded-3xl bg-[#F4F2E9] pt-10 sm:pt-14 md:pt-20">
        {/* Perfume Flacons Image Anchored at Bottom */}
        <Image
          src="/assets/Images/our-story-hero-bottles.jpg"
          alt="Olour Perfumes artisanal flacons"
          fill
          priority
          sizes="(max-width: 768px) 100vw, calc(100vw - 5rem)"
          className="object-cover object-bottom"
        />

        {/* Feathered Blur & Soft Fade Behind Top Text Area */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[55%] z-[1] backdrop-blur-md bg-gradient-to-b from-[#F4F2E9]/90 via-[#F4F2E9]/65 to-transparent"
          style={{
            maskImage: "linear-gradient(to bottom, black 55%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, black 55%, transparent 100%)",
          }}
        />

        {/* Centered Editorial Heading & Copy */}
        <ScrollReveal className="relative z-10 mx-auto max-w-3xl px-6 text-center">
          <h1 className="text-5xl font-bold tracking-tight md:text-7xl uppercase text-[#8A9F6A]">
            <HeadingMark name="book" position="center" />
            About Us
          </h1>
          <p className="mx-auto mt-4 sm:mt-5 max-w-xl text-sm sm:text-base leading-relaxed text-[#5C5752]">
            Crafted in small batches from rare botanicals, warm resins, and aged
            woods. Every Olour flacon is composed to settle quietly on skin and
            become an unforgettable signature.
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
