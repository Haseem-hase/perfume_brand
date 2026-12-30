import HeadingMark from "@/components/ui/HeadingMark";
import HeadingReveal from "./HeadingReveal";
import Image from "next/image";
import Link from "next/link";
import { buildSanityImageUrl } from "@/lib/sanity/imageHelpers";
import {
  ScrollReveal,
  ScrollRevealGroup,
  ScrollRevealItem,
} from "@/components/ui/ScrollReveal";
import type { PopularProduct } from "@/types/featuredPerfume.types";

interface PopularProductsProps {
  products: PopularProduct[];
}

export default function PopularProducts({ products }: PopularProductsProps) {
  return (
    <section id="popular" className="px-10">
      <div className="mx-auto">
        <ScrollReveal>
          <h2 className="chapter text-3xl font-bold tracking-tight md:text-5xl uppercase mb-6 md:mb-10 text-center"
          >
            <HeadingMark name="heart" />
            <HeadingReveal><span>Popular</span>{" "}<em>Products</em></HeadingReveal>
          </h2>
        </ScrollReveal>

        {products.length === 0 ? (
          <p className="py-6 text-center text-sm text-gray-600">
            No popular products available.
          </p>
        ) : (
          <ScrollRevealGroup className="flex flex-nowrap overflow-x-auto scrollbar-hide snap-x snap-mandatory gap-4 -mx-10 px-10 pb-2 md:mx-0 md:px-0 md:pb-0 md:overflow-visible md:grid md:grid-cols-2 lg:grid-cols-4 md:gap-6">
            {products.map((product) => {
              const mainImageUrl = buildSanityImageUrl(product.mainImage, {
                width: 700,
                height: 700,
                quality: 80,
              });
              const hoverImageUrl = buildSanityImageUrl(product.hoverImage, {
                width: 700,
                height: 700,
                quality: 80,
              });
              const formattedPrice =
                product.price !== null ? `₹${product.price.toFixed(2)}` : null;

              return (
                <ScrollRevealItem
                  key={product._id}
                  className="w-[75%] sm:w-[46%] shrink-0 snap-start md:w-auto"
                >
                  <Link
                    href={`/collections/${encodeURIComponent(product.slug)}`}
                    className="group block w-full cursor-pointer"
                  >
                  {/* Product Image */}
                  <div className="relative aspect-square mb-4 overflow-hidden rounded-2xl bg-gray-100">
                    {mainImageUrl ? (
                      <Image
                        src={mainImageUrl}
                        alt={product.mainImage?.altText || product.name}
                        fill
                        loading="lazy"
                        sizes="(max-width: 640px) 75vw, (max-width: 1024px) 46vw, 25vw"
                        className={`object-cover transition-all duration-500 group-hover:scale-105 ${
                          hoverImageUrl
                            ? "group-hover:opacity-0 group-focus-visible:opacity-0"
                            : ""
                        }`}
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-xs text-gray-400">
                        Image unavailable
                      </div>
                    )}

                    {hoverImageUrl && (
                      <Image
                        src={hoverImageUrl}
                        alt={product.hoverImage?.altText || ""}
                        fill
                        loading="lazy"
                        sizes="(max-width: 640px) 75vw, (max-width: 1024px) 46vw, 25vw"
                        className="object-cover opacity-0 transition-all duration-500 group-hover:scale-105 group-hover:opacity-100 group-focus-visible:opacity-100"
                      />
                    )}
                  </div>

                  {/* Product Info */}
                  <div className="min-w-0 space-y-2">
                    <h3 className="text-lg font-semibold uppercase tracking-wide">
                      {product.name}
                    </h3>
                    <p className="truncate text-sm text-gray-600 leading-relaxed">
                      {product.shortDescription}
                    </p>
                    {formattedPrice !== null && (
                      <p className="text-xl font-bold">{formattedPrice}</p>
                    )}
                  </div>
                </Link>
              </ScrollRevealItem>
              );
            })}
          </ScrollRevealGroup>
        )}
      </div>
    </section>
  );
}
