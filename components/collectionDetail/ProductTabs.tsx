"use client";

import Image from "next/image";
import { useState } from "react";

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
    <div className="bg-white">
      {/* Tabs Header - Centered & Responsive */}
      <div className="px-4 sm:px-6 md:px-10">
        <div className="flex flex-wrap sm:flex-nowrap justify-center gap-x-5 gap-y-2 sm:gap-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`relative shrink-0 py-2 text-xs sm:text-sm font-semibold uppercase whitespace-nowrap transition-colors cursor-pointer ${
                activeTab === tab.id ? "text-[#8A9F6A]" : "text-gray-400 hover:text-gray-600"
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
      <div className="px-4 sm:px-6 md:px-10 pb-8 mt-6">
        <div className="relative flex flex-col lg:flex-row lg:h-[600px] gap-6 lg:gap-8">
          {/* Left Side - Product Image */}
          <div className="relative w-full lg:w-[52.5%] h-72 sm:h-96 lg:h-[600px] flex items-center justify-center">
            <div className="relative w-full h-full overflow-hidden rounded-xl lg:rounded-none">
              <Image
                src={productImage}
                alt={productName}
                fill
                sizes="(max-width: 1024px) 100vw, 52vw"
                className="object-cover"
              />
            </div>
          </div>

          {/* Right Side - Content */}
          <div className="flex-1 lg:w-[47.5%] flex flex-col justify-center">
            {/* Title */}
            <h2
              className="text-5xl font-bold tracking-tight md:text-7xl uppercase mb-6"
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
                WHAT&apos;S SPECIAL:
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
