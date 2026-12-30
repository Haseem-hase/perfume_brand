import HeadingMark from "@/components/ui/HeadingMark";
import Image from "next/image";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export default function OurStoryAtelierSection() {
  return (
    <section className="relative w-full bg-white py-12 md:py-16 px-4 sm:px-6 md:px-10">
      <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 items-stretch">
        {/* Left Image Card */}
        <ScrollReveal className="relative w-full aspect-square lg:aspect-auto lg:min-h-[500px] overflow-hidden rounded-xl bg-[#F7F8F3]">
          <Image
            src="/assets/Images/perfume1.webp"
            alt="Olour Perfumes artisan flacon"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-center"
          />
        </ScrollReveal>

        {/* Right Editorial Info Card */}
        <ScrollReveal
          delay={0.08}
          className="relative rounded-xl bg-[#F7F8F3] px-7 py-10 sm:px-12 sm:py-14 md:px-16 md:py-16 flex flex-col justify-center"
        >
          {/* Decorative Sage Orbs & Dots (#8A9F6A) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-6 -right-4 sm:-top-8 sm:-right-8 h-24 w-24 sm:h-28 sm:w-28 rounded-full bg-[#8A9F6A] blur-[10px] opacity-90"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-3 sm:left-4 top-[56%] h-3.5 w-3.5 rounded-full bg-[#8A9F6A] blur-[1px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-8 bottom-8 h-2.5 w-2.5 rounded-full bg-[#8A9F6A]/85 blur-[0.5px]"
          />

          <div className="relative z-10">
            <h2 className="text-5xl font-bold tracking-tight md:text-6xl xl:text-7xl uppercase text-[#8A9F6A] leading-[1.02]">
              <HeadingMark name="perfume" position="start" />
              Olour
              <br />
              Perfumes
            </h2>

            <p className="mt-5 max-w-md text-sm sm:text-base leading-relaxed text-[#5C5752]">
              Founded on a quiet devotion to raw botanicals and slow maceration,
              our atelier composes small-batch fragrances crafted to linger and
              evolve naturally on skin.
            </p>

            {/* Opening Hours */}
            <div className="mt-7">
              <h3 className="text-sm font-bold text-[#262522] mb-2.5">
                Opening Hours :
              </h3>
              <div className="space-y-1.5 text-sm text-[#5C5752] max-w-xs">
                <div className="flex items-center justify-between gap-6">
                  <span>Monday - Friday</span>
                  <span>09.00 - 16.00</span>
                </div>
                <div className="flex items-center justify-between gap-6">
                  <span>Saturday - Sunday</span>
                  <span>10.00 - 19.00</span>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="mt-8 flex items-center gap-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#5B423D] text-white transition-colors hover:bg-[#8A9F6A]"
              >
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                </svg>
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Twitter"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#5B423D] text-white transition-colors hover:bg-[#8A9F6A]"
              >
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M22.162 5.656a8.384 8.384 0 0 1-2.402.658A4.196 4.196 0 0 0 21.6 4c-.82.488-1.719.83-2.656 1.015a4.182 4.182 0 0 0-7.126 3.814 11.874 11.874 0 0 1-8.62-4.37 4.168 4.168 0 0 0-.566 2.103c0 1.45.738 2.731 1.86 3.481a4.168 4.168 0 0 1-1.894-.523v.052a4.185 4.185 0 0 0 3.355 4.101 4.21 4.21 0 0 1-1.89.072A4.185 4.185 0 0 0 7.97 16.65a8.394 8.394 0 0 1-6.191 1.732 11.83 11.83 0 0 0 6.41 1.88c7.693 0 11.9-6.373 11.9-11.9 0-.18-.005-.362-.013-.54a8.496 8.496 0 0 0 2.087-2.165z" />
                </svg>
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#5B423D] text-white transition-colors hover:bg-[#8A9F6A]"
              >
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M21.582 7.186a2.506 2.506 0 0 0-1.768-1.768C18.254 5 12 5 12 5s-6.254 0-7.814.418A2.506 2.506 0 0 0 2.418 7.186C2 8.746 2 12 2 12s0 3.254.418 4.814a2.506 2.506 0 0 0 1.768 1.768C5.746 19 12 19 12 19s6.254 0 7.814-.418a2.506 2.506 0 0 0 1.768-1.768C22 15.254 22 12 22 12s0-3.254-.418-4.814zM10 15V9l5.2 3-5.2 3z" />
                </svg>
              </a>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
