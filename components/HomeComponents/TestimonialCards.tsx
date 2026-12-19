"use client";
import React from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";
import { Star } from "lucide-react";

type Testimonial = {
  name: string;
  role: string;
  quote: string;
  avatar: string;
  rating: number;
};

const testimonials: Testimonial[] = [
  {
    name: "Sarah Johnson",
    role: "Fragrance Enthusiast",
    quote:
      "The quality of these perfumes is outstanding. I've received so many compliments wearing their signature scent.",
    avatar: "/assets/Images/perfume1.webp",
    rating: 5,
  },
  {
    name: "Ahmed Al-Farsi",
    role: "Regular Customer",
    quote:
      "Fast shipping and authentic products. The customer service team helped me find the perfect fragrance for my wife.",
    avatar: "/assets/Images/perfume1.webp",
    rating: 5,
  },
  {
    name: "Priya Nair",
    role: "Beauty Blogger",
    quote:
      "Their collection is curated perfectly. Every perfume I've tried has been unique and long-lasting.",
    avatar: "/assets/Images/perfume1.webp",
    rating: 5,
  },
  {
    name: "Michael Chen",
    role: "Corporate Professional",
    quote:
      "Found my signature scent here. The woody notes are sophisticated and perfect for the office.",
    avatar: "/assets/Images/front-view-cologne-bottle-rotten-tree-branch-beige-wooden-background.jpg",
    rating: 5,
  },
  {
    name: "Emma Rodriguez",
    role: "Fashion Designer",
    quote:
      "The floral collection is divine! Each fragrance tells a story. Absolutely love the packaging too.",
    avatar: "/assets/Images/perfume1.webp",
    rating: 5,
  },
  {
    name: "David Kim",
    role: "Verified Buyer",
    quote:
      "Best online perfume shopping experience. Authentic products and the sample sizes helped me choose the right one.",
    avatar: "/assets/Images/front-view-cologne-bottle-rotten-tree-branch-beige-wooden-background.jpg",
    rating: 4,
  },
  {
    name: "Sophie Laurent",
    role: "Lifestyle Influencer",
    quote:
      "The attention to detail in their fragrances is remarkable. Each scent is a work of art.",
    avatar: "/assets/Images/perfume1.webp",
    rating: 5,
  },
  {
    name: "James Wilson",
    role: "Perfume Collector",
    quote:
      "Their niche collection is impressive. Finally found rare fragrances that aren't available elsewhere.",
    avatar: "/assets/Images/front-view-cologne-bottle-rotten-tree-branch-beige-wooden-background.jpg",
    rating: 5,
  },
  {
    name: "Aisha Rahman",
    role: "Beauty Editor",
    quote:
      "Quality rivals luxury brands at a fraction of the price. My go-to destination for perfume gifts.",
    avatar: "/assets/Images/perfume1.webp",
    rating: 5,
  },
];

// Fixed tilts (instead of Math.random) so server and client render the same: no hydration warnings in Next.js
const rotations = [-6, 4, -3, 7, -5, 3];

export function TestimonialCards({ className }: { className?: string }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      className={cn(
        "flex flex-nowrap overflow-x-auto scrollbar-hide snap-x snap-mandatory items-stretch gap-1 -mx-10 px-10 py-6 md:mx-0 md:px-0 md:py-0 md:overflow-visible md:flex-wrap md:justify-center md:gap-0",
        className
      )}
    >
      {testimonials.map((t, idx) => (
        <motion.div
          key={t.name + idx}
          style={{ rotate: rotations[idx % rotations.length] }}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{
            duration: 0.5,
            delay: prefersReducedMotion ? 0 : Math.min(idx * 0.05, 0.25),
            ease: [0.22, 1, 0.36, 1],
          }}
          whileHover={{ scale: 1.1, rotate: 0, zIndex: 100 }}
          whileTap={{ scale: 1.1, rotate: 0, zIndex: 100 }}
          className="relative w-72 shrink-0 snap-center overflow-hidden rounded-xl border border-neutral-300 bg-white p-1 md:-mr-4"
        >
          {/* <img
            src={t.avatar}
            alt={t.name}
            width={500}
            height={500}
            className="h-40 w-full rounded-lg object-cover"
          /> */}
          <div className="p-4">
            {/* Star Rating */}
            <div className="flex gap-1 mb-3">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`w-4 h-4 ${
                    i < t.rating
                      ? "fill-yellow-400 text-yellow-400"
                      : "fill-gray-200 text-gray-200"
                  }`}
                />
              ))}
            </div>
            <p className="text-sm text-neutral-700">
              &ldquo;{t.quote}&rdquo;
            </p>
            <div className="mt-4">
              <p className="text-sm font-bold text-neutral-800">
                {t.name}
              </p>
              <p className="text-xs text-neutral-500">
                {t.role}
              </p>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

export default TestimonialCards;
