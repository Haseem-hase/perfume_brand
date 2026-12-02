import ProductDetailPage from "@/components/collectionDetail/ProductDetailPage";

export default function ProductDetail() {
  // Sample product data - replace with actual data fetching
  const product = {
    name: "MIST VIRGA",
    category: "REFRESHING",
    description: "Hydrating facial mist with botanical extracts",
    price: 35,
    originalPrice: 49,
    rating: 5,
    reviews: 156,
    images: [
      "/assets/Images/perfume1.webp",
      "/assets/Images/front-view-cologne-bottle-rotten-tree-branch-beige-wooden-background.jpg",
      "/assets/Images/perfume1.webp",
    ],
    sizes: ["100 ml", "150 ml"],
    longDescription:
      "A lightweight, ultra-fine facial mist that instantly refreshes and hydrates your skin. Infused with rose water, aloe vera, and vitamin E, Mist Virga delivers a burst of moisture that soothes and revitalizes throughout the day. Perfect as a mid-day pick-me-up or a setting spray for a dewy, natural glow.",
  };

  return <ProductDetailPage product={product} />;
}
