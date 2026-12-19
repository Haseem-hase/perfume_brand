import { Award, Truck, RotateCcw, Shield } from "lucide-react";
import { ScrollRevealGroup, ScrollRevealItem } from "@/components/ui/ScrollReveal";

export default function FeaturesSection() {
  const features = [
    {
      icon: Award,
      title: "Outstanding Quality",
      description: "We pride ourselves to offer the best quality in class. No compromises.",
    },
    {
      icon: Truck,
      title: "Free Shipping",
      description: "Free Shipping Available for Instant Payment Orders",
    },
    {
      icon: RotateCcw,
      title: "Free Returns",
      description: "Have peace of mind with our free return policy. Terms may apply.",
    },
    {
      icon: Shield,
      title: "Secure payments",
      description: "100% secure & protected payments. Shop with your preferred option",
    },
  ];

  return (
    <div
      aria-label="Key Features"
      className="w-full border-t border-white/20 bg-[#0B0B0D]/35 px-4 py-2.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] backdrop-blur-xl backdrop-saturate-150 sm:px-6 sm:py-3 md:px-10 md:py-3.5"
    >
      <div className="w-full">
        <ScrollRevealGroup className="grid grid-cols-2 md:grid-cols-4 gap-y-2 md:gap-y-0">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            const isNotLast = index < features.length - 1;
            const isLeftColMobile = index % 2 === 0;
            const isTopRowMobile = index < 2;

            return (
              <ScrollRevealItem
                key={index}
                className={`flex items-center gap-3 sm:gap-3.5 py-1 border-white/15 md:px-4 lg:px-6 md:first:pl-0 md:last:pr-0 ${
                  isNotLast ? "md:border-r" : ""
                } ${isLeftColMobile ? "border-r pl-0 pr-2.5 sm:pr-4" : "pl-2.5 pr-0 sm:pl-4"} ${
                  isTopRowMobile ? "border-b md:border-b-0" : ""
                }`}
              >
                {/* Icon */}
                <Icon
                  className="h-7 w-7 sm:h-8 sm:w-8 md:h-9 md:w-9 lg:h-10 lg:w-10 shrink-0 text-white"
                  strokeWidth={1.5}
                />

                <div className="min-w-0 text-left">
                  {/* Title */}
                  <h3 className="text-white text-xs sm:text-sm font-semibold leading-tight">
                    {feature.title}
                  </h3>

                  {/* Description */}
                  <p className="mt-0.5 text-white/90 text-[10px] sm:text-xs leading-snug line-clamp-2">
                    {feature.description}
                  </p>
                </div>
              </ScrollRevealItem>
            );
          })}
        </ScrollRevealGroup>
      </div>
    </div>
  );
}
