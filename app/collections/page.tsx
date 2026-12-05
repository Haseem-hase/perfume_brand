import { Suspense } from "react";
import ProductGrid from "@/components/collection/ProductGrid";
import { getAllCategories } from "@/services/category.service";
import {
  getAllPerfumes,
  getPerfumesByCategory,
} from "@/services/perfume.service";

interface CollectionsPageProps {
  searchParams: Promise<{
    category?: string;
  }>;
}

async function CollectionsContent({ searchParams }: CollectionsPageProps) {
  const { category } = await searchParams;
  const activeCategorySlug = category?.trim() || undefined;

  const [categories, perfumes] = await Promise.all([
    getAllCategories(),
    activeCategorySlug
      ? getPerfumesByCategory(activeCategorySlug)
      : getAllPerfumes(),
  ]);

  return (
    <ProductGrid
      perfumes={perfumes}
      categories={categories}
      selectedCategorySlug={activeCategorySlug}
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
