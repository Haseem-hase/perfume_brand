"use client";

import Image from "next/image";
import { useState } from "react";
import { Bebas_Neue, Outfit } from "next/font/google";

const bebas = Bebas_Neue({ weight: "400", subsets: ["latin"] });
const outfit = Outfit({ subsets: ["latin"], weight: ["400", "500", "600", "700"] });

const GREEN = "#8A9F6A";

type TabContent = {
  title: string;
  ingredients: string;
  whatItIs: string;
  whatsSpecial: string;
  additionalInfo: string;
};

type ProductTabsProps = {
  productImage: string;
  productName: string;
  content: {
    about: TabContent;
    ingredients: TabContent;
    reviews: TabContent;
    directionsForUse: TabContent;
  };
};

export default function ProductTabs({
  productImage,
  productName,
  content,
}: ProductTabsProps) {
  const [activeTab, setActiveTab] = useState<"about" | "ingredients" | "reviews" | "directionsForUse">("about");

  const tabs = [
    { id: "about" as const, label: "ABOUT" },
    { id: "ingredients" as const, label: "INGREDIENTS" },
    { id: "reviews" as const, label: "REVIEWS" },
    { id: "directionsForUse" as const, label: "DIRECTIONS FOR USE" },
  ];

  const activeContent = content[activeTab];

  return (
    <div className={`bg-white ${outfit.className}`}>
      {/* Tabs Header - Centered */}
      <div>
        <div className="flex justify-center gap-8 overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`relative py-2 text-sm font-semibold uppercase whitespace-nowrap transition-colors ${
                activeTab === tab.id ? "text-[#8A9F6A]" : "text-gray-400"
              }`}
            >
              {tab.label}
              {activeTab === tab.id && (
                <div
                  className="absolute bottom-0 left-0 right-0 h-[2px]"
                  style={{ backgroundColor: GREEN }}
                />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Content Section */}
      <div className="px-10 pb-8 mt-6">
        <div className="relative flex flex-col lg:flex-row lg:h-[600px] gap-8">
          {/* Left Side - Product Image */}
          <div className="relative w-full lg:w-[52.5%] h-[600px] flex items-center justify-center">
            <div className="relative w-full h-full">
              <Image
                src={productImage}
                alt={productName}
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* Right Side - Content */}
          <div className="flex-1 lg:w-[47.5%] flex flex-col justify-center">
            {/* Title */}
            <h2
              className={`${bebas.className} text-5xl uppercase mb-6`}
              style={{ color: GREEN }}
            >
              {activeContent.title}
            </h2>

            {/* Ingredients Line */}
            <p className="text-sm font-semibold uppercase mb-8" style={{ color: GREEN }}>
              {activeContent.ingredients}
            </p>

            {/* What It Is Section */}
            <div className="mb-8 pt-6 border-t border-gray-200">
              <h3 className="text-xs font-bold uppercase mb-3 text-[#8A9F6A]">
                WHAT IT IS:
              </h3>
              <p className="text-sm leading-relaxed text-gray-700">
                {activeContent.whatItIs}
              </p>
            </div>

            {/* What's Special Section */}
            <div className="mb-8 pt-6 border-t border-gray-200">
              <h3 className="text-xs font-bold uppercase mb-3 text-[#8A9F6A]">
                WHAT'S SPECIAL:
              </h3>
              <p className="text-sm leading-relaxed text-gray-700">
                {activeContent.whatsSpecial}
              </p>
            </div>

            {/* Additional Info */}
            <div className="pt-6 border-t border-gray-200">
              <p className="text-xs leading-relaxed text-gray-500">
                {activeContent.additionalInfo}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
