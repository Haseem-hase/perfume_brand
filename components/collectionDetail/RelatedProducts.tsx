"use client";

import Image from "next/image";
import { Heart, ShoppingBag } from "lucide-react";
import { Bebas_Neue, Outfit } from "next/font/google";
import { Creepster } from "next/font/google";

const bebas = Bebas_Neue({ weight: "400", subsets: ["latin"] });
const outfit = Outfit({ subsets: ["latin"], weight: ["400", "500", "600", "700"] });
const creepster = Creepster({ weight: "400", subsets: ["latin"] });

const MAROON = "#8A9F6A";

type RelatedProduct = {
  id: number;
  name: string;
  price: number;
  image: string;
};

type RelatedProductsProps = {
  products: RelatedProduct[];
};

export default function RelatedProducts({ products }: RelatedProductsProps) {
  return (
    <div className={`bg-white px-10 py-12 ${outfit.className}`}>
      {/* Section Title */}
      <h2 className={`${creepster.className} text-3xl md:text-4xl uppercase mb-8`} style={{ color: "#8A9F6A" }}>
        You may also like
      </h2>

      {/* Product Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {products.map((product) => (
          <div key={product.id} className="relative group">
            {/* Product Card */}
            <div className="relative aspect-square rounded-2xl overflow-hidden mb-4">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover"
              />
              
              {/* Product Name Overlay */}
              <div className="absolute top-6 left-6">
                <h3
                  className={`${bebas.className} text-4xl uppercase text-white tracking-wide`}
                >
                  {product.name}
                </h3>
              </div>

              {/* Wishlist Button */}
              <button
                className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white flex items-center justify-center hover:bg-gray-100 transition-colors"
                aria-label="Add to wishlist"
              >
                <Heart className="w-5 h-5 text-gray-700" />
              </button>
            </div>

            {/* Price and Add to Cart Buttons */}
            <div className="flex gap-3">
              {/* Price Button */}
              <button
                className="px-8 h-12 rounded-full text-white text-sm font-semibold transition-opacity hover:opacity-90"
                style={{ backgroundColor: MAROON }}
              >
                ${product.price}
              </button>

              {/* Add to Cart Button */}
              <button
                className="flex-1 h-12 rounded-full text-white text-sm font-semibold flex items-center justify-center gap-2 transition-opacity hover:opacity-90"
                style={{ backgroundColor: MAROON }}
              >
                <ShoppingBag className="w-4 h-4" strokeWidth={2} />
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Shop All Button */}
      <div className="flex justify-center">
        <button
          className="px-12 h-12 rounded-full border-2 text-sm font-semibold uppercase transition-all hover:bg-gray-50"
          style={{ borderColor: MAROON, color: MAROON }}
        >
          Shop All
        </button>
      </div>
    </div>
  );
}
