"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import "./LogoLoop.css";

const ANIMATION_CONFIG = {
  SMOOTH_TAU: 0.25,
  MIN_COPIES: 2,
  COPY_HEADROOM: 2,
} as const;

export type LogoLoopProps<T> = {
  items: T[];
  renderItem: (item: T, index: number) => ReactNode;
  speed?: number;
  direction?: "left" | "right";
  gap?: number;
  hoverSpeed?: number;
  fadeOut?: boolean;
  fadeOutColor?: string;
  ariaLabel?: string;
  className?: string;
};

export default function LogoLoop<T>({
  items,
  renderItem,
  speed = 65,
  direction = "left",
  gap = 36,
  hoverSpeed = 0,
  fadeOut = true,
  fadeOutColor = "#050914",
  ariaLabel = "Scrolling highlights",
  className = "",
}: LogoLoopProps<T>) {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const seqRef = useRef<HTMLUListElement>(null);

  const [seqWidth, setSeqWidth] = useState(0);
  const [copyCount, setCopyCount] = useState<number>(ANIMATION_CONFIG.MIN_COPIES);
  const [isHovered, setIsHovered] = useState(false);

  const targetVelocity = useMemo(() => {
    const magnitude = Math.abs(speed);
    const dirMultiplier = direction === "left" ? 1 : -1;
    const signMultiplier = speed < 0 ? -1 : 1;
    return magnitude * dirMultiplier * signMultiplier;
  }, [speed, direction]);

  const updateDimensions = useCallback(() => {
    const containerWidth = containerRef.current?.clientWidth ?? 0;
    const sequenceWidth = seqRef.current?.getBoundingClientRect().width ?? 0;

    if (sequenceWidth > 0) {
      setSeqWidth(Math.ceil(sequenceWidth));
      const copiesNeeded =
        Math.ceil(containerWidth / sequenceWidth) + ANIMATION_CONFIG.COPY_HEADROOM;
      setCopyCount(Math.max(ANIMATION_CONFIG.MIN_COPIES, copiesNeeded));
    }
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    const seq = seqRef.current;
    if (!container || !seq) return undefined;

    const observer = new ResizeObserver(updateDimensions);
    observer.observe(container);
    observer.observe(seq);
    updateDimensions();

    return () => observer.disconnect();
  }, [updateDimensions, items, gap]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (seqWidth > 0) {
      track.style.transform = "translate3d(0, 0, 0)";
    }

    if (prefersReduced) return undefined;

    let rafId: number | null = null;
    let lastTimestamp: number | null = null;
    let offset = 0;
    let velocity = targetVelocity;

    const animate = (timestamp: number) => {
      if (lastTimestamp === null) {
        lastTimestamp = timestamp;
      }

      const deltaTime = Math.max(0, timestamp - lastTimestamp) / 1000;
      lastTimestamp = timestamp;

      const target = isHovered ? hoverSpeed : targetVelocity;
      const easingFactor = 1 - Math.exp(-deltaTime / ANIMATION_CONFIG.SMOOTH_TAU);
      velocity += (target - velocity) * easingFactor;

      if (seqWidth > 0) {
        let nextOffset = offset + velocity * deltaTime;
        nextOffset = ((nextOffset % seqWidth) + seqWidth) % seqWidth;
        offset = nextOffset;
        track.style.transform = `translate3d(${-offset}px, 0, 0)`;
      }

      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [targetVelocity, seqWidth, isHovered, hoverSpeed]);

  const containerStyle = useMemo(
    () =>
      ({
        "--logoloop-gap": `${gap}px`,
        "--logoloop-fadeColor": fadeOutColor,
      }) as CSSProperties,
    [gap, fadeOutColor]
  );

  return (
    <div
      ref={containerRef}
      className={`logoloop ${fadeOut ? "logoloop--fade" : ""} ${className}`.trim()}
      style={containerStyle}
      role="region"
      aria-label={ariaLabel}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div ref={trackRef} className="logoloop__track">
        {Array.from({ length: copyCount }, (_, copyIndex) => (
          <ul
            key={copyIndex}
            ref={copyIndex === 0 ? seqRef : undefined}
            className="logoloop__list"
            aria-hidden={copyIndex > 0 || undefined}
          >
            {items.map((item, itemIndex) => (
              <li key={`${copyIndex}-${itemIndex}`} className="logoloop__item">
                {renderItem(item, itemIndex)}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
