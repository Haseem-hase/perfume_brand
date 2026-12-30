"use client";

import HeadingMark from "@/components/ui/HeadingMark";
import HeadingReveal from "./HeadingReveal";
import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react";
import { buildSanityImageUrl } from "@/lib/sanity/imageHelpers";
import {
  ScrollReveal,
  ScrollRevealGroup,
  ScrollRevealItem,
} from "@/components/ui/ScrollReveal";
import type { BestSeller } from "@/types/featuredPerfume.types";

function toTitleCase(str: string) {
  return str
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function formatBestSellerTitle(name: string) {
  const title = toTitleCase(name);
  return /eau\s+de\s+parfum/i.test(title) ? title : `${title} Eau De Parfum`;
}

interface BestSellersSectionProps {
  products: BestSeller[];
}

export default function BestSellersSection({
  products,
}: BestSellersSectionProps) {
  return (
    <section id="best-sellers" className="px-10">
      <div className="mx-auto">
        {/* Section Header */}
        <ScrollReveal>
          <h2 className="chapter text-3xl font-bold tracking-tight md:text-5xl uppercase mb-6 md:mb-10 text-center"
          >
            <HeadingMark name="crown" />
            <HeadingReveal><span>Best</span>{" "}<em>Sellers</em></HeadingReveal>
          </h2>
        </ScrollReveal>

        {products.length === 0 ? (
          <p className="py-6 text-center text-sm text-neutral-500">
            No best sellers available.
          </p>
        ) : (
          <ScrollRevealGroup className="seller-grid">
            {products.map((product) => {
              const mainImageUrl = buildSanityImageUrl(product.mainImage, {
                width: 500,
                height: 500,
                quality: 80,
              });
              const hoverImageUrl = buildSanityImageUrl(product.hoverImage, {
                width: 500,
                height: 500,
                quality: 80,
              });
              const formattedPrice =
                product.price !== null ? `₹${product.price.toFixed(2)}` : null;

              return (
                <ScrollRevealItem
                  key={product._id}
                  className="min-w-0"
                >
                  <Link
                    href={`/collections/${encodeURIComponent(product.slug)}`}
                    className="group block w-full cursor-pointer"
                  >
                  {/* Product Image Container */}
                  <div className="relative aspect-square overflow-hidden rounded-lg bg-[var(--mist)] mb-3">
                    {mainImageUrl ? (
                      <Image
                        src={mainImageUrl}
                        alt={product.mainImage?.altText || product.name}
                        fill
                        loading="lazy"
                        sizes="(max-width: 767px) 46vw, 24vw"
                        className={`object-cover transition-all duration-500 group-hover:scale-105 ${
                          hoverImageUrl
                            ? "group-hover:opacity-0 group-focus-visible:opacity-0"
                            : ""
                        }`}
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-xs text-neutral-400">
                        Image unavailable
                      </div>
                    )}

                    {hoverImageUrl && (
                      <Image
                        src={hoverImageUrl}
                        alt={product.hoverImage?.altText || ""}
                        fill
                        loading="lazy"
                        sizes="(max-width: 767px) 46vw, 24vw"
                        className="object-cover opacity-0 transition-all duration-500 group-hover:scale-105 group-hover:opacity-100 group-focus-visible:opacity-100"
                      />
                    )}

                  </div>

                  {/* Product Details */}
                  <div className="space-y-1 text-left">
                    <h3 className="text-sm font-medium text-[#262522] group-hover:text-[var(--leaf)] transition-colors">
                      {formatBestSellerTitle(product.name)}
                    </h3>
                    {formattedPrice !== null && (
                      <p className="text-sm font-normal text-[#262522]">
                        {formattedPrice}
                      </p>
                    )}

                    {/* 5-Star Rating + Review Count */}
                    <div className="flex items-center gap-1.5 pt-0.5">
                      <div className="flex items-center gap-0.5">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`h-3 w-3 ${
                              i < Math.floor(product.rating)
                                ? "fill-[#262522] text-[#262522]"
                                : "fill-neutral-300 text-neutral-300"
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-xs text-neutral-500">
                        ({product.reviews})
                      </span>
                    </div>
                  </div>
                </Link>
              </ScrollRevealItem>
              );
            })}
          </ScrollRevealGroup>
        )}
      </div>
    </section>
  );
}
