"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Bagel_Fat_One } from "next/font/google";

/**
 * Wordmark font: chunky, rounded, blobby display face.
 * If you want a different feel, try "Modak" or "Chango" from next/font/google.
 */
const wordmarkFont = Bagel_Fat_One({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

// ---- Colors (change here) ---------------------------------------------
const BG = "#8A9F6A"; // footer background
const WORDMARK = "#FFF8F0"; // big cream wordmark
const TEXT = "#1B2412"; // small text (dark for readable contrast on sage)
// -----------------------------------------------------------------------

const useIsoLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

/** Scales the wordmark so it always spans the full container width. */
function FitWordmark({ children }: { children: string }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);

  useIsoLayoutEffect(() => {
    const box = boxRef.current;
    const text = textRef.current;
    if (!box || !text) return;

    const fit = () => {
      text.style.fontSize = "60px";
      const naturalWidth = text.scrollWidth;
      if (!naturalWidth) return;
      text.style.fontSize = `${(60 * box.clientWidth) / naturalWidth}px`;
    };

    fit();
    document.fonts?.ready.then(fit);

    const ro = new ResizeObserver(fit);
    ro.observe(box);
    return () => ro.disconnect();
  }, [children]);

  return (
    <div ref={boxRef} className="w-full overflow-visible px-4">
      <h2
        ref={textRef}
        aria-label={children}
        className={`${wordmarkFont.className} inline-block whitespace-nowrap leading-[0.82] tracking-tight select-none`}
        style={{ color: WORDMARK }}
      >
        {children}
      </h2>
    </div>
  );
}

export default function Footer() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.trim()) return;
    // TODO: send `email` to your newsletter API here
    setSent(true);
    setEmail("");
  };

  const label = "text-[11px] font-bold uppercase tracking-wide";

  return (
    <footer
      className="px-4 pt-3 sm:px-6"
      style={{ backgroundColor: BG, color: TEXT }}
    >
      {/* Top row */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {/* Left */}
        <div>
          <p className={label}>© Olour 2024</p>
          <p className="mt-2 max-w-[28ch] text-[15px] font-medium leading-snug">
            Olour is open for orders Monday–Saturday.
            <br />
            Currently, we are PACKING.
          </p>
          <p className="mt-2 text-[15px] font-medium">124 Olive St, Your City</p>
        </div>

        {/* Center: newsletter */}
        <div className="md:justify-self-center">
          <p className={label}>Newsletter sign up</p>
          <p className="mt-2 max-w-[24ch] text-[15px] font-medium leading-snug">
            Be the first to know about new scents and drops.
          </p>
          <form
            onSubmit={onSubmit}
            className="mt-2 flex w-full max-w-[260px] items-center border-b border-current/60 pb-1"
          >
            <label htmlFor="footer-email" className="sr-only">
              Email
            </label>
            <input
              id="footer-email"
              type="email"
              required
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setSent(false);
              }}
              placeholder={sent ? "Thanks, you're in" : "Email"}
              className="w-full bg-transparent text-[15px] font-medium outline-none placeholder:text-current"
            />
            <button type="submit" aria-label="Subscribe" className="p-1">
              <ArrowRight className="size-4" />
            </button>
          </form>
        </div>

        {/* Right: links */}
        <div className="md:justify-self-end">
          <p className={label}>Say hello</p>
          <ul className="mt-2 space-y-0.5 text-[15px] font-medium">
            {[
              { name: "Contact Us", href: "/contact" },
              { name: "Careers", href: "/careers" },
              { name: "Instagram", href: "https://instagram.com" },
            ].map((l) => (
              <li key={l.name}>
                <Link href={l.href} className="underline underline-offset-2">
                  {l.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Giant wordmark */}
      <div className="mt-3 pb-1 sm:mt-4 overflow-hidden">
        <FitWordmark>olour</FitWordmark>
      </div>
    </footer>
  );
}
