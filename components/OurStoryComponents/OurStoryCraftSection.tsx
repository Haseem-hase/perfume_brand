import HeadingMark from "@/components/ui/HeadingMark";
import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export default function OurStoryCraftSection() {
  return (
    <section className="relative w-full bg-[#F7F8F3] overflow-x-clip overflow-y-visible py-14 md:py-20">
      {/* Decorative Sage Orbs & Dot (#8A9F6A) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-6 sm:-left-8 -top-12 sm:-top-16 z-20 h-28 w-28 sm:h-36 sm:w-36 rounded-full bg-[#8A9F6A] blur-[12px] opacity-90"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none hidden md:block absolute left-[45%] top-[28%] z-20 h-3.5 w-3.5 rounded-full bg-[#8A9F6A] blur-[1px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
        {/* Left Editorial Text */}
        <ScrollReveal className="lg:col-span-6">
          <h2 className="text-5xl font-bold tracking-tight md:text-5xl xl:text-7xl uppercase text-[#8A9F6A] leading-[1.02]">
            <HeadingMark name="leaf" position="start" />
            Crafted With
            <br />
            Rare Essences
          </h2>

          <div className="mt-6 space-y-4 text-sm sm:text-base leading-relaxed text-[#5C5752] max-w-lg">
            <p>
              Each morning our perfumers blend cold-pressed citrus oils, aged
              sandalwood, and wild floral absolutes in small, measured
              batches—preserving every delicate top note from blossom to bottle.
            </p>
            <p>
              Step inside our boutique atelier to experience bespoke scent
              profiling, layered accords, and signature editions poured fresh for
              every season.
            </p>
          </div>

          <div className="mt-8">
            <Link
              href="/contact-us"
              className="inline-flex items-center justify-center rounded-full bg-[#8A9F6A] px-8 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90 active:scale-95"
            >
              Visit Us
            </Link>
          </div>
        </ScrollReveal>

        {/* Right Side Product Still-Life Image */}
        <ScrollReveal delay={0.08} className="lg:col-span-6">
          <div className="relative aspect-[4/3] lg:aspect-[16/11] w-full overflow-hidden rounded-2xl bg-[#EFECE3]">
            <Image
              src="/assets/Images/perfumepacket.webp"
              alt="Olour Perfumes signature packaging and bottle"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center"
            />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
