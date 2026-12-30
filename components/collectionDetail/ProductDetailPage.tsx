"use client";

import HeadingMark from "@/components/ui/HeadingMark";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ShoppingBag } from "lucide-react";
import ProductTabs from "./ProductTabs";
import RelatedProducts from "./RelatedProducts";
import {
  buildSanityImageUrl,
  deduplicateSanityImages,
} from "@/lib/sanity/imageHelpers";
import type { PerfumeDetails } from "@/types/perfume.types";

const MAROON = "#8A9F6A";
const MAROON_DARK = "#8A9F6A";
const WHATSAPP_NUMBER = "919645550501";

function formatPrice(value: number): string {
  return Number.isInteger(value) ? String(value) : value.toFixed(2);
}

type ProductDetailProps = {
  perfume: PerfumeDetails;
};

export default function ProductDetailPage({ perfume }: ProductDetailProps) {
  const galleryImages = useMemo(
    () => deduplicateSanityImages(perfume.images),
    [perfume.images]
  );

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedVariantKey, setSelectedVariantKey] = useState<string | null>(
    perfume.variants[0]?._key ?? null
  );
  const [quantity, setQuantity] = useState(1);

  const selectedVariant =
    perfume.variants.find((variant) => variant._key === selectedVariantKey) ??
    perfume.variants[0] ??
    null;

  const price = selectedVariant?.price ?? null;
  const originalPrice = selectedVariant?.originalPrice ?? null;
  const hasDiscount =
    price !== null && originalPrice !== null && originalPrice > price;
  const discountPercentage =
    hasDiscount && price !== null && originalPrice !== null && originalPrice > 0
      ? Math.round(((originalPrice - price) / originalPrice) * 100)
      : null;

  const activeGalleryImage =
    galleryImages[selectedImage] ?? galleryImages[0] ?? null;
  const mainImageUrl = buildSanityImageUrl(activeGalleryImage, {
    width: 900,
    height: 1125,
    quality: 85,
  });

  const whatsappUrl = useMemo(() => {
    const shareImageUrl =
      mainImageUrl ||
      buildSanityImageUrl(perfume.mainImage, {
        width: 900,
        height: 1125,
        quality: 85,
      });

    const lines = [
      "Hello Olour Perfumes, I would like to buy:",
      "",
      `Product: ${perfume.name}`,
      `Category: ${perfume.category.name}`,
    ];

    if (perfume.shortDescription?.trim()) {
      lines.push(`Details: ${perfume.shortDescription.trim()}`);
    }

    if (selectedVariant?.size) {
      lines.push(`Size: ${selectedVariant.size}`);
    }

    lines.push(`Quantity: ${quantity}`);

    if (price !== null) {
      lines.push(`Unit Price: ₹${formatPrice(price)}`);
      lines.push(`Total Price: ₹${formatPrice(price * quantity)}`);
    } else {
      lines.push("Price: Pricing currently unavailable");
    }

    if (shareImageUrl) {
      lines.push(`Image: ${shareImageUrl}`);
    }

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      lines.join("\n")
    )}`;
  }, [
    mainImageUrl,
    perfume.mainImage,
    perfume.name,
    perfume.category.name,
    perfume.shortDescription,
    selectedVariant,
    quantity,
    price,
  ]);

  const handleQuantityChange = (action: "increment" | "decrement") => {
    if (action === "increment") setQuantity((prev) => prev + 1);
    else if (quantity > 1) setQuantity((prev) => prev - 1);
  };

  const breadcrumbLabel = perfume.breadcrumbLabel || perfume.name;

  return (
    <div className="min-h-screen bg-white">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="px-4 sm:px-6 md:px-10 pt-6 text-xs"
        style={{ color: MAROON }}
      >
        <Link href="/" className="hover:underline">
          Home
        </Link>
        <span> / </span>
        <Link
          href={`/collections?category=${encodeURIComponent(perfume.category.slug)}`}
          className="hover:underline"
        >
          {perfume.category.name}
        </Link>
        <span> / </span>
        <span className="font-semibold">{breadcrumbLabel}</span>
      </nav>

      {/* Main Product Section */}
      <div className="px-4 sm:px-6 md:px-10 pt-5 pb-8">
        <div className="relative flex flex-col lg:flex-row lg:h-[600px]">
          {/* Left Side - Image */}
          <div className="relative w-full aspect-square lg:aspect-auto lg:w-[52.5%] lg:h-full lg:rounded-l-2xl lg:rounded-r-none rounded-2xl overflow-hidden bg-neutral-100">
            {mainImageUrl ? (
              <Image
                src={mainImageUrl}
                alt={activeGalleryImage?.altText || perfume.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 52vw"
                className="object-cover"
              />
            ) : (
              <div className="flex h-full items-center justify-center text-sm text-neutral-400">
                Image unavailable
              </div>
            )}

            {/* Thumbnails overlay */}
            {galleryImages.length > 0 && (
              <div className="absolute top-5 left-5 flex flex-col gap-2 z-10">
                {galleryImages.map((image, index) => {
                  const thumbUrl = buildSanityImageUrl(image, {
                    width: 140,
                    height: 140,
                    quality: 75,
                  });
                  if (!thumbUrl) return null;

                  const isActive =
                    (galleryImages[selectedImage]
                      ? selectedImage
                      : 0) === index;

                  return (
                    <button
                      key={image._key || `${index}`}
                      type="button"
                      aria-label={`Select image ${index + 1}`}
                      aria-pressed={isActive}
                      onClick={() => setSelectedImage(index)}
                      className={`relative w-[52px] h-[52px] rounded-lg overflow-hidden bg-white cursor-pointer ${
                        isActive ? "ring-2 ring-white" : "opacity-80 hover:opacity-100"
                      }`}
                    >
                      <Image
                        src={thumbUrl}
                        alt={
                          image.altText || `${perfume.name} thumbnail ${index + 1}`
                        }
                        fill
                        loading="lazy"
                        sizes="52px"
                        className="object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            )}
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
                      color:
                        i < Math.floor(perfume.rating) ? MAROON : "#d1d5db",
                      fill: "currentColor",
                    }}
                  >
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                  </svg>
                ))}
              </div>
              <span className="text-[10px] font-semibold text-black">
                {perfume.reviews > 0
                  ? `${perfume.reviews} ${perfume.reviews === 1 ? "review" : "reviews"}`
                  : "No reviews yet"}
              </span>
            </div>

            {/* Category */}
            <div
              className="mt-1 text-xs uppercase"
              style={{ color: MAROON }}
            >
              {perfume.category.name}
            </div>

            {/* Product Name */}
            <h1
              className="mt-4 text-5xl font-bold tracking-tight md:text-7xl uppercase leading-none"
              style={{ color: MAROON_DARK }}
            >
              <HeadingMark name="perfume" position="start" />
              {perfume.name}
            </h1>

            {/* Subtitle */}
            <p className="mt-3 text-sm text-gray-500 font-sans">
              {perfume.shortDescription}
            </p>

            {/* Price */}
            {price !== null ? (
              <div className="mt-5 flex items-baseline gap-2.5">
                <span
                  className="text-xl font-bold"
                  style={{ color: MAROON_DARK }}
                >
                  ₹{price}
                </span>
                {hasDiscount && originalPrice !== null && (
                  <span className="text-sm font-semibold text-gray-500 line-through">
                    ₹{originalPrice}
                  </span>
                )}
                {discountPercentage !== null && (
                  <span
                    className="rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider"
                    style={{
                      backgroundColor: "rgba(138, 159, 106, 0.14)",
                      color: MAROON_DARK,
                    }}
                  >
                    -{discountPercentage}%
                  </span>
                )}
              </div>
            ) : (
              <p className="mt-5 text-xs text-gray-500">
                Pricing currently unavailable
              </p>
            )}

            {/* Long Description */}
            <p className="mt-6 whitespace-pre-line text-xs leading-[1.7] text-gray-500 font-sans">
              {perfume.longDescription}
            </p>

            {/* Size Selection */}
            <div className="mt-7">
              <h3 className="text-[11px] font-medium uppercase text-black mb-3">
                Select Size
              </h3>
              {perfume.variants.length > 0 ? (
                <div className="flex flex-wrap gap-3">
                  {perfume.variants.map((variant) => {
                    const active = selectedVariant?._key === variant._key;
                    return (
                      <button
                        key={variant._key}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setSelectedVariantKey(variant._key)}
                        className="flex items-center gap-2 px-4 h-8 rounded-full text-xs font-semibold border transition-all cursor-pointer"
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
                        {variant.size}
                      </button>
                    );
                  })}
                </div>
              ) : (
                <p className="text-xs text-gray-500">No sizes available</p>
              )}
            </div>

            {/* Quantity and Buy Now via WhatsApp */}
            <div className="mt-8 flex items-center gap-4">
              <div
                className="flex items-center justify-between w-[75px] h-10 rounded-full border px-3 text-xs font-medium"
                style={{ borderColor: MAROON }}
              >
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  onClick={() => handleQuantityChange("decrement")}
                  className="hover:opacity-60 transition-opacity cursor-pointer"
                >
                  -
                </button>
                <span className="font-semibold">{quantity}</span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  onClick={() => handleQuantityChange("increment")}
                  className="hover:opacity-60 transition-opacity cursor-pointer"
                >
                  +
                </button>
              </div>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 h-10 rounded-full text-white text-xs font-semibold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity cursor-pointer"
                style={{ backgroundColor: MAROON }}
              >
                <ShoppingBag className="w-3.5 h-3.5" strokeWidth={2} />
                Buy Now
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Product Tabs Section */}
      <ProductTabs
        tabImage={perfume.tabImage}
        productName={perfume.name}
        tabsContent={perfume.tabsContent}
      />

      {/* Related Products Section */}
      <RelatedProducts products={perfume.relatedProducts} />
    </div>
  );
}
