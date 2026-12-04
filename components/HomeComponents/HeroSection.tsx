"use client";

import MorphSlider, { type MorphSliderItem } from "@/components/ui/MorphSlider";
import MarqueeBanner from "@/components/HomeComponents/MarqueeBanner";

const HERO_ITEMS: MorphSliderItem[] = [
  { image: "/assets/bannerImages/Banner.webp" },
  { image: "/assets/bannerImages/banner2.webp" },
  { image: "/assets/Images/h3.webp" },
];

export default function HeroSection() {
  return (
    <section className="relative w-full overflow-hidden -mt-11 flex flex-col px-4 pt-14 pb-0 md:min-h-screen md:px-10 md:pt-14 md:pb-0">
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
            className="[&_.morph-slider-indicators]:bottom-11 md:[&_.morph-slider-indicators]:bottom-14"
          />
        </div>

        {/* Marquee Overlaid at Bottom Edge of Hero Image */}
        <div className="absolute inset-x-0 bottom-0 z-10">
          <MarqueeBanner />
        </div>
      </div>
    </section>
  );
}
