"use client";

import { useRef, type CSSProperties } from "react";
import { useInView, useReducedMotion } from "motion/react";
import "./GiftShower.css";

function Teddy() {
  return (
    <svg viewBox="0 0 64 76" stroke="#784935" strokeWidth="1.5" strokeLinejoin="round" fill="#d99c6c">
      <circle cx="13" cy="14" r="10" /><circle cx="51" cy="14" r="10" />
      <g fill="#ae6849" stroke="none">
        <circle cx="13" cy="14" r="6" /><circle cx="51" cy="14" r="6" />
      </g>
      <ellipse cx="32" cy="52" rx="18" ry="19" />
      <ellipse cx="32" cy="56" rx="11" ry="12" fill="#ffdfb9" stroke="none" />
      <path d="M16 40C-3 44 4 66 14 55l7-9M48 40c19 4 12 26 2 15l-7-9" />
      <ellipse cx="16" cy="63" rx="10" ry="11" transform="rotate(-25 16 63)" />
      <ellipse cx="48" cy="63" rx="10" ry="11" transform="rotate(25 48 63)" />
      <g fill="#b97556" stroke="none">
        <circle cx="16" cy="65" r="5" /><circle cx="48" cy="65" r="5" />
      </g>
      <path fill="#ebb37e" d="M8 27C8 14 18 6 32 6s24 8 24 21c0 11-11 18-24 18S8 38 8 27Z" />
      <g stroke="none">
        <ellipse cx="32" cy="34" rx="11" ry="8" fill="#fff0d4" />
        <circle cx="21" cy="25" r="3" fill="#432e23" /><circle cx="43" cy="25" r="3" fill="#432e23" />
        <circle cx="20" cy="24" r="1" fill="white" /><circle cx="42" cy="24" r="1" fill="white" />
        <path d="M27 31c0-4 10-4 10 0s-10 4-10 0Z" fill="#593826" />
      </g>
      <path d="M32 33v2q-3 4-5 1m5-1q3 4 5 1" fill="none" strokeLinecap="round" />
      <g fill="#9da977" stroke="#4d5f36">
        <path d="M32 48q-15-12-13 6l13-5q15 12 13-6Z" />
        <circle cx="32" cy="48" r="3.3" />
      </g>
    </svg>
  );
}

function Blossom() {
  return (
    <svg viewBox="0 0 58 58" strokeWidth="1.3" stroke="#ae795e">
      <path d="M27 34Q3 41 5 55q18-2 22-21M29 31q16 0 23 17-17 3-23-17" fill="#a0b577" stroke="#677f42" />
      {[0, 60, 120, 180, 240, 300].map(angle => (
        <path key={angle} d="M29 31C7 13 28-3 29 7 35-3 51 18 29 31Z"
          transform={`rotate(${angle} 29 27)`} fill="currentColor" />
      ))}
      <circle cx="29" cy="27" r="7" fill="#eabd64" />
      <path d="m26 26 1 1m4-3 1 1m-2 4 1 1" strokeLinecap="round" />
    </svg>
  );
}

function Butterfly() {
  return (
    <svg viewBox="0 0 68 58" stroke="#755b46" strokeWidth="1.5">
      <g className="wing-pair">
        {[false, true].map(mirror => (
          <g key={String(mirror)} transform={mirror ? "translate(68) scale(-1 1)" : undefined}>
            <path d="M33 30C28 20 16 6 6 6c-7 0-3 23 8 27C0 50 24 61 33 35Z" fill="currentColor" />
            <path d="M32 32Q11 28 9 13m23 19L15 33m17-1L18 45" fill="none" />
            <path d="M12 15q10 3 16 12-12-3-16-12" fill="#fff3cf" stroke="none" />
            <circle cx="17" cy="44" r="3.3" fill="#fff3cf" />
          </g>
        ))}
      </g>
      <path d="M34 27Q33 17 26 15M34 27q1-10 8-12" fill="none" />
      <ellipse cx="34" cy="33" rx="2.2" ry="11" fill="#6f5337" />
    </svg>
  );
}

// The outer trails frame the copy. Short central trails stop above the mobile caption.
const trails = [
  [Teddy, 4, 7, 0, 5.3], [Butterfly, 91, 93, .2, 4.8],
  [Blossom, 43, 42, .35, 4.1], [Blossom, 78, 66, .95, 4.6],
  [Butterfly, 42, 7, 1.5, 5.7], [Teddy, 58, 93, 2, 5.2],
  [Blossom, 4, 6, 2.9, 5.5], [Butterfly, 71, 36, 3, 4.8],
  [Blossom, 96, 94, 3.8, 5.6], [Teddy, 46, 9, 4.6, 5.6],
  [Butterfly, 4, 92, 5.3, 5.1], [Blossom, 88, 60, 5.7, 4.4],
] as const;

export default function GiftShower() {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref, { amount: 0.1 });
  const reduced = useReducedMotion();
  return (
    <div ref={ref} className="gift-shower" aria-hidden="true">
      {visible && !reduced && trails.map(([Drawing, x, phone, delay, duration], index) => (
        <div
          key={index}
          className={`gift-trail${phone > 20 && phone < 80 ? " short-trail" : ""}`}
          style={{
            "--x": x + "%", "--phone": phone + "%",
            "--delay": delay + "s", "--duration": duration + "s",
          } as CSSProperties}
        >
          <Drawing />
        </div>
      ))}
    </div>
  );
}
