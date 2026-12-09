// Edit this list to add / remove perfumes.
// glass = bottle colour, liquid = juice colour, cap = cap colour, glow = page glow colour, image = bottle asset path.
export type Perfume = {
  name: string;
  glass: string;
  liquid: string;
  cap: string;
  glow: string;
  image: string;
};

export const BOTTLE_IMAGES = [
  "/assets/bottles/Firefly1.webp",
  "/assets/bottles/Firefly2.webp",
  "/assets/bottles/Firefly.webp",
] as const;

export const PERFUMES: Perfume[] = [
  { name: "OUD NOIR", glass: "#2a1a14", liquid: "#8a4b1f", cap: "#c9a35b", glow: "#c9742f", image: BOTTLE_IMAGES[0] },
  { name: "BLEU ROYAL", glass: "#12206b", liquid: "#2f56d9", cap: "#d7dbe6", glow: "#2f6fd9", image: BOTTLE_IMAGES[1] },
  { name: "VERT ÉMERAUDE", glass: "#0f2a22", liquid: "#1f8f6a", cap: "#c9a35b", glow: "#1fae83", image: BOTTLE_IMAGES[2] },
  { name: "ROSE FUMÉ", glass: "#3a1a2c", liquid: "#c4527f", cap: "#e8c6b4", glow: "#d6568a", image: BOTTLE_IMAGES[0] },
  { name: "AMBRE SOLEIL", glass: "#3a2306", liquid: "#e09a22", cap: "#d7dbe6", glow: "#e0a030", image: BOTTLE_IMAGES[1] },
  { name: "VIOLET NUIT", glass: "#20103f", liquid: "#6a3fd0", cap: "#c9a35b", glow: "#7a4fe0", image: BOTTLE_IMAGES[2] },
  { name: "BLANC MUSC", glass: "#2b2d33", liquid: "#e6e1d6", cap: "#c9a35b", glow: "#9aa0b0", image: BOTTLE_IMAGES[0] },
];
