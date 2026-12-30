"use client";

import HeadingMark from "@/components/ui/HeadingMark";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import MarqueeBanner from "./MarqueeBanner";
import "@/components/ui/MorphSlider.css";

export default function HeroSection({
  items,
}: {
  items: { image: string; alt: string }[];
}) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const start = useRef<number | null>(null);
  const count = items.length;
  const current = count ? index % count : 0;
  useEffect(() => {
    const pref = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPaused(pref.matches);
    sync();
    pref.addEventListener("change", sync);
    return () => pref.removeEventListener("change", sync);
  }, []);
  useEffect(() => {
    if (paused || count < 2) return;
    const timer = window.setTimeout(
      () => setIndex((current + 1) % count),
      6000,
    );
    return () => window.clearTimeout(timer);
  }, [paused, count, current]);
  useEffect(() => {
    const home = document.getElementById("home");
    const video = home?.querySelector("video");
    home?.classList.toggle("still", paused);
    if (paused) video?.pause();
    else video?.play().catch(() => {});
    return () => home?.classList.remove("still");
  }, [paused]);
  if (!count) return null;
  const move = (n: number) => setIndex((current + n + count) % count);
  return (
    <section
      id="hero"
      className="relative w-full -mt-11 flex flex-col overflow-hidden"
      aria-label="Olour highlights"
    >
      <div className="relative overflow-hidden">
        <div
          className="morph-slider"
          onTouchStart={(e) => (start.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (start.current !== null) {
              const dx = e.changedTouches[0].clientX - start.current;
              if (Math.abs(dx) > 55) move(dx < 0 ? 1 : -1);
            }
            start.current = null;
          }}
        >
          <div className="morph-slider-stage">
            {items.map((item, i) => (
              <Image
                key={item.image + i}
                src={item.image}
                unoptimized
                fill
                priority={i === 0}
                alt={item.alt}
                aria-hidden={i !== current}
                className={i === current ? "current" : ""}
                style={{ opacity: i === current ? 1 : 0, objectFit: "cover" }}
              />
            ))}
          </div>
          <div className="lead">
            <span><HeadingMark name="perfume" position="inline" />OLOUR &nbsp; / &nbsp; EAU DE PARFUM</span>
            <h1>
              <span>Where scent</span>
              <br />
              <em>meets soul.</em>
            </h1>
            <div>
              <a href="#best-sellers">Shop best sellers</a>
              <a href="#miniatures">Explore gifting</a>
            </div>
          </div>
          <div className="morph-slider-controls">
            <button
              type="button"
              className="morph-slider-btn"
              onClick={() => setPaused(!paused)}
              aria-label={paused ? "Play animations" : "Pause animations"}
            >
              {paused ? <Play size={16} /> : <Pause size={16} />}
            </button>
            {count > 1 && (
              <>
                <button
                  className="morph-slider-btn"
                  aria-label="Previous slide"
                  onClick={() => move(-1)}
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  className="morph-slider-btn"
                  aria-label="Next slide"
                  onClick={() => move(1)}
                >
                  <ChevronRight size={18} />
                </button>
              </>
            )}
          </div>
          {count > 1 && (
            <div className="morph-slider-indicators">
              {items.map((item, i) => (
                <button
                  key={item.image + i}
                  className={
                    "morph-slider-dot" + (current === i ? " is-active" : "")
                  }
                  aria-label={"Go to slide " + (i + 1)}
                  aria-pressed={current === i}
                  onClick={() => setIndex(i)}
                />
              ))}
            </div>
          )}
        </div>
        <div className="absolute inset-x-0 bottom-0 z-10">
          <MarqueeBanner paused={paused} />
        </div>
      </div>
    </section>
  );
}
