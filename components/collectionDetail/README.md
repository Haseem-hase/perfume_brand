# Product Detail Component

This folder contains the product detail page component that displays comprehensive information about individual perfume products.

## Component Structure

### ProductDetailPage.tsx
Main product detail component that displays:
- **Breadcrumb navigation** (Home/Catalogue/ForFace/ProductName)
- **Product image gallery** with thumbnail navigation
- **Product information**:
  - Star rating and review count
  - Category badge
  - Product name (large, uppercase)
  - Short description
  - Price with original price (strikethrough)
  - Long product description
- **Size selection** with radio button style options
- **Quantity selector** with increment/decrement buttons
- **Add to Cart button** with shopping cart icon

## Color Scheme
- Primary brand color: `#8A9F6A` (sage green)
- Used for selected states, buttons, and hover effects
- Replaces the maroon color from the original design

## Usage

### In a dynamic route:
```tsx
import ProductDetailPage from "@/components/collectionDetail/ProductDetailPage";
import { productsData } from "@/lib/productsData";

export default async function ProductDetail({ params }: PageProps) {
  const { id } = await params;
  const product = productsData.find((p) => p.id === parseInt(id));
  
  return <ProductDetailPage product={product} />;
}
```

### Product data structure:
```tsx
{
  name: string;           // Product name
  category: string;       // Category label (e.g., "REFRESHING", "LUXURIOUS")
  description: string;    // Short description
  price: number;         // Current price
  originalPrice: number; // Original price (shown with strikethrough)
  rating: number;        // Star rating (1-5)
  reviews: number;       // Number of reviews
  images: string[];      // Array of image URLs (first is main, rest are thumbnails)
  sizes: string[];       // Available sizes (e.g., ["100 ml", "150 ml"])
  longDescription: string; // Detailed product description
}
```

## Routes
- `/collections/[id]` - Dynamic route for individual products
- `/collections/product-detail` - Static example page

## Data Source
Product data is centralized in `/lib/productsData.ts` for easy management and consistency across the application.

## Features
- Responsive design (mobile-first)
- Interactive thumbnail gallery
- Size selection with visual feedback
- Quantity control
- Hover effects and transitions
- Clean, modern aesthetic matching the original design
