"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import ProductCard from "./ProductCard";
import { productsData } from "@/lib/productsData";

const sorts = {
  featured: "Featured",
  low: "Price: low to high",
  high: "Price: high to low",
} as const;

export default function ProductGrid() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [sort, setSort] = useState<keyof typeof sorts>("featured");

  // Dynamically derive filter pills from your productsData (falls back to ["All"] if none exist yet)
  const categories = useMemo(() => {
    const unique = new Set<string>();
    productsData.forEach((p: any) => {
      const cat = p.family || p.category;
      if (cat) unique.add(cat);
    });
    return ["All", ...Array.from(unique)];
  }, []);

  const filteredProducts = useMemo(() => {
    const filtered = productsData.filter((p: any) => {
      if (selectedCategory === "All") return true;
      return (p.family || p.category) === selectedCategory;
    });

    if (sort === "low") return [...filtered].sort((a, b) => a.price - b.price);
    if (sort === "high") return [...filtered].sort((a, b) => b.price - a.price);
    return filtered;
  }, [selectedCategory, sort]);

  return (
    <section className="relative overflow-x-clip min-h-screen text-neutral-900">
      {/* Left Floral Element Aligned with Collection Title */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 z-0 w-28 sm:w-40 md:w-52 lg:w-60 opacity-20 sm:opacity-25 md:opacity-30"
      >
        <Image
          src="/assets/elements/element1.webp"
          alt=""
          width={941}
          height={1672}
          className="h-auto w-full object-contain mix-blend-multiply"
        />
      </div>

      {/* Right Floral Element Aligned with Collection Title */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 z-0 w-28 sm:w-40 md:w-52 lg:w-60 -scale-x-100 opacity-20 sm:opacity-25 md:opacity-30"
      >
        <Image
          src="/assets/elements/element1.webp"
          alt=""
          width={941}
          height={1672}
          className="h-auto w-full object-contain mix-blend-multiply"
        />
      </div>

      {/* Editorial Hero Header */}
      <div className="relative z-10 mx-auto max-w-7xl px-6 pb-12 pt-16 text-center">
        <h1
          className="mt-4 text-3xl font-bold tracking-tight md:text-5xl uppercase text-[#8A9F6A]"
        >
          The Collection
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-neutral-500 md:text-base">
          Curated compositions, crafted in small batches from rare raw materials. Each one a quiet signature.
        </p>
      </div>

      {/* Filter & Sort Bar */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col gap-4 border-y border-neutral-200 py-4 sm:flex-row sm:items-center sm:justify-between">
          {/* Category Pills */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full border px-4 py-1.5 text-xs uppercase tracking-[0.15em] transition-colors ${
                  selectedCategory === cat
                    ? "border-[#ffffff] bg-[#8A9F6A] text-white"
                    : "border-neutral-200 text-neutral-500 hover:border-neutral-900 hover:text-neutral-900"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Count & Sort Dropdown */}
          {/* <div className="flex items-center gap-4 text-xs uppercase tracking-[0.15em] text-neutral-500">
            <span>{filteredProducts.length} items</span>
            <select
              aria-label="Sort products"
              value={sort}
              onChange={(e) => setSort(e.target.value as keyof typeof sorts)}
              className="cursor-pointer bg-transparent font-medium text-neutral-900 outline-none"
            >
              {Object.entries(sorts).map(([key, label]) => (
                <option key={key} value={key}>
                  {label}
                </option>
              ))}
            </select>
          </div> */}
        </div>

        {/* 4-Column Editorial Product Grid (2 columns on mobile) */}
        <div className="grid grid-cols-2 gap-x-3.5 gap-y-6 py-8 sm:gap-x-8 sm:gap-y-14 sm:py-14 lg:grid-cols-4">
          {filteredProducts.map((product: any, index: number) => (
            <ProductCard
              key={product.id}
              id={product.id}
              name={product.name}
              price={product.price}
              image={product.images[0]}
              category={product.family || product.category}
              notes={product.notes || product.description}
              tag={product.tag}
              priority={index < 4}
            />
          ))}
        </div>
      </div>
    </section>
  );
}