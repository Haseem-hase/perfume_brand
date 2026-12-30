"use client";

import { useRef } from "react";
import { useInView } from "motion/react";
import "./HeadingMark.css";

// A pen stroke for the silhouette and a separately moving detail.
const marks = {
  perfume: [
    "M17 7h14v5H17zM20 12v5h8v-5M18 17h12l7 6v16q0 3-3 3H14q-3 0-3-3V23zM11 24h26M15 28v9",
    "M24 26q1 5 5 6-4 1-5 6-1-5-5-6 4-1 5-6ZM34 8l6-3M35 11h8M34 14l6 3", "shimmer",
  ],
  bloom: [
    "M24 42V28M24 39Q12 39 9 30q11 0 15 9Zm0-4q4-8 14-8-2 7-14 8",
    "M24 28Q10 28 5 14q12 1 19 14Zm0 0Q38 28 43 14 31 15 24 28ZM17 18Q17 11 24 4q7 7 7 14M24 27V15", "unfold",
  ],
  quill: [
    "M4 41Q22 36 31 38T20 43l22-1",
    "M11 37 32 15M15 33C14 20 22 9 41 5l-4 12-7 3 5 1-5 6-8 2 3 2z", "write",
  ],
  crown: [
    "M8 19l7 18h18l7-18-10 7-6-12-6 12zM15 41h18M14 32h20",
    "M24 3v7M20.5 6.5h7M7 12v3M5.5 13.5h3M41 12v3M39.5 13.5h3", "shimmer",
  ],
  heart: [
    "M24 42 8 26C-2 14 13 3 24 15 35 3 50 14 40 26Z",
    "M13 17q-4 3 0 8M34 10Q34 4 39 4M39 10h5", "pulse",
  ],
  prism: [
    "M9 26 24 7l15 19-15 15zM9 26h30M24 7l-6 19 6 15 6-15z",
    "M3 12l10 7M35 19l9-12M36 21l9-6M38 23l7-1", "shimmer",
  ],
  gift: [
    "M5 18h38v7H5zM8 25v16h32V25M21 18v23M27 18v23",
    "M24 17C19 0 4 6 12 13q4 4 12 4Zm0 0C29 0 44 6 36 13q-4 4-12 4ZM24 17q-2-9-8-13M24 17q2-9 8-13", "unfold",
  ],
  duo: [
    "M5 21q0-3 3-3h11q3 0 3 3v16q0 3-3 3H8q-3 0-3-3zM9 18v-6h9v6M27 33q-1-7 4-12l1-7h6l1 7q5 5 4 12-2 7-8 7t-8-7ZM30 14h10V9H30z",
    "M9 26h9v6H9zM35 24q1 5 5 6-4 1-5 6-1-5-5-6 4-1 5-6Z", "shimmer",
  ],
  question: [
    "M24 6C13 6 5 13 5 22q0 8 8 13l-2 8 11-5C51 40 50 6 24 6Z",
    "M18 18a6 6 0 1 1 10 5q-4 2-4 5M24 32v.6", "pulse",
  ],
  quotes: [
    "M5 13q0-5 6-5h26q6 0 6 5v18q0 5-6 5H23l-10 7v-7h-2q-6 0-6-5Z",
    "M20 15q-7 3-7 12h7v-7h-6M34 15q-7 3-7 12h7v-7h-6", "unfold",
  ],
  gallery: [
    "M6 10h36v28H6zM6 33l12-13 11 13M25 28l6-7 11 11",
    "M28 16a3 3 0 1 1-6 0 3 3 0 1 1 6 0M34 8V2M31 5h6", "shimmer",
  ],
  book: [
    "M24 14Q16 8 4 10v26q12-2 20 4 8-6 20-4V10q-12-2-20 4v26M9 18l10 2M9 24l10 2",
    "M24 14q4-6 14-9v25q-10 2-14 10z", "turn",
  ],
  leaf: [
    "M9 42Q20 28 33 16M15 35Q6 14 41 6q0 33-26 29Z",
    "M24 25v-7M24 25h9M19 31v-9M19 31l10-1", "unfold",
  ],
  mail: [
    "M4 14h40v25H4zM4 39l14-15M44 39 30 24",
    "M4 14l20 15 20-15M16 8h16M20 3h8", "turn",
  ],
  compass: [
    "M24 6a18 18 0 1 1 0 36 18 18 0 1 1 0-36M24 6v4M24 42v-4M6 24h4M42 24h-4",
    "M34 14l-6 14-14 6 6-14ZM20 20l8 8", "swing",
  ],
} as const;

export type MarkName = keyof typeof marks;

export default function HeadingMark({
  name, position = "center",
}: {
  name: MarkName;
  position?: "center" | "start" | "inline";
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const visible = useInView(ref);
  const [outline, detail, motion] = marks[name];
  return (
    <span
      aria-hidden="true"
      ref={ref}
      className={`olour-mark mark-${position}${visible ? " mark-seen" : ""}`}
    >
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor"
        strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
        <path d={outline} pathLength="1" />
        <path d={detail} className={`mark-${motion}`} />
      </svg>
    </span>
  );
}
