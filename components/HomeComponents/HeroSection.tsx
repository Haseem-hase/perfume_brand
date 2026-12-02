"use client";

import MorphSlider, { type MorphSliderItem } from "@/components/ui/MorphSlider";

const HERO_ITEMS: MorphSliderItem[] = [
  { image: "/assets/Images/h1.webp" },
  { image: "/assets/Images/h2.webp" },
  { image: "/assets/Images/h3.webp" },
];

export default function HeroSection() {
  return (
    <section className="relative w-full overflow-hidden -mt-11 flex flex-col p-4 pt-14 md:min-h-screen md:p-10 md:pt-14">
      {/* Background Image Carousel */}
      <div className="relative w-full aspect-video md:aspect-auto md:flex-1 overflow-hidden rounded-3xl">
        <div className="absolute inset-0">
          <MorphSlider
            items={HERO_ITEMS}
            transition="melt"
            intensity={0.55}
            aberration={0.35}
            drift={0.4}
            autoplay
            autoplayDelay={4}
            radius={24}
            showCaptions={false}
          />
        </div>
      </div>
    </section>
  );
}
