"use client";

import MorphSlider, { type MorphSliderItem } from "@/components/ui/MorphSlider";
import MarqueeBanner from "@/components/HomeComponents/MarqueeBanner";

interface HeroSectionProps {
  items: MorphSliderItem[];
}

export default function HeroSection({ items }: HeroSectionProps) {
  if (items.length === 0) {
    return null;
  }

  const hasMultipleSlides = items.length > 1;

  return (
    <section className="relative w-full overflow-hidden -mt-11 flex flex-col px-4 pt-14 pb-0 md:min-h-screen md:px-10 md:pt-14 md:pb-0">
      {/* Background Image Carousel */}
      <div className="relative w-full aspect-video md:aspect-auto md:flex-1 overflow-hidden rounded-3xl">
        <div className="absolute inset-0">
          <MorphSlider
            items={items}
            transition="melt"
            intensity={0.55}
            aberration={0.35}
            drift={0.4}
            autoplay={hasMultipleSlides}
            autoplayDelay={4}
            radius={24}
            showCaptions={false}
            showControls={hasMultipleSlides}
            showIndicators={hasMultipleSlides}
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
