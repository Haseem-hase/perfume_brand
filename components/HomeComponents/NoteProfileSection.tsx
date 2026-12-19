import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { getCategoryNoteProfiles } from "@/services/category.service";
import { urlFor } from "@/lib/sanity/image";
import {
  ScrollReveal,
  ScrollRevealGroup,
  ScrollRevealItem,
} from "@/components/ui/ScrollReveal";

function NoteProfileSkeleton() {
  return (
    <div className="flex flex-nowrap overflow-x-auto scrollbar-hide snap-x snap-mandatory gap-5 -mx-10 px-10 py-2 md:mx-0 md:px-0 md:py-0 md:overflow-visible md:grid md:grid-cols-6 md:gap-8">
      {Array.from({ length: 6 }).map((_, index) => (
        <div
          key={index}
          className="flex w-28 sm:w-32 shrink-0 snap-start flex-col items-center md:w-auto animate-pulse"
        >
          <div className="w-full aspect-square rounded-full bg-[#FAF3EE] ring-1 ring-[#EAE0D8] mb-4" />
          <div className="h-3.5 w-16 rounded bg-[#EAE0D8]" />
        </div>
      ))}
    </div>
  );
}

async function NoteProfileGrid() {
  const categories = await getCategoryNoteProfiles();

  return (
    <ScrollRevealGroup className="flex flex-nowrap overflow-x-auto scrollbar-hide snap-x snap-mandatory gap-5 -mx-10 px-10 py-2 md:mx-0 md:px-0 md:py-0 md:overflow-visible md:grid md:grid-cols-6 md:gap-8">
      {categories.map((category) => (
        <ScrollRevealItem
          key={category._id}
          className="w-28 sm:w-32 shrink-0 snap-start md:w-auto"
        >
          <Link
            href={`/collections?category=${encodeURIComponent(category.slug)}`}
            className="group flex w-full flex-col items-center"
          >
            {/* Circular Card Frame */}
            <div className="relative w-full aspect-square rounded-full overflow-hidden bg-[#FAF3EE] ring-1 ring-[#EAE0D8] mb-4 transition-all duration-500 group-hover:shadow-[0_12px_28px_rgba(38,37,34,0.08)] group-hover:ring-[#8A9F6A]/40">
              {category.image?.asset && (
                <Image
                  src={urlFor(category.image)
                    .width(400)
                    .height(400)
                    .fit("crop")
                    .auto("format")
                    .url()}
                  alt={category.name}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, 16vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                />
              )}
            </div>

            {/* Uppercase Tracked Label */}
            <h3 className="text-xs md:text-sm font-semibold uppercase tracking-[0.18em] text-[#262522] text-center transition-colors duration-300 group-hover:text-[#8A9F6A]">
              {category.name}
            </h3>
          </Link>
        </ScrollRevealItem>
      ))}
    </ScrollRevealGroup>
  );
}

export default function NoteProfileSection() {

  return (
    <section className="relative overflow-x-clip px-10">
      {/* Left Floral Element Between Hero and NoteProfile */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-8 sm:-top-10 md:-top-14 left-0 z-0 w-28 sm:w-40 md:w-52 lg:w-60 opacity-20 sm:opacity-25 md:opacity-30"
      >
        <Image
          src="/assets/elements/element1.webp"
          alt=""
          width={941}
          height={1672}
          className="h-auto w-full object-contain mix-blend-multiply"
        />
      </div>

      {/* Right Floral Element Between Hero and NoteProfile */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-8 sm:-top-10 md:-top-14 right-0 z-0 w-28 sm:w-40 md:w-52 lg:w-60 -scale-x-100 opacity-20 sm:opacity-25 md:opacity-30"
      >
        <Image
          src="/assets/elements/element1.webp"
          alt=""
          width={941}
          height={1672}
          className="h-auto w-full object-contain mix-blend-multiply"
        />
      </div>

      <div className="relative z-10 mx-auto">
        <ScrollReveal>
          <h2
            className="text-3xl font-bold tracking-tight md:text-5xl uppercase mb-6 md:mb-10 text-center"
            style={{ color: "#8A9F6A" }}
          >
            SCENT FAMILIES
          </h2>
        </ScrollReveal>

        <Suspense fallback={<NoteProfileSkeleton />}>
          <NoteProfileGrid />
        </Suspense>
      </div>
    </section>
  );
}
