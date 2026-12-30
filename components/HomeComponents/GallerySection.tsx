"use client";

import Image from "next/image";
import HeadingMark from "@/components/ui/HeadingMark";
import HeadingReveal from "./HeadingReveal";
import LogoLoop from "@/components/ui/LogoLoop";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

type GalleryItem = {
  id: number;
  src: string;
  alt: string;
};

const PHOTOS: [string, string][] = [
  ["perfumehand.webp", "Olour bottle in hand"],
  ["perfumepacket.webp", "Olour gift packaging"],
  ["h1.webp", "Blue perfume bottle"],
  ["h3.webp", "Fragrance by the water"],
  ["perfume1.webp", "Olour perfume"],
  ["h2.webp", "Fragrance in the forest"],
  ["Hero1.webp", "Olour campaign"],
  ["our-story-hero-bottles.jpg", "The Olour collection"],
];

const GALLERY_ITEMS: GalleryItem[] = PHOTOS.map(([file, alt], id) => ({
  id,
  alt,
  src: `/assets/Images/${file}`,
}));

const ROW_ONE_ITEMS: GalleryItem[] = GALLERY_ITEMS;
const ROW_TWO_ITEMS: GalleryItem[] = [
  ...GALLERY_ITEMS.slice(4),
  ...GALLERY_ITEMS.slice(0, 4),
];

function GalleryCard({ item }: { item: GalleryItem }) {
  return (
    <div className="relative h-[170px] w-[170px] overflow-hidden bg-neutral-100 sm:h-[210px] sm:w-[210px] md:h-[240px] md:w-[240px] lg:h-[270px] lg:w-[270px]">
      <Image
        src={item.src}
        alt={item.alt}
        fill
        sizes="(max-width: 639px) 170px, (max-width: 767px) 210px, (max-width: 1023px) 240px, 270px"
        className="object-cover"
      />
    </div>
  );
}

export default function GallerySection() {
  return (
    <section id="gallery" className="w-full overflow-hidden">
      <div className="px-4 sm:px-6 md:px-10">
        <ScrollReveal>
          <h2 className="chapter mb-6 text-center text-3xl font-bold uppercase tracking-tight md:mb-10 md:text-5xl">
            <HeadingMark name="gallery" />
            <HeadingReveal>
              <em>Gallery</em>
            </HeadingReveal>
          </h2>
        </ScrollReveal>
      </div>

      <div className="flex flex-col gap-3 sm:gap-3.5 md:gap-4">
        {/* First row: continuous loop moving left */}
        <LogoLoop
          items={ROW_ONE_ITEMS}
          direction="left"
          speed={45}
          hoverSpeed={45}
          gap={14}
          fadeOut={false}
          ariaLabel="Olour Gallery Row 1"
          renderItem={(item) => <GalleryCard item={item} />}
        />

        {/* Second row: continuous loop moving right (opposite direction) */}
        <LogoLoop
          items={ROW_TWO_ITEMS}
          direction="right"
          speed={45}
          hoverSpeed={45}
          gap={14}
          fadeOut={false}
          ariaLabel="Olour Gallery Row 2"
          renderItem={(item) => <GalleryCard item={item} />}
        />
      </div>
    </section>
  );
}
