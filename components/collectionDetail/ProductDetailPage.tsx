"use client";

import Image from "next/image";
import { useState } from "react";
import { ShoppingBag } from "lucide-react";
import { Bebas_Neue, Outfit } from "next/font/google";
import ProductTabs from "./ProductTabs";
import RelatedProducts from "./RelatedProducts";

const bebas = Bebas_Neue({ weight: "400", subsets: ["latin"] });
const outfit = Outfit({ subsets: ["latin"], weight: ["400", "500", "600", "700"] });

const MAROON = "#8A9F6A";
const MAROON_DARK = "#8A9F6A";

type ProductDetailProps = {
  product: {
    name: string;
    breadcrumbLabel?: string; // e.g. "VirgaMist" (defaults to name without spaces)
    category: string;
    description: string;
    price: number;
    originalPrice: number;
    rating: number;
    reviews: number;
    images: string[];
    sizes: string[];
    longDescription: string;
  };
};

export default function ProductDetailPage({ product }: ProductDetailProps) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [quantity, setQuantity] = useState(1);

  const handleQuantityChange = (action: "increment" | "decrement") => {
    if (action === "increment") setQuantity((prev) => prev + 1);
    else if (quantity > 1) setQuantity((prev) => prev - 1);
  };

  const breadcrumbLabel =
    product.breadcrumbLabel ?? product.name.split(" ").reverse().join("");

  // Tabs content data
  const tabsContent = {
    about: {
      title: "ABOUT",
      ingredients: "MIST VIRGA • ROSE WATER • ALOE VERA",
      whatItIs: "A refreshing facial mist for instant hydration throughout the day.",
      whatsSpecial:
        "Mist Virga is crafted with a blend of pure rose water, aloe vera extract, and vitamin E, creating an ultra-fine mist that instantly refreshes and deeply hydrates. The lightweight formula absorbs quickly without leaving any residue. Perfect for setting makeup, reviving tired skin, or adding a natural dewy glow anytime, anywhere.",
      additionalInfo:
        "HYPOALLERGENIC, dermatologist tested, paraben-free, cruelty free, non-comedogenic, suitable for all skin types. GLOSSIER Mist Virga buy in our online store Glossier Russia with courier delivery to your door.",
    },
    ingredients: {
      title: "INGREDIENTS",
      ingredients: "ROSE WATER • ALOE VERA • VITAMIN E • GLYCERIN",
      whatItIs: "Pure botanical extracts combined for maximum skin benefits.",
      whatsSpecial:
        "Each ingredient is carefully selected for its proven benefits. Rose water tones and balances, aloe vera soothes and heals, vitamin E protects and nourishes, while glycerin locks in moisture. All ingredients are sustainably sourced and cruelty-free.",
      additionalInfo:
        "Full ingredient list: Aqua, Rosa Damascena Flower Water, Aloe Barbadensis Leaf Extract, Tocopherol, Glycerin, Panthenol, Sodium Hyaluronate.",
    },
    reviews: {
      title: "REVIEWS",
      ingredients: "156 VERIFIED REVIEWS • 5.0 RATING",
      whatItIs: "See what our customers are saying about Mist Virga.",
      whatsSpecial:
        "Customers love the lightweight feel and instant refreshing effect. Many report using it throughout the day as a pick-me-up. The natural ingredients and lack of residue are frequently mentioned as standout features. Perfect for all skin types, from sensitive to combination.",
      additionalInfo:
        "All reviews are from verified purchasers. We never incentivize or edit customer feedback.",
    },
    directionsForUse: {
      title: "DIRECTIONS FOR USE",
      ingredients: "SIMPLE APPLICATION • ANYTIME USE",
      whatItIs: "Easy to use facial mist for instant hydration.",
      whatsSpecial:
        "Shake well before use. Hold bottle 8-10 inches from face and mist in an X and T motion. Use on clean skin before moisturizer, over makeup to set, or throughout the day for a refresh. Can also be sprayed on body or hair for a light, refreshing boost.",
      additionalInfo:
        "For best results, store in a cool place away from direct sunlight. Use within 12 months of opening.",
    },
  };

  const relatedProducts = [
    {
      id: 1,
      name: "EYE CREAM",
      price: 28,
      image: "/assets/Images/perfume1.webp",
    },
    {
      id: 2,
      name: "SCRUB",
      price: 42,
      image: "/assets/Images/front-view-cologne-bottle-rotten-tree-branch-beige-wooden-background.jpg",
    },
    {
      id: 3,
      name: "ORGANIC OIL",
      price: 35,
      image: "/assets/Images/perfume1.webp",
    },
  ];

  return (
    <div className={`min-h-screen bg-white ${outfit.className}`}>
      {/* Breadcrumb */}
      <div className="px-10 pt-6 text-xs" style={{ color: MAROON }}>
        Home/Cataloge/ForFace/
        <span className="font-semibold">{breadcrumbLabel}</span>
      </div>

      {/* Main Product Section */}
      <div className="px-10 pt-5 pb-8">
        <div className="relative flex flex-col lg:flex-row lg:h-[600px]">
          {/* Left Side - Image */}
          <div className="relative w-full aspect-square lg:aspect-auto lg:w-[52.5%] lg:h-full lg:rounded-l-2xl lg:rounded-r-none rounded-2xl overflow-hidden">
            <Image
              src={product.images[selectedImage]}
              alt={product.name}
              fill
              priority
              className="object-cover"
            />

            {/* Thumbnails overlay */}
            <div className="absolute top-5 left-5 flex flex-col gap-2 z-10">
              {product.images.map((image, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => setSelectedImage(index)}
                  className={`relative w-[52px] h-[52px] rounded-lg overflow-hidden bg-white ${
                    selectedImage === index ? "ring-2 ring-white" : ""
                  }`}
                >
                  <Image
                    src={image}
                    alt={`${product.name} thumbnail ${index + 1}`}
                    fill
                    sizes="52px"
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Right Side - Details Card */}
          <div className="relative z-10 flex-1 bg-white lg:rounded-r-2xl lg:rounded-l-none rounded-2xl shadow-[0_4px_30px_rgba(0,0,0,0.08)] p-7 -mt-4 lg:mt-0 lg:-ml-2.5 flex flex-col justify-center">
            {/* Rating */}
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-[1px]">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className="w-3 h-3"
                    viewBox="0 0 20 20"
                    style={{
                      color: i < Math.floor(product.rating) ? MAROON : "#d1d5db",
                      fill: "currentColor",
                    }}
                  >
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                  </svg>
                ))}
              </div>
              <span className="text-[10px] font-semibold text-black">
                {product.reviews} reviews
              </span>
            </div>

            {/* Category */}
            <div
              className="mt-1 text-xs uppercase"
              style={{ color: MAROON }}
            >
              {product.category}
            </div>

            {/* Product Name */}
            <h1
              className={`${bebas.className} mt-4 text-[44px] leading-none uppercase tracking-normal`}
              style={{ color: MAROON_DARK }}
            >
              {product.name}
            </h1>

            {/* Subtitle */}
            <p className="mt-3 text-sm text-gray-500 font-sans">
              {product.description}
            </p>

            {/* Price */}
            <div className="mt-5 flex items-baseline gap-2.5">
              <span
                className="text-xl font-bold"
                style={{ color: MAROON_DARK }}
              >
                ${product.price}
              </span>
              <span className="text-sm font-semibold text-gray-500 line-through">
                ${product.originalPrice}
              </span>
            </div>

            {/* Long Description */}
            <p className="mt-6 text-xs leading-[1.7] text-gray-500 font-sans">
              {product.longDescription}
            </p>

            {/* Size Selection */}
            <div className="mt-7">
              <h3 className="text-[11px] font-medium uppercase text-black mb-3">
                Select Size
              </h3>
              <div className="flex gap-3">
                {product.sizes.map((size) => {
                  const active = selectedSize === size;
                  return (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className="flex items-center gap-2 px-4 h-8 rounded-full text-xs font-semibold border transition-all"
                      style={{
                        backgroundColor: active ? MAROON : "#fff",
                        color: active ? "#fff" : "#000",
                        borderColor: MAROON,
                      }}
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full border"
                        style={{
                          backgroundColor: active ? "#fff" : "transparent",
                          borderColor: active ? "#fff" : MAROON,
                        }}
                      />
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity and Add to Cart */}
            <div className="mt-8 flex items-center gap-4">
              <div
                className="flex items-center justify-between w-[75px] h-10 rounded-full border px-3 text-xs font-medium"
                style={{ borderColor: MAROON }}
              >
                <button
                  onClick={() => handleQuantityChange("decrement")}
                  className="hover:opacity-60 transition-opacity"
                >
                  -
                </button>
                <span className="font-semibold">{quantity}</span>
                <button
                  onClick={() => handleQuantityChange("increment")}
                  className="hover:opacity-60 transition-opacity"
                >
                  +
                </button>
              </div>

              <button
                className="flex-1 h-10 rounded-full text-white text-xs font-semibold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
                style={{ backgroundColor: MAROON }}
              >
                <ShoppingBag className="w-3.5 h-3.5" strokeWidth={2} />
                Add To Cart
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Product Tabs Section */}
      <ProductTabs
        productImage={product.images[0]}
        productName={product.name}
        content={tabsContent}
      />

      {/* Related Products Section */}
      <RelatedProducts products={relatedProducts} />
    </div>
  );
}