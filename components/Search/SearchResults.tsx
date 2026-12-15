"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import type { PerfumeGender } from "@/types/perfume.types";
import type { GlobalSearchResponse } from "@/types/search.types";

export interface NavigableSearchTarget {
  href: string;
}

interface SearchResultsProps {
  query: string;
  isSingleChar: boolean;
  isLoading: boolean;
  errorMessage: string | null;
  results: GlobalSearchResponse | null;
  activeIndex: number;
  reducedMotion: boolean;
  onSelect: () => void;
  onHoverIndex: (index: number) => void;
}

function formatGenderLabel(gender: PerfumeGender | null | undefined): string | null {
  if (gender === "him") return "For Him";
  if (gender === "her") return "For Her";
  if (gender === "unisex") return "Unisex";
  return null;
}

function formatPrice(value: number): string {
  return Number.isInteger(value) ? String(value) : value.toFixed(2);
}

export function buildFlatNavigableTargets(
  results: GlobalSearchResponse | null
): NavigableSearchTarget[] {
  if (!results) return [];

  return [
    ...results.products.map((product) => ({
      href: `/collections/${encodeURIComponent(product.slug)}`,
    })),
    ...results.categories.map((category) => ({
      href: `/collections?category=${encodeURIComponent(category.slug)}`,
    })),
    ...results.pages.map((page) => ({
      href: page.url,
    })),
  ];
}

