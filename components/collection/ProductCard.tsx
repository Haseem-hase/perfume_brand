import Image from "next/image";
import Link from "next/link";

type ProductCardProps = {
  id: number;
  name: string;
  price: number;
  image: string;
  category?: string;
  notes?: string;
  tag?: string;
  priority?: boolean;
  displayFontClass?: string;
};

export default function ProductCard({
  id,
  name,
  price,
  image,
  category,
  notes,
  tag,
  priority = false,
  displayFontClass = "",
}: ProductCardProps) {
  return (
    <Link
      href={`/collections/${id}`}
      className="group block cursor-pointer overflow-hidden rounded-xl sm:rounded-2xl border border-neutral-200/80 bg-white transition-shadow duration-300 hover:shadow-lg"
    >
      {/* 4:5 Portrait Image Container */}
      <div className="relative aspect-[4/5] overflow-hidden bg-neutral-100">
        <Image
          src={image}
          alt={name}
          fill
          priority={priority}
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />

        {/* Optional Top-Left Badge (e.g., Bestseller, Limited, New) */}
        {tag && (
          <span className="absolute left-2.5 top-2.5 sm:left-4 sm:top-4 rounded-full bg-white/90 px-2 py-0.5 sm:px-3 sm:py-1 text-[9px] sm:text-[10px] font-medium uppercase tracking-[0.15em] sm:tracking-[0.2em] text-neutral-900 backdrop-blur-xs">
            {tag}
          </span>
        )}

        {/* Hover Slide-Up Action Bar */}
        <div className="absolute inset-x-2.5 bottom-2.5 sm:inset-x-4 sm:bottom-4 translate-y-0 rounded-full bg-neutral-900 py-2 sm:py-3 text-center text-[10px] sm:text-xs uppercase tracking-[0.16em] sm:tracking-[0.2em] text-white opacity-100 transition-all duration-300 md:translate-y-2 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100">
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

        <p className={`${displayFontClass} shrink-0 text-base sm:text-xl font-medium text-neutral-900`}>
          ${price}
        </p>
      </div>
    </Link>
  );
}