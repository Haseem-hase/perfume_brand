"use client";

import Image from "next/image";
import { useState } from "react";
import { ShoppingBag } from "lucide-react";
import ProductTabs from "./ProductTabs";
import RelatedProducts from "./RelatedProducts";

const MAROON = "#8A9F6A";
const MAROON_DARK = "#8A9F6A";

type ProductVariant = {
  size: string;
  price: number;
  originalPrice: number;
};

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
    variants?: ProductVariant[];
    longDescription: string;
  };
};

export default function ProductDetailPage({ product }: ProductDetailProps) {
  const sizeOptions: ProductVariant[] = product.variants?.length
    ? product.variants
    : product.sizes.map((size) => ({
        size,
        price: product.price,
        originalPrice: product.originalPrice,
      }));

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState(sizeOptions[0]?.size ?? "");
  const [quantity, setQuantity] = useState(1);

  const activeVariant =
    sizeOptions.find((variant) => variant.size === selectedSize) ?? sizeOptions[0];
  const displayPrice = activeVariant?.price ?? product.price;
  const displayOriginalPrice =
    activeVariant?.originalPrice ?? product.originalPrice;

  const galleryImages = product.images.slice(0, 2);

  const handleQuantityChange = (action: "increment" | "decrement") => {
    if (action === "increment") setQuantity((prev) => prev + 1);
    else if (quantity > 1) setQuantity((prev) => prev - 1);
  };

  const breadcrumbLabel =
    product.breadcrumbLabel ?? product.name.split(" ").reverse().join("");

  // Product Tabs content structure (mirrors expected backend API shape for ProductTabs)
  const tabsContent = {
    about: {
      title: "ABOUT",
      subtitle: `${product.name} • ${product.category} EAU DE PARFUM`,
      sections: [
        {
          heading: "OLFACTORY PROFILE",
          content: `${product.description}. ${product.longDescription}`,
        },
        {
          heading: "CRAFTSMANSHIP & LONGEVITY",
          content:
            "Composed in small batches by Olour using high-concentration aromatic oils for an enduring 8–10 hour skin trail. Balanced projection moves seamlessly from daytime clarity to warm evening depth.",
        },
      ],
      additionalInfo:
        "PARABEN-FREE • PHTHALATE-FREE • CRUELTY-FREE • SMALL-BATCH OLOUR ATELIER FORMULATION.",
    },
    ingredients: {
      title: "INGREDIENTS",
      subtitle: "BOTANICAL EXTRACTS • ESSENTIAL OILS • ORGANIC CANE ALCOHOL",
      sections: [
        {
          heading: "KEY AROMATIC MATERIALS",
          content:
            "Built around cold-pressed citrus zest, steam-distilled florals, sustainably harvested woods, and aged resin accords blended in pure botanical grain alcohol for clean skin evaporation.",
        },
        {
          heading: "FULL INCI LIST",
          content:
            "Alcohol Denat., Parfum (Fragrance), Aqua (Water), Limonene, Linalool, Citronellol, Geraniol, Coumarin, Citral, Benzyl Benzoate.",
        },
      ],
      additionalInfo:
        "FORMULATED TO IFRA SAFETY STANDARDS. FREE FROM SYNTHETIC DYES AND HARSH STABILIZERS.",
    },
    reviews: {
      title: "REVIEWS",
      subtitle: `${product.reviews} VERIFIED REVIEWS • ${product.rating.toFixed(1)} OUT OF 5.0`,
      sections: [
        {
          heading: "CUSTOMER IMPRESSIONS",
          content: `Wearers consistently highlight the refined balance and signature presence of ${product.name}, noting its smooth transition on the skin without overpowering sweetness or sharpness.`,
        },
        {
          heading: "WEAR TIME & PRESENTATION",
          content:
            "Praised for lasting cleanly from morning through evening on clothes and pulse points, housed in Olour's weighted minimalist glass flacon with a fine-mist atomizer.",
        },
      ],
      additionalInfo:
        "ALL REVIEWS COME FROM VERIFIED OLOUR CUSTOMERS AND ARE PUBLISHED WITHOUT EDITORIAL ALTERATION.",
    },
    directionsForUse: {
      title: "DIRECTIONS FOR USE",
      subtitle: "PULSE POINTS • 15–20 CM DISTANCE • DO NOT RUB",
      sections: [
        {
          heading: "APPLICATION RITUAL",
          content:
            "Hold the bottle 15–20 cm away and mist once or twice onto clean, moisturized pulse points—neck, inner wrists, and behind the ears. Let the scent dry naturally without rubbing wrists together.",
        },
        {
          heading: "STORAGE & CARE",
          content:
            "Keep the cap tightly closed and store upright in a cool, dry space away from direct sunlight or bathroom humidity to preserve top-note freshness.",
        },
      ],
      additionalInfo:
        "FOR EXTERNAL USE ONLY. FLAMMABLE UNTIL DRY. BEST ENJOYED WITHIN 36 MONTHS OF OPENING.",
    },
  };

  const relatedProducts = [
    {
      id: 1,
      name: "EYE CREAM",
      price: 28,
      image: "/assets/Images/perfumehand.webp",
    },
    {
      id: 2,
      name: "SCRUB",
      price: 42,
      image: "/assets/Images/perfumepacket.webp",
    },
    {
      id: 3,
      name: "ORGANIC OIL",
      price: 35,
      image: "/assets/Images/fresh.webp",
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Breadcrumb */}
      <div className="px-4 sm:px-6 md:px-10 pt-6 text-xs" style={{ color: MAROON }}>
        Home/Cataloge/ForFace/
        <span className="font-semibold">{breadcrumbLabel}</span>
      </div>

      {/* Main Product Section */}
      <div className="px-4 sm:px-6 md:px-10 pt-5 pb-8">
        <div className="relative flex flex-col lg:flex-row lg:h-[600px]">
          {/* Left Side - Image */}
          <div className="relative w-full aspect-square lg:aspect-auto lg:w-[52.5%] lg:h-full lg:rounded-l-2xl lg:rounded-r-none rounded-2xl overflow-hidden">
            <Image
              src={galleryImages[selectedImage] ?? galleryImages[0]}
              alt={product.name}
              fill
              priority
              className="object-cover"
            />

            {/* Thumbnails overlay */}
            <div className="absolute top-5 left-5 flex flex-col gap-2 z-10">
              {galleryImages.map((image, index) => (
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
              className="mt-4 text-5xl font-bold tracking-tight md:text-7xl uppercase leading-none"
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
                ${displayPrice}
              </span>
              <span className="text-sm font-semibold text-gray-500 line-through">
                ${displayOriginalPrice}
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
                {sizeOptions.map(({ size }) => {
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
        productImage="/assets/Images/fruity.webp"
        productName={product.name}
        content={tabsContent}
      />

      {/* Related Products Section */}
      <RelatedProducts products={relatedProducts} />
    </div>
  );
}