import HeadingMark from "@/components/ui/HeadingMark";
import Image from "next/image";
import {
  ScrollReveal,
  ScrollRevealGroup,
  ScrollRevealItem,
} from "@/components/ui/ScrollReveal";

type BenefitItem = {
  title: string;
  description: string;
};

const leftBenefits: BenefitItem[] = [
  {
    title: "Rare Botanical Oils",
    description: "Cold-pressed essences sourced from small harvests.",
  },
  {
    title: "12-Hour Longevity",
    description: "High perfume oil concentration crafted to linger.",
  },
  {
    title: "Skin-Safe Purity",
    description: "Phthalate-free, paraben-free, and gentle on skin.",
  },
];

const rightBenefits: BenefitItem[] = [
  {
    title: "Small-Batch Aging",
    description: "Macerated patiently for smooth, rounded dry-downs.",
  },
  {
    title: "Layered Complexity",
    description: "Top, heart, and base notes that evolve over hours.",
  },
  {
    title: "Accessible Luxury",
    description: "Haute parfumerie quality without traditional markups.",
  },
];

function BenefitCard({ item }: { item: BenefitItem }) {
  return (
    <div className="rounded-xl bg-[#F4F6EF] px-6 py-5 text-left transition-colors duration-300 hover:bg-[#EDF1E4]">
      <h3 className="text-base sm:text-lg font-bold text-[#262522]">
        {item.title}
      </h3>
      <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[#5C5752]">
        {item.description}
      </p>
    </div>
  );
}

export default function OurStoryBenefitsSection() {
  return (
    <section className="w-full bg-white py-16 md:py-24 px-4 sm:px-6 md:px-10">
      <div className="mx-auto max-w-6xl">
        {/* Centered Header */}
        <ScrollReveal className="text-center">
          <h2 className="text-5xl font-bold tracking-tight md:text-7xl uppercase text-[#8A9F6A]">
            <HeadingMark name="bloom" position="center" />
            Benefits Of Olour
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-[#5C5752]">
            Every fragrance is blended for depth, clarity, and comfort on skin,
            combining sustainably harvested raw materials with quiet artistry.
          </p>
        </ScrollReveal>

        {/* 3-Column Layout: 3 Cards | Center Bottle | 3 Cards */}
        <div className="mt-12 md:mt-16 grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8 items-center">
          {/* Left 3 Benefit Cards */}
          <ScrollRevealGroup className="space-y-5">
            {leftBenefits.map((item) => (
              <ScrollRevealItem key={item.title}>
                <BenefitCard item={item} />
              </ScrollRevealItem>
            ))}
          </ScrollRevealGroup>

          {/* Center Isolated Perfume Bottle */}
          <ScrollReveal
            delay={0.08}
            className="relative mx-auto w-56 sm:w-64 md:w-72 aspect-square"
          >
            <Image
              src="/assets/Images/our-story-bottle-isolated.jpg"
              alt="Olour Perfumes signature flacon"
              fill
              sizes="(max-width: 1024px) 288px, 288px"
              className="object-contain mix-blend-multiply"
            />
          </ScrollReveal>

          {/* Right 3 Benefit Cards */}
          <ScrollRevealGroup className="space-y-5">
            {rightBenefits.map((item) => (
              <ScrollRevealItem key={item.title}>
                <BenefitCard item={item} />
              </ScrollRevealItem>
            ))}
          </ScrollRevealGroup>
        </div>
      </div>
    </section>
  );
}
