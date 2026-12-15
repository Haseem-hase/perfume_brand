"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { QUICK_LINKS } from "@/lib/search/staticPages";

interface QuickLinksProps {
  activeIndex: number;
  reducedMotion: boolean;
  onSelect: () => void;
  onHoverIndex: (index: number) => void;
}

export default function QuickLinks({
  activeIndex,
  reducedMotion,
  onSelect,
  onHoverIndex,
}: QuickLinksProps) {
  return (
    <div>
      <h2 className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-neutral-400">
        Quick Links
      </h2>
      <ul className="space-y-1" role="listbox" aria-label="Quick Links">
        {QUICK_LINKS.map((item, index) => {
          const isActive = activeIndex === index;
          return (
            <motion.li
              key={item.href + item.label}
              role="option"
              aria-selected={isActive}
              initial={reducedMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={
                reducedMotion
                  ? { duration: 0 }
                  : { duration: 0.22, delay: index * 0.025, ease: "easeOut" }
              }
            >
              <Link
                href={item.href}
                onClick={onSelect}
                onMouseEnter={() => onHoverIndex(index)}
                className={`group flex min-h-[42px] items-center justify-between rounded-lg px-2.5 py-2 text-sm sm:text-base transition-colors ${
                  isActive
                    ? "bg-neutral-100/80 text-[#8A9F6A]"
                    : "text-neutral-800 hover:bg-neutral-100/60 hover:text-[#8A9F6A]"
                }`}
              >
                <span className="font-medium">{item.label}</span>
                <ArrowRight
                  size={14}
                  strokeWidth={1.6}
                  className={`transition-transform duration-200 ${
                    isActive
                      ? "translate-x-0.5 text-[#8A9F6A]"
                      : "text-neutral-400 group-hover:translate-x-0.5 group-hover:text-[#8A9F6A]"
                  }`}
                  aria-hidden="true"
                />
              </Link>
            </motion.li>
          );
        })}
      </ul>
    </div>
  );
}
