import { Suspense } from "react";
import ProductGrid from "@/components/collection/ProductGrid";
import { getAllCategories } from "@/services/category.service";
import { getAllPerfumes } from "@/services/perfume.service";
import { PERFUME_GENDERS, type PerfumeGender } from "@/types/perfume.types";

type SearchParamsRecord = Record<string, string | string[] | undefined>;

interface CollectionsPageProps {
  searchParams: Promise<SearchParamsRecord>;
}

function getFirstParam(value: string | string[] | undefined): string | undefined {
  if (Array.isArray(value)) return value[0];
  return value;
}

function parseGenderParam(
  value: string | string[] | undefined
): PerfumeGender | undefined {
  const normalized = getFirstParam(value)?.trim().toLowerCase();
  if (!normalized) return undefined;
  return PERFUME_GENDERS.includes(normalized as PerfumeGender)
    ? (normalized as PerfumeGender)
    : undefined;
}

async function CollectionsContent({ searchParams }: CollectionsPageProps) {
  const resolvedParams = await searchParams;
  const activeCategorySlug = getFirstParam(resolvedParams.category)?.trim() || undefined;
  const activeGender = parseGenderParam(resolvedParams.gender);

  const preservedSearchParams: [string, string][] = [];
  for (const [key, rawValue] of Object.entries(resolvedParams)) {
    if (key === "category" || key === "gender" || rawValue === undefined) {
      continue;
    }
    if (Array.isArray(rawValue)) {
      for (const item of rawValue) {
        if (item) preservedSearchParams.push([key, item]);
      }
    } else if (rawValue) {
      preservedSearchParams.push([key, rawValue]);
    }
  }

  const [categories, perfumes] = await Promise.all([
    getAllCategories(),
    getAllPerfumes({
      categorySlug: activeCategorySlug,
      gender: activeGender,
    }),
  ]);

  return (
    <ProductGrid
      perfumes={perfumes}
      categories={categories}
      selectedCategorySlug={activeCategorySlug}
      selectedGender={activeGender}
      preservedSearchParams={preservedSearchParams}
    />
  );
}

export default function CollectionsPage({
  searchParams,
}: CollectionsPageProps) {
  return (
    <div className="min-h-screen bg-white">
      <Suspense
        fallback={
          <div className="mx-auto max-w-7xl px-6 pb-12 pt-16 text-center">
            <h1 className="mt-4 text-3xl font-bold tracking-tight md:text-5xl uppercase text-[#8A9F6A]">
              The Collection
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-neutral-500 md:text-base">
              Curated compositions, crafted in small batches from rare raw materials. Each one a quiet signature.
            </p>
          </div>
        }
      >
        <CollectionsContent searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
