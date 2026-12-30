import HeadingMark from "@/components/ui/HeadingMark";
import HeadingReveal from "./HeadingReveal";
import Image from "next/image";
import Link from "next/link";
import {
  ScrollReveal,
  ScrollRevealGroup,
  ScrollRevealItem,
} from "@/components/ui/ScrollReveal";
import type { PerfumeGender } from "@/types/perfume.types";

type GenderCard = {
  title: string;
  gender: PerfumeGender;
  img: string;
};

const genderCards: GenderCard[] = [
  {
    title: "For Him",
    gender: "him",
    img: "/assets/shopByGender/him.webp",
  },
  {
    title: "For Her",
    gender: "her",
    img: "/assets/shopByGender/her.webp",
  },
  {
    title: "Unisex",
    gender: "unisex",
    img: "/assets/shopByGender/both.webp",
  },
];

export default function ShopByGender() {
  return (
    <section id="gender" className="px-10">
      <div className="mx-auto">
        <ScrollReveal className="mb-6 md:mb-10 flex flex-col items-center gap-4 text-center">
          <div>
            <h2 className="chapter text-3xl font-bold tracking-tight md:text-5xl uppercase"
            >
              <HeadingMark name="duo" />
              <HeadingReveal><span>Shop</span>{" "}<span>by</span>{" "}<em>Gender</em></HeadingReveal>
            </h2>
          </div>
        </ScrollReveal>

        <ScrollRevealGroup className="flex flex-nowrap overflow-x-auto scrollbar-hide snap-x snap-mandatory gap-4 -mx-10 px-10 pb-2 sm:mx-0 sm:px-0 sm:pb-0 sm:overflow-visible sm:grid sm:grid-cols-3 sm:gap-6">
          {genderCards.map((g) => (
            <ScrollRevealItem
              key={g.gender}
              className="flex w-[92%] shrink-0 snap-start sm:w-auto"
            >
              <Link
                href={`/collections?gender=${encodeURIComponent(g.gender)}`}
                className="group relative w-full cursor-pointer overflow-hidden rounded-2xl border border-neutral-200 bg-white text-left transition-shadow duration-500 hover:shadow-lg"
              >
                <div className="relative aspect-[2/3] overflow-hidden bg-neutral-100">
                  <Image
                    src={g.img}
                    alt={`${g.title} fragrance`}
                    fill
                    sizes="(max-width: 640px) 92vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <div className="flex items-center gap-3">
                    <h3 className="text-4xl sm:text-5xl font-bold tracking-tight uppercase text-white leading-none">
                      {g.title}
                    </h3>
                    <svg
                      viewBox="0 0 16 16"
                      aria-hidden="true"
                      className="h-6 w-6 shrink-0 text-white transition-transform duration-300 group-hover:translate-x-1.5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    >
                      <path d="M2 8h12M10 4l4 4-4 4" />
                    </svg>
                  </div>
                </div>
              </Link>
            </ScrollRevealItem>
          ))}
        </ScrollRevealGroup>
      </div>
    </section>
  );
}
