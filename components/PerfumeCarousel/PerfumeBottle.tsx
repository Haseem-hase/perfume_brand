"use client";
import * as THREE from "three";
import { useRef, useLayoutEffect, type MutableRefObject } from "react";
import { useTexture } from "@react-three/drei";
import { BOTTLE_IMAGES, type Perfume } from "./Perfumes";

export type BottleHandle = { setFocus: (focus: number) => void };

type Props = {
  perfume: Perfume;
  handleRef: MutableRefObject<BottleHandle | null>;
};

BOTTLE_IMAGES.forEach((src) => {
  useTexture.preload(src);
});

/**
 * Image-based perfume bottle plane. focus: 1 = centre/active, 0 = far away (dark).
 */
export default function PerfumeBottle({ perfume, handleRef }: Props) {
  const material = useRef<THREE.MeshBasicMaterial>(null);
  const texture = useTexture(perfume.image, (loaded) => {
    loaded.colorSpace = THREE.SRGBColorSpace;
  });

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
    <mesh position={[0, 0.45, 0]}>
      <planeGeometry args={[3.2, 3.2]} />
      <meshBasicMaterial
        ref={material}
        map={texture}
        transparent
        alphaTest={0.01}
        toneMapped={false}
      />
    </mesh>
  );
}
