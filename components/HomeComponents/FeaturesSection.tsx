import { Award, Truck, RotateCcw, Shield } from "lucide-react";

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
    <section className="bg-[#8A9F6A] py-10 md:py-16 px-10">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            const isNotLast = index < features.length - 1;
            const isLeftColMd = index % 2 === 0;
            const isTopRowMd = index < 2;

            return (
              <div
                key={index}
                className={`flex flex-col items-center text-center px-6 lg:px-8 py-6 lg:py-2 border-white/30 ${
                  isNotLast ? "border-b lg:border-b-0 lg:border-r" : ""
                } ${isLeftColMd ? "md:border-r" : ""} ${
                  isTopRowMd ? "md:border-b" : "md:border-b-0"
                }`}
              >
                {/* Icon */}
                <div className="mb-4">
                  <Icon size={48} className="text-white" strokeWidth={1.5} />
                </div>

                {/* Title */}
                <h3 className="text-white text-lg font-semibold mb-3">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="text-white/90 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
