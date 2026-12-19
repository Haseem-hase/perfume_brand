"use client";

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

  const galleryItems: GalleryItem[] = [
    {
      id: 1,
      defaultImage: "/assets/Images/perfumehand.webp",
      hoverImage: "/assets/Images/perfumepacket.webp",
      alt: "Perfume Hand",
    },
    {
      id: 2,
      defaultImage: "/assets/Images/perfumepacket.webp",
      hoverImage: "/assets/Images/perfumehand.webp",
      alt: "Perfume Packet",
    },
    {
      id: 3,
      defaultImage: "/assets/Images/perfumehand.webp",
      hoverImage: "/assets/Images/perfumepacket.webp",
      alt: "Perfume Hand",
    },
    {
      id: 4,
      defaultImage: "/assets/Images/perfumepacket.webp",
      hoverImage: "/assets/Images/perfumehand.webp",
      alt: "Perfume Packet",
    },
    {
      id: 5,
      defaultImage: "/assets/Images/perfumehand.webp",
      hoverImage: "/assets/Images/perfumepacket.webp",
      alt: "Perfume Hand",
    },
    {
      id: 6,
      defaultImage: "/assets/Images/perfumepacket.webp",
      hoverImage: "/assets/Images/perfumehand.webp",
      alt: "Perfume Packet",
    },
    {
      id: 7,
      defaultImage: "/assets/Images/perfumehand.webp",
      hoverImage: "/assets/Images/perfumepacket.webp",
      alt: "Perfume Hand",
    },
    {
      id: 8,
      defaultImage: "/assets/Images/perfumepacket.webp",
      hoverImage: "/assets/Images/perfumehand.webp",
      alt: "Perfume Packet",
    },
  ];

  return (
    <section className="px-10">
      <div className="mx-auto max-w-5xl">
        <ScrollReveal>
          <h2 className="text-3xl font-bold tracking-tight md:text-5xl uppercase mb-4 md:mb-6 text-center" style={{ color: "#8A9F6A" }}>
            Gallery
          </h2>

          <p className="text-center text-base md:text-lg text-gray-600 max-w-3xl mx-auto mb-6 md:mb-10 leading-relaxed">
            Explore our curated collection of exquisite fragrances through stunning visuals. Each image captures the essence of luxury, craftsmanship, and elegance that defines our perfume collection. Hover over the images to discover more.
          </p>
        </ScrollReveal>

        <ScrollRevealGroup className="grid grid-cols-2 md:grid-cols-4 gap-0" stagger={0.04}>
          {galleryItems.map((item) => (
            <ScrollRevealItem key={item.id}>
              <div
                className="relative aspect-square overflow-hidden cursor-pointer"
                onMouseEnter={() => setHoveredId(item.id)}
                onMouseLeave={() => setHoveredId(null)}
              >
                <Image
                  src={hoveredId === item.id ? item.hoverImage : item.defaultImage}
                  alt={item.alt}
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
