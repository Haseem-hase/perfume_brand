"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Heart, Star } from "lucide-react";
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
  const [wishlisted, setWishlisted] = useState<string[]>([]);

  const toggleWishlist = (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setWishlisted((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section className="px-10">
      <div className="mx-auto">
        {/* Section Header */}
        <ScrollReveal>
          <h2
            className="text-3xl font-bold tracking-tight md:text-5xl uppercase mb-6 md:mb-10 text-center"
            style={{ color: "#8A9F6A" }}
          >
            Best Sellers
          </h2>
        </ScrollReveal>

        {products.length === 0 ? (
          <p className="py-6 text-center text-sm text-neutral-500">
            No best sellers available.
          </p>
        ) : (
          /* 6-Column Best Sellers Grid (Horizontally Scrollable on Mobile) */
          <ScrollRevealGroup className="flex flex-nowrap overflow-x-auto scrollbar-hide snap-x snap-mandatory gap-4 -mx-10 px-10 pb-2 md:mx-0 md:px-0 md:pb-0 md:overflow-visible md:grid md:grid-cols-3 lg:grid-cols-6 md:gap-5">
            {products.map((product) => {
              const isLiked = wishlisted.includes(product._id);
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
                  className="w-[60%] sm:w-[38%] shrink-0 snap-start md:w-auto"
                >
                  <Link
                    href={`/collections/${encodeURIComponent(product.slug)}`}
                    className="group block w-full cursor-pointer"
                  >
                  {/* Product Image Container */}
                  <div className="relative aspect-square overflow-hidden rounded-lg bg-[#FAF3EE] mb-3">
                    {mainImageUrl ? (
                      <Image
                        src={mainImageUrl}
                        alt={product.mainImage?.altText || product.name}
                        fill
                        loading="lazy"
                        sizes="(max-width: 640px) 60vw, (max-width: 1024px) 38vw, 16vw"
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
                        sizes="(max-width: 640px) 60vw, (max-width: 1024px) 38vw, 16vw"
                        className="object-cover opacity-0 transition-all duration-500 group-hover:scale-105 group-hover:opacity-100 group-focus-visible:opacity-100"
                      />
                    )}

                    {/* Wishlist Heart Icon */}
                    {/* <button
                      type="button"
                      onClick={(e) => toggleWishlist(product._id, e)}
                      aria-label={
                        isLiked ? "Remove from wishlist" : "Add to wishlist"
                      }
                      className="absolute top-3 right-3 z-10 flex h-8 w-8 items-center justify-center rounded-full text-[#262522] transition-transform duration-200 hover:scale-110"
                    >
                      <Heart
                        className={`h-5 w-5 transition-colors ${
                          isLiked
                            ? "fill-[#8A9F6A] text-[#8A9F6A]"
                            : "text-[#262522]"
                        }`}
                        strokeWidth={1.5}
                      />
                    </button> */}
                  </div>

                  {/* Product Details */}
                  <div className="space-y-1 text-left">
                    <h3 className="text-sm font-medium text-[#262522] truncate group-hover:text-[#8A9F6A] transition-colors">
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
