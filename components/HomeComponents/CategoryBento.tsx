import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Creepster } from "next/font/google";

const creepster = Creepster({ weight: "400", subsets: ["latin"] });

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
    title: "Home fragrance",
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
      className={`group relative block aspect-[4/4.4] overflow-hidden rounded-2xl bg-gradient-to-br ${card.bg} focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage`}
    >
      <Image
        src={card.image}
        alt=""
        fill
        sizes="(min-width: 1024px) 25vw, 50vw"
        className="object-cover object-right transition-transform duration-700 ease-out group-hover:scale-105"
      />
      <div className="relative z-10 p-5 text-white">
        <h3 className="max-w-[9ch] text-lg font-medium leading-tight sm:text-xl">
          {card.title}
        </h3>
        <span className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium">
          View all
          <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}

export default function CategoryBento() {
  return (
    <section className="px-10 py-12">
      <h2 className={`${creepster.className} text-4xl md:text-5xl uppercase mb-12 text-center`} style={{ color: "#8A9F6A" }}>
        Shop By Category
      </h2>
      <div className="mx-auto grid grid-cols-2 gap-4 lg:grid-cols-4">
        {smallCards.map((card) => (
          <SmallCardItem key={card.title} card={card} />
        ))}

        {/* New arrivals (wide, light) */}
        <Link
          href="/new"
          className="group relative col-span-2 block min-h-[260px] overflow-hidden rounded-2xl bg-gradient-to-br from-[#f3e8dc] to-[#e0c9b3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage"
        >
          <Image
            src="/assets/Images/front-view-cologne-bottle-rotten-tree-branch-beige-wooden-background.jpg"
            alt=""
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover object-right transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div className="relative z-10 flex h-full flex-col justify-between p-7 text-[#2a1f1a] sm:p-9">
            <div>
              <h3 className="text-3xl font-medium leading-tight sm:text-4xl">
                New this
                <br />
                season
              </h3>
              <p className="mt-4 max-w-[26ch] text-sm leading-relaxed text-[#2a1f1a]/70">
                Discover new fragrances made to bring out your individuality.
              </p>
            </div>
            <span className="mt-8 inline-flex size-10 items-center justify-center rounded-full border border-[#2a1f1a]/70 transition-colors group-hover:bg-sage group-hover:border-sage">
              <ArrowRight className="size-4" />
            </span>
          </div>
        </Link>

        {/* Sale (wide, dark) */}
        <Link
          href="/sale"
          className="group relative col-span-2 block min-h-[260px] overflow-hidden rounded-2xl bg-gradient-to-br from-[#0c0c0c] to-[#2a211b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage"
        >
          <Image
            src="/assets/Images/Hero1.webp"
            alt=""
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover object-right transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div className="relative z-10 flex h-full flex-col justify-between p-7 text-white sm:p-9">
            <div>
              <h3 className="text-3xl font-medium leading-tight sm:text-4xl">
                Up to 30% off
              </h3>
              <p className="mt-4 max-w-[24ch] text-sm leading-relaxed text-white/70">
                Premium fragrances at a special price.
              </p>
            </div>
            <span className="mt-8 inline-flex items-center gap-2 text-sm font-medium">
              Shop the sale
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </span>
          </div>
        </Link>
      </div>
    </section>
  );
}
