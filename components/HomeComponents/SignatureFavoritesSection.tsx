"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight, Star } from "lucide-react";
import { productsData } from "@/lib/productsData";

function toTitleCase(str: string) {
  return str
    .toLowerCase()
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export default function SignatureFavoritesSection() {
  const sliderRef = useRef<HTMLDivElement>(null);

  const scrollSlider = (direction: "prev" | "next") => {
    const el = sliderRef.current;
    if (!el) return;
    const step = el.clientWidth * 0.75;
    el.scrollBy({
      left: direction === "next" ? step : -step,
      behavior: "smooth",
    });
  };

  return (
    <section className="relative w-full bg-[#0B0B0D] py-16 md:py-20 px-4 sm:px-8 lg:px-14 overflow-hidden">
      <div className="relative mx-auto max-w-[1440px] flex flex-col lg:flex-row lg:items-center gap-8 lg:gap-10">
        {/* Left Arrow Button (Desktop Flanking) */}
        <button
          type="button"
          onClick={() => scrollSlider("prev")}
          aria-label="Previous favorites"
          className="hidden lg:flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#C8A464]/50 bg-[#141417] text-white transition-all hover:border-[#C8A464] hover:bg-[#C8A464] hover:text-[#0B0B0D] cursor-pointer"
        >
          <ChevronLeft className="h-4 w-4" strokeWidth={1.8} />
        </button>

        {/* Left Editorial Column */}
        <div className="lg:w-64 xl:w-72 shrink-0 text-left">
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#C8A464]">
            House Signatures
          </p>
          <h2 className="mt-3 text-4xl sm:text-5xl font-bold tracking-tight uppercase text-white leading-[1.02]">
            Collector&apos;s
            <br />
            Favorites
          </h2>
          <p className="mt-4 max-w-[24ch] text-sm leading-relaxed text-neutral-400">
            Loved by fragrance connoisseurs around the world.
          </p>

          <div className="mt-7 flex items-center gap-3">
            <Link
              href="/collections"
              className="group inline-flex items-center gap-2 rounded-full border border-[#C8A464]/60 px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F5EFE6] transition-all hover:border-[#C8A464] hover:bg-[#C8A464] hover:text-[#0B0B0D]"
            >
              Shop Signatures
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                strokeWidth={1.8}
              />
            </Link>

            {/* Mobile / Tablet Arrows */}
            <div className="flex lg:hidden items-center gap-2 ml-auto">
              <button
                type="button"
                onClick={() => scrollSlider("prev")}
                aria-label="Previous favorites"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#C8A464]/50 bg-[#141417] text-white transition-colors hover:bg-[#C8A464] hover:text-[#0B0B0D] cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollSlider("next")}
                aria-label="Next favorites"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#C8A464]/50 bg-[#141417] text-white transition-colors hover:bg-[#C8A464] hover:text-[#0B0B0D] cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Horizontal Scrollable Perfume Cards Track */}
        <div
          ref={sliderRef}
          className="flex-1 min-w-0 flex gap-5 overflow-x-auto scrollbar-hide snap-x snap-mandatory scroll-smooth pb-1"
        >
          {productsData.map((product) => (
            <Link
              key={product.id}
              href={`/collections/${product.id}`}
              className="group shrink-0 snap-start w-[72%] sm:w-[46%] md:w-[31%] xl:w-[calc((100%-3.75rem)/4)] overflow-hidden rounded-2xl border border-white/10 bg-[#131316] transition-all duration-300 hover:border-[#C8A464]/50"
            >
              {/* Product Image */}
              <div className="relative aspect-square w-full overflow-hidden bg-[#1A1A1E]">
                <Image
                  src={product.images[0]}
                  alt={product.name}
                  fill
                  sizes="(max-width: 640px) 72vw, (max-width: 1024px) 33vw, 20vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Centered Metadata */}
              <div className="px-4 py-5 text-center">
                <h3 className="text-base font-semibold text-white truncate transition-colors group-hover:text-[#C8A464]">
                  {toTitleCase(product.name)}
                </h3>

                {/* Gold Star Rating & Count */}
                <div className="mt-2 flex items-center justify-center gap-1.5">
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`h-3 w-3 ${
                          i < Math.floor(product.rating)
                            ? "fill-[#E2A93B] text-[#E2A93B]"
                            : "fill-neutral-700 text-neutral-700"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-[11px] text-neutral-400">
                    ({product.reviews})
                  </span>
                </div>

                {/* Price */}
                <p className="mt-2 text-sm font-semibold text-white">
                  ${product.price.toFixed(2)}
                </p>
              </div>
            </Link>
          ))}
        </div>

        {/* Right Arrow Button (Desktop Flanking) */}
        <button
          type="button"
          onClick={() => scrollSlider("next")}
          aria-label="Next favorites"
          className="hidden lg:flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#C8A464]/50 bg-[#141417] text-white transition-all hover:border-[#C8A464] hover:bg-[#C8A464] hover:text-[#0B0B0D] cursor-pointer"
        >
          <ChevronRight className="h-4 w-4" strokeWidth={1.8} />
        </button>
      </div>
    </section>
  );
}
