import type { PerfumeGender, PerfumeImage, PerfumeVariant } from "./perfume.types";

export interface SearchProductCategory {
  _id: string;
  name: string;
  slug: string;
}

export interface SearchProductResult {
  _id: string;
  name: string;
  slug: string;
  category: SearchProductCategory;
  gender?: PerfumeGender | null;
  imageUrl: string | null;
  imageAlt: string;
  price: number | null;
  originalPrice: number | null;
}

export interface SanitySearchProductRow {
  _id: string;
  _score?: number;
  displayOrder?: number;
  name: string;
  slug: string;
  category: SearchProductCategory;
  gender?: PerfumeGender | null;
  mainImage: PerfumeImage | null;
  defaultVariant: PerfumeVariant | null;
}

export interface SearchCategoryResult {
  _id: string;
  name: string;
  slug: string;
  description: string | null;
}

export interface StaticPageEntry {
  title: string;
  description: string;
  url: string;
  keywords: string[];
}

export interface SearchPageResult {
  title: string;
  description: string;
  url: string;
}

export interface QuickLinkItem {
  label: string;
  href: string;
}

export interface GlobalSearchResponse {
  query: string;
  products: SearchProductResult[];
  categories: SearchCategoryResult[];
  pages: SearchPageResult[];
  totalCount: number;
  partialFailure?: boolean;
}
