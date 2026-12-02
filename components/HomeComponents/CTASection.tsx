import Image from "next/image";
import Link from "next/link";

export default function CTASection() {
  return (
    <section className="py-16 px-10">
      <div className="mx-auto max-w-7xl">
        <div className="relative overflow-hidden rounded-3xl h-[500px]">
          {/* Background Image */}
          <Image
            src="/assets/Images/front-view-cologne-bottle-rotten-tree-branch-beige-wooden-background.jpg"
            alt="Perfume Collection"
            fill
            className="object-cover"
          />
          
          {/* Overlay */}
          <div className="absolute inset-0 bg-black/40" />

          {/* Content */}
          <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6">
            <h2 className="text-5xl font-light tracking-tight md:text-7xl uppercase text-white mb-6 max-w-3xl leading-tight">
              Discover Your Signature Scent
            </h2>
            <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl">
              Explore our exclusive collection of premium fragrances crafted to match your unique personality and style.
            </p>
            <Link
              href="/shop"
              className="px-8 py-4 bg-white text-black font-medium text-lg rounded-full hover:bg-gray-100 transition-colors"
            >
              Shop Now
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
