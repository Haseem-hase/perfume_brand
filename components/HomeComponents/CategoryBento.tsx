import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

/**
 * Bento-style category section.
 * Put your images in /public/assets/categories/ (see `image` paths below).
 * Tip: use transparent PNG/WebP product shots, or full-bleed photos with a
 * warm beige background. Both work because the image fills the card.
 */

type SmallCard = {
  title: string;
  href: string;
  image: string;
  bg: string; // tailwind gradient classes
};

const smallCards: SmallCard[] = [
  {
    title: "Perfume",
    href: "/perfume",
    image: "/assets/Images/perfume1.webp",
    bg: "from-[#efe3d6] to-[#d9bfa8]",
  },
  {
    title: "Body care",
    href: "/body",
    image: "/assets/Images/perfume1.webp",
    bg: "from-[#f3e8dc] to-[#e2cdb8]",
  },
  {
    title: "Home",
    href: "/home",
    image: "/assets/Images/perfume1.webp",
    bg: "from-[#d9c2ac] to-[#b99a82]",
  },
  {
    title: "Gift sets",
    href: "/gifts",
    image: "/assets/Images/perfume1.webp",
    bg: "from-[#e6d6c6] to-[#c8ad96]",
  },
];

function SmallCardItem({ card }: { card: SmallCard }) {
  return (
    <Link
      href={card.href}
      className={`group relative flex flex-col aspect-[4/4.4] overflow-hidden rounded-2xl bg-gradient-to-br ${card.bg} focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage`}
    >
      <Image
        src={card.image}
        alt=""
        fill
        sizes="(min-width: 1024px) 25vw, 50vw"
        className="object-cover object-right transition-transform duration-700 ease-out group-hover:scale-105"
      />
      <div className="relative z-10 flex flex-1 flex-col justify-end p-5 text-white">
        <div className="flex items-center gap-2">
          <h3 className="text-lg sm:text-2xl font-bold leading-tight uppercase whitespace-nowrap">
            {card.title}
          </h3>
          <ArrowRight className="size-4 sm:size-5 shrink-0 transition-transform group-hover:translate-x-1" />
        </div>
      </div>
    </Link>
  );
}

export default function CategoryBento() {
  return (
    <section className="px-4 sm:px-6 md:px-10">
      <h2 className="text-3xl font-bold tracking-tight md:text-5xl uppercase mb-6 md:mb-10 text-center" style={{ color: "#8A9F6A" }}>
        Shop By Category
      </h2>
      <div className="mx-auto grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {smallCards.map((card) => (
          <SmallCardItem key={card.title} card={card} />
        ))}

        {/* New arrivals (wide, light) */}
        <Link
          href="/new"
          className="group relative col-span-2 flex min-h-[260px] sm:min-h-[300px] lg:min-h-[320px] flex-col overflow-hidden rounded-2xl bg-gradient-to-br from-[#f3e8dc] to-[#e0c9b3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage"
        >
          <Image
            src="/assets/Images/front-view-cologne-bottle-rotten-tree-branch-beige-wooden-background.jpg"
            alt=""
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover object-right transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div className="relative z-10 flex flex-1 flex-col justify-end p-7 text-white sm:p-9">
            <div className="flex items-center gap-2">
              <h3 className="text-lg sm:text-2xl font-bold leading-tight uppercase whitespace-nowrap">
                New this season
              </h3>
              <ArrowRight className="size-4 sm:size-5 shrink-0 transition-transform group-hover:translate-x-1" />
            </div>
          </div>
        </Link>

        {/* Sale (wide, dark) */}
        <Link
          href="/sale"
          className="group relative col-span-2 flex min-h-[260px] sm:min-h-[300px] lg:min-h-[320px] flex-col overflow-hidden rounded-2xl bg-gradient-to-br from-[#0c0c0c] to-[#2a211b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage"
        >
          <Image
            src="/assets/Images/Hero1.webp"
            alt=""
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover object-right transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div className="relative z-10 flex flex-1 flex-col justify-end p-7 text-white sm:p-9">
            <div className="flex items-center gap-2">
              <h3 className="text-lg sm:text-2xl font-bold leading-tight uppercase whitespace-nowrap">
                Up to 30% off
              </h3>
              <ArrowRight className="size-4 sm:size-5 shrink-0 transition-transform group-hover:translate-x-1" />
            </div>
          </div>
        </Link>
      </div>
    </section>
  );
}
