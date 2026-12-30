"use client";

import HeadingMark from "@/components/ui/HeadingMark";
import Image from "next/image";
import { useState } from "react";
import { buildSanityImageUrl } from "@/lib/sanity/imageHelpers";
import type {
  PerfumeImage,
  PerfumeTabKey,
  PerfumeTabsContent,
} from "@/types/perfume.types";

const GREEN = "#8A9F6A";

const TAB_CONFIG: readonly { id: PerfumeTabKey; label: string }[] = [
  { id: "about", label: "ABOUT" },
  { id: "ingredients", label: "INGREDIENTS" },
  { id: "reviews", label: "REVIEWS" },
  { id: "directionsForUse", label: "DIRECTIONS FOR USE" },
];

type ProductTabsProps = {
  tabImage: PerfumeImage | null;
  productName: string;
  tabsContent: PerfumeTabsContent;
};

export default function ProductTabs({
  tabImage,
  productName,
  tabsContent,
}: ProductTabsProps) {
  const availableTabs = TAB_CONFIG.filter((tab) => {
    const data = tabsContent[tab.id];
    return Boolean(
      data &&
        (data.title ||
          data.subtitle ||
          data.sections.length > 0 ||
          data.additionalInfo)
    );
  });

  const [activeTab, setActiveTab] = useState<PerfumeTabKey | null>(
    availableTabs[0]?.id ?? null
  );

  const selectedTab =
    availableTabs.find((tab) => tab.id === activeTab) ??
    availableTabs[0] ??
    null;

  const activeContent = selectedTab ? tabsContent[selectedTab.id] : null;
  const tabImageUrl = buildSanityImageUrl(tabImage, {
    width: 900,
    height: 1125,
    quality: 85,
  });

  if (!activeContent && !tabImageUrl) {
    return null;
  }

  return (
    <div className="bg-white">
      {/* Tabs Header - Centered & Responsive */}
      {availableTabs.length > 0 && (
        <div className="px-4 sm:px-6 md:px-10">
          <div
            role="tablist"
            aria-label="Product information tabs"
            className="flex flex-nowrap overflow-x-auto scrollbar-hide -mx-4 px-4 sm:mx-0 sm:px-0 sm:overflow-visible sm:justify-center gap-5 sm:gap-8"
          >
            {availableTabs.map((tab) => {
              const isActive = selectedTab?.id === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative shrink-0 py-2 text-xs sm:text-sm font-semibold uppercase whitespace-nowrap transition-colors cursor-pointer ${
                    isActive
                      ? "text-[#8A9F6A]"
                      : "text-gray-400 hover:text-gray-600"
                  }`}
                >
                  {tab.label}
                  {isActive && (
                    <div
                      className="absolute bottom-0 left-0 right-0 h-[2px]"
                      style={{ backgroundColor: GREEN }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Content Section */}
      <div className="px-4 sm:px-6 md:px-10 pb-8 mt-6">
        <div className="relative flex flex-col lg:flex-row lg:min-h-[600px] gap-6 lg:gap-8">
          {/* Left Side - Tab Image */}
          {tabImageUrl && (
            <div className="relative w-full lg:w-[52.5%] h-72 sm:h-96 lg:h-[600px] flex items-center justify-center">
              <div className="relative w-full h-full overflow-hidden rounded-xl lg:rounded-none">
                <Image
                  src={tabImageUrl}
                  alt={tabImage?.altText || productName}
                  fill
                  loading="lazy"
                  sizes="(max-width: 1024px) 100vw, 52vw"
                  className="object-cover"
                />
              </div>
            </div>
          )}

          {/* Right Side - Content */}
          {activeContent && (
            <div
              className={`flex-1 ${
                tabImageUrl ? "lg:w-[47.5%]" : ""
              } flex flex-col justify-center`}
            >
              {/* Title */}
              <h2
                className="text-5xl font-bold tracking-tight md:text-7xl uppercase mb-6"
                style={{ color: GREEN }}
              >
                <HeadingMark
                  key={selectedTab?.id}
                  name={selectedTab?.id === "ingredients" ? "leaf"
                    : selectedTab?.id === "reviews" ? "quotes"
                    : selectedTab?.id === "directionsForUse" ? "perfume" : "book"}
                  position="start"
                />
                {activeContent.title}
              </h2>

              {/* Subtitle Line */}
              {activeContent.subtitle && (
                <p
                  className="text-sm font-semibold uppercase mb-8"
                  style={{ color: GREEN }}
                >
                  {activeContent.subtitle}
                </p>
              )}

              {/* Tab Sections */}
              {activeContent.sections.map((section) => (
                <div
                  key={section._key}
                  className="mb-8 pt-6 border-t border-gray-200"
                >
                  <h3 className="text-xs font-bold uppercase mb-3 text-[#8A9F6A]">
                    {section.heading}
                  </h3>
                  <p className="whitespace-pre-line text-sm leading-relaxed text-gray-700">
                    {section.content}
                  </p>
                </div>
              ))}

              {/* Additional Info */}
              {activeContent.additionalInfo && (
                <div className="pt-6 border-t border-gray-200">
                  <p className="whitespace-pre-line text-xs leading-relaxed text-gray-500">
                    {activeContent.additionalInfo}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
