"use client";

import HeadingMark from "@/components/ui/HeadingMark";
import HeadingReveal from "./HeadingReveal";
import { useState } from "react";
import Image from "next/image";
import {
  ScrollReveal,
  ScrollRevealGroup,
  ScrollRevealItem,
} from "@/components/ui/ScrollReveal";

type GalleryItem = {
  id: number;
  defaultImage: string;
  hoverImage: string;
  alt: string;
};

export default function GallerySection() {
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  const photos = [
    ["perfumehand.webp", "Olour bottle in hand"],
    ["perfumepacket.webp", "Olour gift packaging"],
    ["h1.webp", "Blue perfume bottle"],
    ["h3.webp", "Fragrance by the water"],
    ["perfume1.webp", "Olour perfume"],
    ["h2.webp", "Fragrance in the forest"],
    ["Hero1.webp", "Olour campaign"],
    ["our-story-hero-bottles.jpg", "The Olour collection"],
  ];
  const galleryItems: GalleryItem[] = photos.map(([file, alt], id) => ({
    id,
    alt,
    defaultImage: "/assets/Images/" + file,
    hoverImage: "/assets/Images/" + photos[id ^ 1][0],
  }));

  return (
    <section id="gallery" className="px-10">
      <div className="mx-auto max-w-5xl">
        <ScrollReveal>
          <h2
            className="chapter text-3xl font-bold tracking-tight md:text-5xl uppercase mb-4 md:mb-6 text-center"
          >
            <HeadingMark name="gallery" />
            <HeadingReveal><em>Gallery</em></HeadingReveal>
          </h2>
        </ScrollReveal>

        <ScrollRevealGroup
          className="grid grid-cols-2 md:grid-cols-4 gap-0"
          stagger={0.04}
        >
          {galleryItems.map((item) => (
            <ScrollRevealItem key={item.id}>
              <div
                className="relative aspect-square overflow-hidden cursor-pointer"
                onMouseEnter={() => setHoveredId(item.id)}
                onMouseLeave={() => setHoveredId(null)}
              >
                <Image
                  src={
                    hoveredId === item.id ? item.hoverImage : item.defaultImage
                  }
                  alt={item.alt}
                  sizes="(max-width: 767px) 50vw, 25vw"
                  fill
                  className="object-cover transition-all duration-500 ease-in-out"
                />
              </div>
            </ScrollRevealItem>
          ))}
        </ScrollRevealGroup>
      </div>
    </section>
  );
}
