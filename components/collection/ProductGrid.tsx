import HeadingMark from "@/components/ui/HeadingMark";
import Image from "next/image";
import Link from "next/link";
import ProductCard from "./ProductCard";
import {
  ScrollReveal,
  ScrollRevealGroup,
  ScrollRevealItem,
} from "@/components/ui/ScrollReveal";
import { buildSanityImageUrl } from "@/lib/sanity/imageHelpers";
import type { Category } from "@/types/category.types";
import type { PerfumeGender, PerfumeListItem } from "@/types/perfume.types";

interface ProductGridProps {
  perfumes: PerfumeListItem[];
  categories: Category[];
  selectedCategorySlug?: string;
  selectedGender?: PerfumeGender;
  preservedSearchParams?: [string, string][];
}

function buildCollectionsHref({
  category,
  gender,
  preservedSearchParams = [],
}: {
  category?: string;
  gender?: PerfumeGender;
  preservedSearchParams?: [string, string][];
}) {
  const params = new URLSearchParams();
  for (const [key, value] of preservedSearchParams) {
    params.append(key, value);
  }
  if (category) params.set("category", category);
  if (gender) params.set("gender", gender);
  const query = params.toString();
  return query ? `/collections?${query}` : "/collections";
}

export default function ProductGrid({
  perfumes,
  categories,
  selectedCategorySlug,
  selectedGender,
  preservedSearchParams = [],
}: ProductGridProps) {
  const activeCategory = selectedCategorySlug?.trim() || undefined;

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
      <ScrollReveal className="relative z-10 mx-auto max-w-7xl px-6 pb-12 pt-16 text-center">
        <h1 className="mt-4 text-3xl font-bold tracking-tight md:text-5xl uppercase text-[#8A9F6A]">
          <HeadingMark name="duo" position="center" />
          The Collection
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-neutral-500 md:text-base">
          Curated compositions, crafted in small batches from rare raw materials. Each one a quiet signature.
        </p>
      </ScrollReveal>

      {/* Filter Bar */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
        <ScrollReveal
          delay={0.06}
          className="flex flex-col gap-4 border-y border-neutral-200 py-4 sm:flex-row sm:items-center sm:justify-center"
        >
          {/* Category Pills */}
          <nav
            aria-label="Collection categories"
            className="flex flex-nowrap overflow-x-auto scrollbar-hide -mx-4 px-4 sm:mx-0 sm:px-0 sm:overflow-visible sm:flex-wrap sm:justify-center gap-2"
          >
            <Link
              href={buildCollectionsHref({
                category: undefined,
                gender: selectedGender,
                preservedSearchParams,
              })}
              className={`shrink-0 whitespace-nowrap rounded-full border px-4 py-1.5 text-xs uppercase tracking-[0.15em] transition-colors ${
                !activeCategory
                  ? "border-[#ffffff] bg-[#8A9F6A] text-white"
                  : "border-neutral-200 text-neutral-500 hover:border-neutral-900 hover:text-neutral-900"
              }`}
            >
              All
            </Link>

            {categories.map((cat) => {
              const isSelected = activeCategory === cat.slug;
              return (
                <Link
                  key={cat._id}
                  href={buildCollectionsHref({
                    category: cat.slug,
                    gender: selectedGender,
                    preservedSearchParams,
                  })}
                  className={`shrink-0 whitespace-nowrap rounded-full border px-4 py-1.5 text-xs uppercase tracking-[0.15em] transition-colors ${
                    isSelected
                      ? "border-[#ffffff] bg-[#8A9F6A] text-white"
                      : "border-neutral-200 text-neutral-500 hover:border-neutral-900 hover:text-neutral-900"
                  }`}
                >
                  {cat.name}
                </Link>
              );
            })}
          </nav>
        </ScrollReveal>

        {/* 4-Column Editorial Product Grid (2 columns on mobile) */}
        {perfumes.length === 0 ? (
          <div className="py-16 text-center text-sm text-neutral-500 md:text-base">
            No perfumes found in this collection.
          </div>
        ) : (
          <ScrollRevealGroup
            key={`${activeCategory ?? "all"}-${selectedGender ?? "all"}`}
            stagger={0.05}
            className="grid grid-cols-2 gap-x-3.5 gap-y-6 py-8 sm:gap-x-8 sm:gap-y-14 sm:py-14 lg:grid-cols-4"
          >
            {perfumes.map((perfume, index) => {
              const mainImageUrl = buildSanityImageUrl(perfume.mainImage, {
                width: 600,
                height: 750,
                quality: 80,
              });
              const hoverImageUrl = buildSanityImageUrl(perfume.hoverImage, {
                width: 600,
                height: 750,
                quality: 80,
              });

              return (
                <ScrollRevealItem key={perfume._id}>
                  <ProductCard
                    slug={perfume.slug}
                    name={perfume.name}
                    price={perfume.defaultVariant?.price ?? null}
                    originalPrice={perfume.defaultVariant?.originalPrice ?? null}
                    image={mainImageUrl}
                    hoverImage={hoverImageUrl}
                    imageAlt={perfume.mainImage?.altText || perfume.name}
                    category={perfume.category.name}
                    notes={perfume.shortDescription}
                    priority={index < 4}
                  />
                </ScrollRevealItem>
              );
            })}
          </ScrollRevealGroup>
        )}
      </div>
    </section>
  );
}