export default function SearchResults({
  query,
  isSingleChar,
  isLoading,
  errorMessage,
  results,
  activeIndex,
  reducedMotion,
  onSelect,
  onHoverIndex,
}: SearchResultsProps) {
  if (isSingleChar) {
    return (
      <p className="py-4 text-sm text-neutral-500">
        Type at least 2 characters to search Olour Perfumes.
      </p>
    );
  }

  if (isLoading) {
    return (
      <div className="space-y-3 py-2" aria-busy="true" aria-label="Searching">
        <div className="h-3 w-28 animate-pulse rounded bg-neutral-100" />
        {[0, 1, 2].map((skeleton) => (
          <div
            key={skeleton}
            className="flex items-center gap-3.5 rounded-lg px-2 py-2"
          >
            <div className="h-12 w-12 shrink-0 animate-pulse rounded-lg bg-neutral-100" />
            <div className="flex-1 space-y-2">
              <div className="h-3.5 w-40 animate-pulse rounded bg-neutral-100" />
              <div className="h-3 w-24 animate-pulse rounded bg-neutral-100" />
            </div>
            <div className="h-3.5 w-14 animate-pulse rounded bg-neutral-100" />
          </div>
        ))}
      </div>
    );
  }

  if (errorMessage && (!results || results.pages.length === 0)) {
    return <p className="py-4 text-sm text-neutral-600">{errorMessage}</p>;
  }

  if (!results || results.totalCount === 0) {
    return (
      <p className="py-4 text-sm text-neutral-500">
        No results found. Try a different keyword.
      </p>
    );
  }

  const productOffset = 0;
  const categoryOffset = results.products.length;
  const pageOffset = results.products.length + results.categories.length;

  return (
    <motion.div
      key={results.query || query}
      initial={reducedMotion ? false : { opacity: 0, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={reducedMotion ? { duration: 0 } : { duration: 0.2 }}
      className="space-y-7"
    >
      {(errorMessage || results.partialFailure) && (
        <p className="text-xs text-neutral-500">
          Product catalogue search is temporarily unavailable. Showing matching
          site pages.
        </p>
      )}

      {/* Suggested Products */}
      {results.products.length > 0 && (
        <section aria-label="Suggested Products">
          <h2 className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-neutral-400">
            Suggested Products
          </h2>
          <ul className="divide-y divide-neutral-100">
            {results.products.map((product, index) => {
              const flatIndex = productOffset + index;
              const isActive = activeIndex === flatIndex;
              const genderLabel = formatGenderLabel(product.gender);
              const metaParts = [product.category.name, genderLabel].filter(
                Boolean
              );

              return (
                <li key={product._id}>
                  <Link
                    href={`/collections/${encodeURIComponent(product.slug)}`}
                    onClick={onSelect}
                    onMouseEnter={() => onHoverIndex(flatIndex)}
                    className={`group flex min-h-[56px] items-center gap-3.5 rounded-lg px-2.5 py-2 transition-colors ${
                      isActive
                        ? "bg-neutral-100/80"
                        : "hover:bg-neutral-100/60"
                    }`}
                  >
                    <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-neutral-100">
                      {product.imageUrl ? (
                        <Image
                          src={product.imageUrl}
                          alt={product.imageAlt}
                          fill
                          sizes="48px"
                          className="object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center text-[10px] text-neutral-400">
                          Olour
                        </div>
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <p
                        className={`truncate text-sm sm:text-base font-semibold transition-colors ${
                          isActive
                            ? "text-[#8A9F6A]"
                            : "text-neutral-900 group-hover:text-[#8A9F6A]"
                        }`}
                      >
                        {product.name}
                      </p>
                      <p className="truncate text-xs text-neutral-500 capitalize">
                        {metaParts.join(" · ")}
                      </p>
                    </div>

                    {product.price !== null && (
                      <div className="shrink-0 text-right">
                        <span className="text-sm sm:text-base font-medium text-neutral-900">
                          ₹{formatPrice(product.price)}
                        </span>
                        {product.originalPrice !== null &&
                          product.originalPrice > product.price && (
                            <span className="ml-1.5 text-xs text-neutral-400 line-through">
                              ₹{formatPrice(product.originalPrice)}
                            </span>
                          )}
                      </div>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      {/* Categories */}
      {results.categories.length > 0 && (
        <section aria-label="Categories">
          <h2 className="mb-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-neutral-400">
            Categories
          </h2>
          <ul className="space-y-1">
            {results.categories.map((category, index) => {
              const flatIndex = categoryOffset + index;
              const isActive = activeIndex === flatIndex;

              return (
                <li key={category._id}>
                  <Link
                    href={`/collections?category=${encodeURIComponent(
                      category.slug
                    )}`}
                    onClick={onSelect}
                    onMouseEnter={() => onHoverIndex(flatIndex)}
                    className={`group flex min-h-[42px] items-center justify-between rounded-lg px-2.5 py-2 transition-colors ${
                      isActive
                        ? "bg-neutral-100/80 text-[#8A9F6A]"
                        : "text-neutral-800 hover:bg-neutral-100/60 hover:text-[#8A9F6A]"
                    }`}
                  >
                    <span className="text-sm sm:text-base font-medium capitalize">
                      {category.name}
                    </span>
                    <ArrowRight
                      size={14}
                      strokeWidth={1.6}
                      className={`transition-transform duration-200 ${
                        isActive
                          ? "translate-x-0.5 text-[#8A9F6A]"
                          : "text-neutral-400 group-hover:translate-x-0.5 group-hover:text-[#8A9F6A]"
                      }`}
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      {/* Static Pages */}
      {results.pages.length > 0 && (
        <section aria-label="Pages">
          <h2 className="mb-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-neutral-400">
            Pages
          </h2>
          <ul className="space-y-1">
            {results.pages.map((page, index) => {
              const flatIndex = pageOffset + index;
              const isActive = activeIndex === flatIndex;

              return (
                <li key={page.url}>
                  <Link
                    href={page.url}
                    onClick={onSelect}
                    onMouseEnter={() => onHoverIndex(flatIndex)}
                    className={`group flex min-h-[44px] items-center justify-between gap-4 rounded-lg px-2.5 py-2 transition-colors ${
                      isActive
                        ? "bg-neutral-100/80"
                        : "hover:bg-neutral-100/60"
                    }`}
                  >
                    <div className="min-w-0">
                      <p
                        className={`text-sm sm:text-base font-medium transition-colors ${
                          isActive
                            ? "text-[#8A9F6A]"
                            : "text-neutral-800 group-hover:text-[#8A9F6A]"
                        }`}
                      >
                        {page.title}
                      </p>
                      <p className="truncate text-xs text-neutral-500">
                        {page.description}
                      </p>
                    </div>
                    <ArrowRight
                      size={14}
                      strokeWidth={1.6}
                      className={`shrink-0 transition-transform duration-200 ${
                        isActive
                          ? "translate-x-0.5 text-[#8A9F6A]"
                          : "text-neutral-400 group-hover:translate-x-0.5 group-hover:text-[#8A9F6A]"
                      }`}
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      )}
    </motion.div>
  );
}
