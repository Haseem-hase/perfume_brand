export type ProductVariant = {
  size: string;
  price: number;
  originalPrice: number;
};

export type Product = {
  id: number;
  name: string;
  category: string;
  description: string;
  price: number;
  originalPrice: number;
  rating: number;
  reviews: number;
  images: string[];
  sizes: string[];
  variants?: ProductVariant[];
  longDescription: string;
};

export const productsData: Product[] = [
  {
    id: 1,
    name: "OUD NOIR",
    category: "WOODY",
    description: "Rich and mysterious oriental fragrance",
    price: 129,
    originalPrice: 159,
    rating: 5,
    reviews: 156,
    images: [
      "/assets/Images/front-view-cologne-bottle-rotten-tree-branch-beige-wooden-background.jpg",
      "/assets/Images/perfume1.webp",
      "/assets/Images/front-view-cologne-bottle-rotten-tree-branch-beige-wooden-background.jpg",
    ],
    sizes: ["50 ml", "100 ml"],
    variants: [
      { size: "50 ml", price: 129, originalPrice: 159 },
      { size: "100 ml", price: 189, originalPrice: 229 },
    ],
    longDescription:
      "Experience the depth and richness of our signature Oud Noir fragrance. This luxurious scent combines traditional oud with modern sophistication, creating an unforgettable aroma that lingers beautifully. Perfect for evening wear and special occasions.",
  },
  {
    id: 2,
    name: "BLEU ROYAL",
    category: "FRESH",
    description: "Fresh aquatic notes with woody base",
    price: 119,
    originalPrice: 149,
    rating: 5,
    reviews: 203,
    images: [
      "/assets/Images/perfume1.webp",
      "/assets/Images/front-view-cologne-bottle-rotten-tree-branch-beige-wooden-background.jpg",
      "/assets/Images/perfume1.webp",
    ],
    sizes: ["50 ml", "100 ml"],
    variants: [
      { size: "50 ml", price: 119, originalPrice: 149 },
      { size: "100 ml", price: 175, originalPrice: 215 },
    ],
    longDescription:
      "A crisp and invigorating fragrance that captures the essence of the deep blue sea. Fresh aquatic notes blend seamlessly with a warm woody base, creating a scent that's both refreshing and sophisticated. Ideal for daily wear and casual occasions.",
  },
  {
    id: 3,
    name: "VERT ÉMERAUDE",
    category: "FRESH",
    description: "Green and herbal with citrus twist",
    price: 109,
    originalPrice: 139,
    rating: 5,
    reviews: 178,
    images: [
      "/assets/Images/front-view-cologne-bottle-rotten-tree-branch-beige-wooden-background.jpg",
      "/assets/Images/perfume1.webp",
      "/assets/Images/front-view-cologne-bottle-rotten-tree-branch-beige-wooden-background.jpg",
    ],
    sizes: ["50 ml", "100 ml"],
    variants: [
      { size: "50 ml", price: 109, originalPrice: 139 },
      { size: "100 ml", price: 159, originalPrice: 199 },
    ],
    longDescription:
      "A vibrant green fragrance with lush herbal notes and a bright citrus opening. This refreshing scent evokes images of emerald gardens and morning dew, perfect for those who appreciate nature-inspired fragrances.",
  },
  {
    id: 4,
    name: "ROSE FUMÉ",
    category: "FLORAL",
    description: "Smoky floral with amber warmth",
    price: 139,
    originalPrice: 169,
    rating: 5,
    reviews: 192,
    images: [
      "/assets/Images/perfume1.webp",
      "/assets/Images/front-view-cologne-bottle-rotten-tree-branch-beige-wooden-background.jpg",
      "/assets/Images/perfume1.webp",
    ],
    sizes: ["50 ml", "100 ml"],
    variants: [
      { size: "50 ml", price: 139, originalPrice: 169 },
      { size: "100 ml", price: 199, originalPrice: 239 },
    ],
    longDescription:
      "An intoxicating blend of smoky rose petals and warm amber creates a unique and sophisticated fragrance. This modern interpretation of a classic rose scent adds depth and mystery, perfect for evening wear.",
  },
  {
    id: 5,
    name: "AMBRE SOLEIL",
    category: "GOURMAND",
    description: "Warm amber with vanilla notes",
    price: 115,
    originalPrice: 145,
    rating: 5,
    reviews: 167,
    images: [
      "/assets/Images/front-view-cologne-bottle-rotten-tree-branch-beige-wooden-background.jpg",
      "/assets/Images/perfume1.webp",
      "/assets/Images/front-view-cologne-bottle-rotten-tree-branch-beige-wooden-background.jpg",
    ],
    sizes: ["50 ml", "100 ml"],
    variants: [
      { size: "50 ml", price: 115, originalPrice: 145 },
      { size: "100 ml", price: 169, originalPrice: 209 },
    ],
    longDescription:
      "Bask in the warmth of Ambre Soleil, a comforting fragrance that combines rich amber with sweet vanilla notes. Like golden sunlight on your skin, this scent radiates warmth and elegance throughout the day.",
  },
  {
    id: 6,
    name: "VIOLET NUIT",
    category: "FLORAL",
    description: "Deep violet with powdery finish",
    price: 125,
    originalPrice: 155,
    rating: 5,
    reviews: 143,
    images: [
      "/assets/Images/perfume1.webp",
      "/assets/Images/front-view-cologne-bottle-rotten-tree-branch-beige-wooden-background.jpg",
      "/assets/Images/perfume1.webp",
    ],
    sizes: ["50 ml", "100 ml"],
    variants: [
      { size: "50 ml", price: 125, originalPrice: 155 },
      { size: "100 ml", price: 185, originalPrice: 225 },
    ],
    longDescription:
      "A mysterious and romantic fragrance featuring deep violet notes with a soft powdery finish. Violet Nuit captures the enchanting beauty of twilight, creating an aura of elegance and sophistication.",
  },
  {
    id: 7,
    name: "BLANC MUSC",
    category: "FRESH",
    description: "Clean musk with cotton notes",
    price: 99,
    originalPrice: 129,
    rating: 5,
    reviews: 221,
    images: [
      "/assets/Images/front-view-cologne-bottle-rotten-tree-branch-beige-wooden-background.jpg",
      "/assets/Images/perfume1.webp",
      "/assets/Images/front-view-cologne-bottle-rotten-tree-branch-beige-wooden-background.jpg",
    ],
    sizes: ["50 ml", "100 ml"],
    variants: [
      { size: "50 ml", price: 99, originalPrice: 129 },
      { size: "100 ml", price: 149, originalPrice: 189 },
    ],
    longDescription:
      "Experience the purity of Blanc Musc, a clean and fresh fragrance that combines white musk with soft cotton notes. This minimalist scent is perfect for those who appreciate understated elegance and everyday sophistication.",
  },
  {
    id: 8,
    name: "CUIR INTENSE",
    category: "SPICY",
    description: "Leather accord with spicy undertones",
    price: 149,
    originalPrice: 179,
    rating: 5,
    reviews: 134,
    images: [
      "/assets/Images/perfume1.webp",
      "/assets/Images/front-view-cologne-bottle-rotten-tree-branch-beige-wooden-background.jpg",
      "/assets/Images/perfume1.webp",
    ],
    sizes: ["50 ml", "100 ml"],
    variants: [
      { size: "50 ml", price: 149, originalPrice: 179 },
      { size: "100 ml", price: 215, originalPrice: 255 },
    ],
    longDescription:
      "Bold and sophisticated, Cuir Intense features a rich leather accord complemented by warm spicy undertones. This powerful fragrance makes a statement, perfect for confident individuals who appreciate luxurious and distinctive scents.",
  },
  {
    id: 9,
    name: "CITRUS FRESH",
    category: "FRUITY",
    description: "Bright citrus with Mediterranean herbs",
    price: 105,
    originalPrice: 135,
    rating: 5,
    reviews: 198,
    images: [
      "/assets/Images/front-view-cologne-bottle-rotten-tree-branch-beige-wooden-background.jpg",
      "/assets/Images/perfume1.webp",
      "/assets/Images/front-view-cologne-bottle-rotten-tree-branch-beige-wooden-background.jpg",
    ],
    sizes: ["50 ml", "100 ml"],
    variants: [
      { size: "50 ml", price: 105, originalPrice: 135 },
      { size: "100 ml", price: 155, originalPrice: 195 },
    ],
    longDescription:
      "A burst of sunshine in a bottle, Citrus Fresh combines bright citrus notes with aromatic Mediterranean herbs. This energizing fragrance is perfect for daytime wear, leaving you feeling refreshed and invigorated all day long.",
  },
  {
    id: 10,
    name: "VELVET DREAM",
    category: "WOODY",
    description: "Sensual oriental with creamy sandalwood",
    price: 135,
    originalPrice: 165,
    rating: 5,
    reviews: 156,
    images: [
      "/assets/Images/perfume1.webp",
      "/assets/Images/front-view-cologne-bottle-rotten-tree-branch-beige-wooden-background.jpg",
      "/assets/Images/perfume1.webp",
    ],
    sizes: ["50 ml", "100 ml"],
    variants: [
      { size: "50 ml", price: 135, originalPrice: 165 },
      { size: "100 ml", price: 195, originalPrice: 235 },
    ],
    longDescription:
      "Indulge in the luxurious embrace of Velvet Dream, a sensual oriental fragrance with creamy sandalwood at its heart. This enchanting scent wraps you in softness and warmth, perfect for intimate evenings and special moments.",
  },
];
