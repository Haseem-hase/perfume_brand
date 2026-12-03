"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Heart, Star } from "lucide-react";
import { productsData } from "@/lib/productsData";

function toTitleCase(str: string) {
  return str
    .toLowerCase()
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export default function BestSellersSection() {
  const [wishlisted, setWishlisted] = useState<number[]>([]);

  const bestSellers = productsData.slice(0, 6);

  const toggleWishlist = (id: number, e: React.MouseEvent) => {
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
        <h2
          className="text-3xl font-bold tracking-tight md:text-5xl uppercase mb-6 md:mb-10 text-center"
          style={{ color: "#8A9F6A" }}
        >
          Best Sellers
        </h2>

        {/* 6-Column Best Sellers Grid (Horizontally Scrollable on Mobile) */}
        <div className="flex flex-nowrap overflow-x-auto scrollbar-hide snap-x snap-mandatory gap-4 -mx-10 px-10 pb-2 md:mx-0 md:px-0 md:pb-0 md:overflow-visible md:grid md:grid-cols-3 lg:grid-cols-6 md:gap-5">
          {bestSellers.map((product) => {
            const isLiked = wishlisted.includes(product.id);
            return (
              <Link
                key={product.id}
                href={`/collections/${product.id}`}
                className="group block w-[60%] sm:w-[38%] shrink-0 snap-start md:w-auto cursor-pointer"
              >
                {/* Product Image Container */}
                <div className="relative aspect-square overflow-hidden rounded-lg bg-[#FAF3EE] mb-3">
                  <Image
                    src={product.images[0]}
                    alt={product.name}
                    fill
                    sizes="(max-width: 640px) 60vw, (max-width: 1024px) 38vw, 16vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />

                  {/* Wishlist Heart Icon */}
                  <button
                    type="button"
                    onClick={(e) => toggleWishlist(product.id, e)}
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
                  </button>
                </div>

                {/* Product Details */}
                <div className="space-y-1 text-left">
                  <h3 className="text-sm font-medium text-[#262522] truncate group-hover:text-[#8A9F6A] transition-colors">
                    {toTitleCase(product.name)} Eau De Parfum
                  </h3>
                  <p className="text-sm font-normal text-[#262522]">
                    ${product.price.toFixed(2)}
                  </p>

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
            );
          })}
        </div>
      </div>
    </section>
  );
}
