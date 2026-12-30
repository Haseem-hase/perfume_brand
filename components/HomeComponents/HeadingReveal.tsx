"use client";

import { useRef, type ReactNode } from "react";
import { useInView } from "motion/react";

export default function HeadingReveal({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null);
  const visible = useInView(ref, { once: true, amount: 0.15 });
  return (
    <span ref={ref} className={visible ? "title-sequence revealed" : "title-sequence"}>
      {children}
    </span>
  );
}
