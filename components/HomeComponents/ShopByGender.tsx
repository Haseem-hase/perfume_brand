"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";

type GenderCard = {
  eyebrow: string;
  title: string;
  copy: string;
  img: string;
};

const genderCards: GenderCard[] = [
  {
    eyebrow: "Masculine Edit",
    title: "For Him",
    copy: "Smoked woods, crisp aromatics, and resinous depths with quiet presence.",
    img: "/assets/shopByGender/him.webp",
  },
  {
    eyebrow: "Feminine Edit",
    title: "For Her",
    copy: "Luminous florals, warm musks, and velvet skin accords crafted to linger.",
    img: "/assets/shopByGender/her.webp",
  },
  {
    eyebrow: "Genderless Edit",
    title: "Unisex",
    copy: "Balanced compositions designed to adapt to the warmth of every wearer.",
    img: "/assets/shopByGender/both.webp",
  },
];

export default function ShopByGender() {
  const router = useRouter();

  const scrollToCollection = () => {
    const el = document.getElementById("collection");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    } else {
      router.push("/collections");
    }
  };

  return (
    <section className="px-10">
      <div className="mx-auto">
        <div className="mb-6 md:mb-10 flex flex-col items-center gap-4 text-center">
          <div>
            <h2
              className="text-3xl font-bold tracking-tight md:text-5xl uppercase"
              style={{ color: "#8A9F6A" }}
            >
              Shop by Gender
            </h2>
          </div>
        </div>

        <div className="flex flex-nowrap overflow-x-auto scrollbar-hide snap-x snap-mandatory gap-4 -mx-10 px-10 pb-2 sm:mx-0 sm:px-0 sm:pb-0 sm:overflow-visible sm:grid sm:grid-cols-3 sm:gap-6">
          {genderCards.map((g) => (
            <button
              key={g.title}
              type="button"
              onClick={scrollToCollection}
              className="group relative w-[92%] shrink-0 snap-start sm:w-auto cursor-pointer overflow-hidden rounded-2xl border border-neutral-200 bg-white text-left transition-shadow duration-500 hover:shadow-lg"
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
                {/* <p className="text-[10px] uppercase tracking-[0.25em] text-white/70">
                  {g.eyebrow}
                </p> */}
                <h3 className="mt-2 text-5xl font-bold tracking-tight uppercase text-white">
                  {g.title}
                </h3>
                {/* <p className="mt-2 max-w-[26ch] text-sm leading-relaxed text-white/75">
                  {g.copy}
                </p> */}
                {/* <span className="mt-5 inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-white">
                  Discover
                  <svg
                    viewBox="0 0 16 16"
                    aria-hidden="true"
                    className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-1"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.2"
                  >
                    <path d="M2 8h12M10 4l4 4-4 4" />
                  </svg>
                </span> */}
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
