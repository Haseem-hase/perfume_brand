import { BadgeCheck, RefreshCw, ShieldCheck } from "lucide-react";

function ShippingBoxIcon() {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-8 w-8 shrink-0 text-white"
      aria-hidden="true"
    >
      {/* 3D Parcel Box */}
      <path d="M4 9.5L12 5l8 4.5v9L12 23l-8-4.5v-9z" />
      <path d="M4 9.5L12 14l8-4.5" />
      <path d="M12 14v9" />
      <path d="M8 7.25L16 11.75" />
      {/* Mini Delivery Truck */}
      <path d="M20 15h4.5l3 3.5V23H20" />
      <path d="M23 15v3.5h4.5" />
      <circle cx="23.5" cy="23.5" r="1.75" fill="#8A9F6A" />
      <circle cx="17.5" cy="23.5" r="1.75" fill="#8A9F6A" />
    </svg>
  );
}

const trustItems = [
  {
    title: "FREE SHIPPING",
    subtitle: "On orders over $49",
    icon: "shipping" as const,
  },
  {
    title: "AUTHENTIC PRODUCTS",
    subtitle: "100% genuine & original",
    icon: "authentic" as const,
  },
  {
    title: "SECURE PAYMENT",
    subtitle: "Safe & encrypted checkout",
    icon: "secure" as const,
  },
  {
    title: "EASY RETURNS",
    subtitle: "30-day hassle free returns",
    icon: "returns" as const,
  },
];

export default function TrustStrip() {
  return (
    <section className="w-full bg-[#8A9F6A] border-b border-[#E7DDD5] py-5">
      <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-[#E2D8D0]">
        {trustItems.map((item) => (
          <div
            key={item.title}
            className="flex items-center justify-center gap-3.5 py-3.5 lg:py-1.5 px-4"
          >
            {item.icon === "shipping" && <ShippingBoxIcon />}
            {item.icon === "authentic" && (
              <BadgeCheck
                className="h-8 w-8 shrink-0 text-white"
                strokeWidth={1.35}
                aria-hidden="true"
              />
            )}
            {item.icon === "secure" && (
              <ShieldCheck
                className="h-8 w-8 shrink-0 text-white"
                strokeWidth={1.35}
                aria-hidden="true"
              />
            )}
            {item.icon === "returns" && (
              <RefreshCw
                className="h-7 w-7 shrink-0 text-white"
                strokeWidth={1.35}
                aria-hidden="true"
              />
            )}

            <div className="text-left">
              <p className="text-xs sm:text-[13px] font-bold uppercase tracking-wide text-white leading-tight">
                {item.title}
              </p>
              <p className="mt-0.5 text-xs text-white leading-snug">
                {item.subtitle}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
