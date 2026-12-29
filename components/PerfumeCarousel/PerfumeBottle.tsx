"use client";
import * as THREE from "three";
import { useMemo, useRef, useLayoutEffect, type MutableRefObject } from "react";
import { useTexture } from "@react-three/drei";
import type { CarouselPerfume } from "@/types/findYourScent.types";

export type BottleHandle = { setFocus: (focus: number) => void };

type Props = {
  perfume: Pick<CarouselPerfume, "name" | "image">;
  handleRef: MutableRefObject<BottleHandle | null>;
};

const TARGET_BOTTLE_W = 1.82;
const TARGET_BOTTLE_H = 2.45;

/**
 * Measure the non-transparent bounding box of a bottle texture so tightly-cropped
 * and padded images render at a consistent visual size with natural aspect ratio.
 */
function computeBottlePlaneLayout(img: HTMLImageElement | ImageBitmap | undefined): {
  width: number;
  height: number;
  offsetY: number;
} {
  if (!img || !img.width || !img.height) {
    return { width: TARGET_BOTTLE_W, height: TARGET_BOTTLE_H, offsetY: 0 };
  }

  const imgAspect = img.width / img.height;

  try {
    const sampleSize = 96;
    const canvas = document.createElement("canvas");
    canvas.width = sampleSize;
    canvas.height = sampleSize;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });

    if (ctx) {
      ctx.drawImage(img as CanvasImageSource, 0, 0, sampleSize, sampleSize);
      const { data } = ctx.getImageData(0, 0, sampleSize, sampleSize);

      let minX = sampleSize;
      let maxX = -1;
      let minY = sampleSize;
      let maxY = -1;

      for (let y = 0; y < sampleSize; y++) {
        for (let x = 0; x < sampleSize; x++) {
          const alpha = data[(y * sampleSize + x) * 4 + 3];
          if (alpha > 16) {
            if (x < minX) minX = x;
            if (x > maxX) maxX = x;
            if (y < minY) minY = y;
            if (y > maxY) maxY = y;
          }
        }
      }

      if (maxX >= minX && maxY >= minY) {
        const visW = Math.max(0.1, (maxX - minX + 1) / sampleSize);
        const visH = Math.max(0.1, (maxY - minY + 1) / sampleSize);

        const scaleByH = TARGET_BOTTLE_H / visH;
        const scaleByW = TARGET_BOTTLE_W / (visW * imgAspect);
        const planeH = Math.min(scaleByH, scaleByW);
        const planeW = planeH * imgAspect;

        const centerYNorm = (minY + maxY + 1) / 2 / sampleSize;
        const offsetY = (centerYNorm - 0.5) * planeH;

        return { width: planeW, height: planeH, offsetY };
      }
    }
  } catch {
    // Fallback if canvas pixel read is restricted
  }

  const planeH = Math.min(TARGET_BOTTLE_H, TARGET_BOTTLE_W / imgAspect);
  return { width: planeH * imgAspect, height: planeH, offsetY: 0 };
}

/**
 * Image-based perfume bottle plane. focus: 1 = centre/active, 0 = far away (dark).
 */
export default function PerfumeBottle({ perfume, handleRef }: Props) {
  const material = useRef<THREE.MeshBasicMaterial>(null);
  const texture = useTexture(perfume.image, (loaded) => {
    loaded.colorSpace = THREE.SRGBColorSpace;
  });

  const layout = useMemo(
    () => computeBottlePlaneLayout(texture.image as HTMLImageElement | ImageBitmap | undefined),
    [texture.image]
  );

  useLayoutEffect(() => {
    handleRef.current = {
      setFocus(f: number) {
        const brightness = 0.14 + 0.86 * f;
        if (material.current) {
          material.current.color.setRGB(brightness, brightness, brightness);
        }
      },
    };
  });

  return (
    <mesh position={[0, 0.45 + layout.offsetY, 0]}>
      <planeGeometry args={[layout.width, layout.height]} />
      <meshBasicMaterial
        ref={material}
        map={texture}
        transparent
        alphaTest={0.08}
        toneMapped={false}
      />
    </mesh>
  );
}
