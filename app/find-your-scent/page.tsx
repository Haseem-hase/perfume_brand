import { Suspense } from "react";
import PerfumeCarousel from "@/components/PerfumeCarousel/PerfumeCarousel";
import { urlFor } from "@/lib/sanity/image";
import { getImageAssetRef } from "@/lib/sanity/imageHelpers";
import { getFindYourScentPerfumes } from "@/services/findYourScent.service";
import type { CarouselPerfume } from "@/types/findYourScent.types";

async function FindYourScentLoader() {
  let items: CarouselPerfume[] = [];

  try {
    const docs = await getFindYourScentPerfumes();
    items = docs
      .filter((doc) => Boolean(getImageAssetRef(doc.image)))
      .map((doc) => ({
        id: doc._id,
        name: doc.name,
        glow: doc.glow,
        image: urlFor(doc.image).width(1000).quality(90).auto("format").url(),
        perfumeSlug: doc.perfumeSlug ?? null,
      }));
  } catch (error) {
    console.error("Failed to fetch findYourScentPerfume documents:", error);
  }

  return <PerfumeCarousel items={items} />;
}

export default function FindYourScentPage() {
  return (
    <div className="-mt-11 h-screen w-full bg-[#000] overflow-hidden">
      <Suspense fallback={<div className="h-full w-full bg-[#000]" />}>
        <FindYourScentLoader />
      </Suspense>
    </div>
  );
}
