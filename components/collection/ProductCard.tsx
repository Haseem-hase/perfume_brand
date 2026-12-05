import Image from "next/image";
import Link from "next/link";

type ProductCardProps = {
  slug: string;
  name: string;
  price: number | null;
  originalPrice?: number | null;
  image: string | null;
  hoverImage?: string | null;
  imageAlt?: string;
  category?: string;
  notes?: string;
  tag?: string;
  priority?: boolean;
  displayFontClass?: string;
};

export default function ProductCard({
  slug,
  name,
  price,
  originalPrice = null,
  image,
  hoverImage = null,
  imageAlt,
  category,
  notes,
  tag,
  priority = false,
  displayFontClass = "",
}: ProductCardProps) {
  const hasPrice = price !== null && typeof price === "number";
  const hasDiscount =
    hasPrice && originalPrice !== null && originalPrice > price;
  const discountPercentage =
    hasDiscount && originalPrice !== null && originalPrice > 0
      ? Math.round(((originalPrice - price) / originalPrice) * 100)
      : null;

  const badgeLabel =
    tag || (discountPercentage !== null ? `-${discountPercentage}%` : undefined);

  return (
    <Link
      href={`/collections/${slug}`}
      className="group block cursor-pointer overflow-hidden rounded-xl sm:rounded-2xl border border-neutral-200/80 bg-white transition-shadow duration-300 hover:shadow-lg"
    >
      {/* 4:5 Portrait Image Container */}
      <div className="relative aspect-[4/5] overflow-hidden bg-neutral-100">
        {image ? (
          <Image
            src={image}
            alt={imageAlt || name}
            fill
            priority={priority}
            loading={priority ? "eager" : "lazy"}
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw"
            className={`object-cover transition-all duration-700 group-hover:scale-105 ${
              hoverImage
                ? "group-hover:opacity-0 group-focus-visible:opacity-0"
                : ""
            }`}
          />
        ) : (
          <div className="flex h-full items-center justify-center text-xs text-neutral-400">
            Image unavailable
          </div>
        )}

        {hoverImage && (
          <Image
            src={hoverImage}
            alt=""
            fill
            loading="lazy"
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover opacity-0 transition-all duration-700 group-hover:scale-105 group-hover:opacity-100 group-focus-visible:opacity-100"
          />
        )}

        {/* Optional Top-Left Badge (e.g., Bestseller, Limited, Discount) */}
        {badgeLabel && (
          <span className="absolute left-2.5 top-2.5 sm:left-4 sm:top-4 z-10 rounded-full bg-white/90 px-2 py-0.5 sm:px-3 sm:py-1 text-[9px] sm:text-[10px] font-medium uppercase tracking-[0.15em] sm:tracking-[0.2em] text-neutral-900 backdrop-blur-xs">
            {badgeLabel}
          </span>
        )}

        {/* Hover Slide-Up Action Bar */}
        <div className="absolute inset-x-2.5 bottom-2.5 sm:inset-x-4 sm:bottom-4 z-10 translate-y-0 rounded-full bg-neutral-900 py-2 sm:py-3 text-center text-[10px] sm:text-xs uppercase tracking-[0.16em] sm:tracking-[0.2em] text-white opacity-100 transition-all duration-300 md:translate-y-2 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100">
          View Details
        </div>
      </div>

      {/* Editorial Product Details */}
      <div className="flex items-start justify-between gap-2 sm:gap-4 p-3 sm:p-5">
        <div className="min-w-0">
          {category && (
            <p className="text-[9px] sm:text-[10px] font-medium uppercase tracking-[0.18em] sm:tracking-[0.25em] text-[#8A9F6A]">
              {category}
            </p>
          )}
          <h2 className={`${displayFontClass} mt-0.5 sm:mt-1 truncate text-lg sm:text-2xl text-neutral-900`}>
            {name}
          </h2>
          {notes && (
            <p className="mt-0.5 sm:mt-1 line-clamp-1 text-xs sm:text-sm text-neutral-500">
              {notes}
            </p>
          )}
        </div>

        {hasPrice && (
          <div className="shrink-0 text-right">
            <p className={`${displayFontClass} text-base sm:text-xl font-medium text-neutral-900`}>
              ${price}
            </p>
            {hasDiscount && originalPrice !== null && (
              <p className="text-xs text-neutral-400 line-through">
                ${originalPrice}
              </p>
            )}
          </div>
        )}
      </div>
    </Link>
  );
}