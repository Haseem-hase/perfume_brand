import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingBag } from "lucide-react";
import { buildSanityImageUrl } from "@/lib/sanity/imageHelpers";
import type { PerfumeListItem } from "@/types/perfume.types";

const MAROON = "#8A9F6A";

type RelatedProductsProps = {
  products: PerfumeListItem[];
};

export default function RelatedProducts({ products }: RelatedProductsProps) {
  return (
    <div className="bg-white px-4 sm:px-6 md:px-10 py-12">
      {/* Section Title */}
      <h2
        className="text-5xl font-bold tracking-tight md:text-7xl uppercase mb-8"
        style={{ color: "#8A9F6A" }}
      >
        You may also like
      </h2>

      {products.length === 0 ? (
        <p className="mb-8 text-sm text-gray-500 md:text-base">
          No related products available.
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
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
            const variant = product.defaultVariant;
            const hasPrice =
              variant !== null && typeof variant.price === "number";
            const hasDiscount =
              hasPrice &&
              variant.originalPrice !== null &&
              variant.originalPrice > variant.price;
            const discountPercentage =
              hasDiscount &&
              variant.originalPrice !== null &&
              variant.originalPrice > 0
                ? Math.round(
                    ((variant.originalPrice - variant.price) /
                      variant.originalPrice) *
                      100
                  )
                : null;

            return (
              <div key={product._id} className="relative group">
                {/* Product Card */}
                <Link
                  href={`/collections/${product.slug}`}
                  className="block relative aspect-square rounded-2xl overflow-hidden mb-4 bg-neutral-100"
                >
                  {mainImageUrl ? (
                    <Image
                      src={mainImageUrl}
                      alt={product.mainImage?.altText || product.name}
                      fill
                      loading="lazy"
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className={`object-cover transition-opacity duration-500 ${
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
                      alt=""
                      fill
                      loading="lazy"
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100"
                    />
                  )}

                  {/* Product Name Overlay */}
                  <div className="absolute top-6 left-6 z-10 pr-16">
                    <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-white/90">
                      {product.category.name}
                    </p>
                    <h3 className="text-4xl font-bold tracking-tight uppercase text-white">
                      {product.name}
                    </h3>
                  </div>

                  {/* Optional Discount Badge */}
                  {discountPercentage !== null && (
                    <span className="absolute bottom-4 left-6 z-10 rounded-full bg-white/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-neutral-900">
                      -{discountPercentage}%
                    </span>
                  )}
                </Link>

                {/* Wishlist Visual Button */}
                <button
                  type="button"
                  aria-disabled="true"
                  className="absolute top-6 right-6 z-20 w-10 h-10 rounded-full bg-white flex items-center justify-center hover:bg-gray-100 transition-colors"
                  aria-label="Add to wishlist"
                >
                  <Heart className="w-5 h-5 text-gray-700" />
                </button>

                {/* Price and Add to Cart Buttons */}
                <div className="flex gap-3">
                  {/* Price Link */}
                  <Link
                    href={`/collections/${product.slug}`}
                    className="px-8 h-12 rounded-full text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-opacity hover:opacity-90"
                    style={{ backgroundColor: MAROON }}
                  >
                    {hasPrice && variant ? (
                      <>
                        <span>${variant.price}</span>
                        {hasDiscount && variant.originalPrice !== null && (
                          <span className="text-xs opacity-75 line-through">
                            ${variant.originalPrice}
                          </span>
                        )}
                      </>
                    ) : (
                      <span>View</span>
                    )}
                  </Link>

                  {/* Non-functional Add to Cart Button */}
                  <button
                    type="button"
                    aria-disabled="true"
                    className="flex-1 h-12 rounded-full text-white text-sm font-semibold flex items-center justify-center gap-2 transition-opacity hover:opacity-90"
                    style={{ backgroundColor: MAROON }}
                  >
                    <ShoppingBag className="w-4 h-4" strokeWidth={2} />
                    Add to Cart
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Shop All Link */}
      <div className="flex justify-center">
        <Link
          href="/collections"
          className="px-12 h-12 rounded-full border-2 text-sm font-semibold uppercase inline-flex items-center justify-center transition-all hover:bg-gray-50"
          style={{ borderColor: MAROON, color: MAROON }}
        >
          Shop All
        </Link>
      </div>
    </div>
  );
}
