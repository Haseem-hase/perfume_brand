import { Suspense } from "react";
import { notFound } from "next/navigation";
import ProductDetailPage from "@/components/collectionDetail/ProductDetailPage";
import { getPerfumeDetails } from "@/services/perfume.service";

// // Allow dynamic rendering under Cache Components because root layout renders
// // FooterWrapper (usePathname) outside a Suspense boundary.
// export const instant = false;

type PageProps = {
  params: Promise<{ id: string }>;
};

async function PerfumeDetailsContent({ params }: PageProps) {
  const { id } = await params;
  const perfume = await getPerfumeDetails(id);

  if (!perfume) {
    notFound();
  }

  return <ProductDetailPage key={perfume._id} perfume={perfume} />;
}

export default function ProductDetailDynamic({ params }: PageProps) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-white px-4 sm:px-6 md:px-10 pt-10 pb-8">
          <div className="animate-pulse grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="aspect-square lg:h-[600px] rounded-2xl bg-neutral-100" />
            <div className="h-[420px] rounded-2xl bg-neutral-100" />
          </div>
        </div>
      }
    >
      <PerfumeDetailsContent params={params} />
    </Suspense>
  );
}
