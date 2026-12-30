import HeadingMark from "@/components/ui/HeadingMark";
import HeadingReveal from "./HeadingReveal";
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
    <div className="family-grid">
      {Array.from({ length: 6 }).map((_, index) => (
        <div
          key={index}
          className="flex w-28 sm:w-32 shrink-0 snap-start flex-col items-center md:w-auto animate-pulse"
        >
          <div className="w-full aspect-square rounded-full bg-[var(--mist)] ring-1 ring-[var(--sage)] mb-4" />
          <div className="h-3.5 w-16 rounded bg-[var(--sage)]" />
        </div>
      ))}
    </div>
  );
}

async function NoteProfileGrid() {
  const categories = await getCategoryNoteProfiles();

  return (
    <ScrollRevealGroup className="family-grid">
      {categories.map((category) => (
        <ScrollRevealItem
          key={category._id}
          className="min-w-0"
        >
          <Link
            href={`/collections?category=${encodeURIComponent(category.slug)}`}
            className="scent-link group flex w-full flex-col items-center"
          >
            {/* Circular Card Frame */}
            <div className="scent-float">
              <div className="scent-disc">
                {category.image?.asset && (
                  <Image
                    src={urlFor(category.image)
                      .width(400)
                      .height(400)
                      .fit("crop")
                      .auto("format")
                      .url()}
                    alt=""
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, 16vw"
                    className="object-cover"
                  />
                )}
              </div>
            </div>

            {/* Uppercase Tracked Label */}
            <h3 className="text-xs md:text-sm font-semibold uppercase tracking-[0.18em] text-[#262522] text-center transition-colors duration-300 group-hover:text-[var(--leaf)]">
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
    <section id="families" className="relative overflow-x-clip px-10">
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
          <h2 className="chapter text-3xl font-bold tracking-tight md:text-5xl uppercase mb-6 md:mb-10 text-center"
          >
            <HeadingMark name="bloom" />
            <HeadingReveal><span>Scent</span>{" "}<em>Families</em></HeadingReveal>
          </h2>
        </ScrollReveal>

        <Suspense fallback={<NoteProfileSkeleton />}>
          <NoteProfileGrid />
        </Suspense>
      </div>
    </section>
  );
}
