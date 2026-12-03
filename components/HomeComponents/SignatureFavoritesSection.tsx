import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";
import { productsData } from "@/lib/productsData";

function toTitleCase(str: string) {
  return str
    .toLowerCase()
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export default function SignatureFavoritesSection() {
  const favorites = productsData.slice(0, 3);

  return (
    <section className="relative w-full bg-[#0B0B0D] py-10 md:py-16 px-6 md:px-10 overflow-hidden">
      <div className="mx-auto flex flex-col lg:flex-row lg:items-center gap-10 lg:gap-20 xl:gap-28">
        {/* Left Editorial Column */}
        <div className="lg:w-60 xl:w-64 shrink-0 text-left">
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#C8A464]">
            House Signatures
          </p>
          <h2 className="mt-3 text-4xl sm:text-5xl font-bold tracking-tight uppercase text-white leading-[1.02]">
            Collector&apos;s
            <br />
            Favorites
          </h2>
          <p className="mt-4 max-w-[24ch] text-sm leading-relaxed text-neutral-400">
            Loved by fragrance connoisseurs around the world.
          </p>

          <div className="mt-7">
            <Link
              href="/collections"
              className="group inline-flex items-center gap-2 rounded-full border border-[#C8A464]/60 px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F5EFE6] transition-all hover:border-[#C8A464] hover:bg-[#C8A464] hover:text-[#0B0B0D]"
            >
              Shop Signatures
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                strokeWidth={1.8}
              />
            </Link>
          </div>
        </div>

        {/* Fixed 3-Card Grid (Swipeable on Mobile) */}
        <div className="flex-1 min-w-0 flex flex-nowrap overflow-x-auto scrollbar-hide snap-x snap-mandatory gap-4 -mx-6 px-6 sm:mx-0 sm:px-0 sm:overflow-visible sm:grid sm:grid-cols-3 sm:gap-6">
          {favorites.map((product) => (
            <Link
              key={product.id}
              href={`/collections/${product.id}`}
              className="group w-[75%] shrink-0 snap-start sm:w-auto overflow-hidden rounded-2xl border border-white/10 bg-[#131316] transition-all duration-300 hover:border-[#C8A464]/50"
            >
              {/* Product Image */}
              <div className="relative aspect-square w-full overflow-hidden bg-[#1A1A1E]">
                <Image
                  src={product.images[0]}
                  alt={product.name}
                  fill
                  sizes="(max-width: 640px) 75vw, 26vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Centered Metadata */}
              <div className="px-4 py-5 text-center">
                <h3 className="text-base font-semibold text-white truncate transition-colors group-hover:text-[#C8A464]">
                  {toTitleCase(product.name)}
                </h3>

                {/* Gold Star Rating & Count */}
                <div className="mt-2 flex items-center justify-center gap-1.5">
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`h-3 w-3 ${
                          i < Math.floor(product.rating)
                            ? "fill-[#E2A93B] text-[#E2A93B]"
                            : "fill-neutral-700 text-neutral-700"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-[11px] text-neutral-400">
                    ({product.reviews})
                  </span>
                </div>

                {/* Price */}
                <p className="mt-2 text-sm font-semibold text-white">
                  ${product.price.toFixed(2)}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
