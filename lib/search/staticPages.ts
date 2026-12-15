import type {
  QuickLinkItem,
  SearchPageResult,
  StaticPageEntry,
} from "@/types/search.types";

export const QUICK_LINKS: QuickLinkItem[] = [
  { label: "Explore All Perfumes", href: "/collections" },
  { label: "For Him", href: "/collections?gender=him" },
  { label: "For Her", href: "/collections?gender=her" },
  { label: "Unisex", href: "/collections?gender=unisex" },
  { label: "Find Your Scent", href: "/find-your-scent" },
  { label: "Contact Us", href: "/contact-us" },
];

export const STATIC_PAGES_INDEX: StaticPageEntry[] = [
  {
    title: "Home",
    description: "Discover Olour Perfumes, featured fragrances, and signature notes.",
    url: "/",
    keywords: [
      "home",
      "olour",
      "olour perfumes",
      "featured",
      "best sellers",
      "popular",
      "signature",
      "landing",
    ],
  },
  {
    title: "Collections",
    description: "Browse our full collection of fine perfumes by note profile and gender.",
    url: "/collections",
    keywords: [
      "collections",
      "collection",
      "products",
      "perfumes",
      "perfume",
      "shop",
      "fragrances",
      "fragrance",
      "catalog",
      "all perfumes",
    ],
  },
  {
    title: "Our Story",
    description: "Explore the philosophy, heritage, and craftsmanship behind Olour.",
    url: "/our-story",
    keywords: [
      "our story",
      "about",
      "about us",
      "brand",
      "history",
      "story",
      "craftsmanship",
      "heritage",
    ],
  },
  {
    title: "Find Your Scent",
    description: "Discover fragrances matched to your mood and signature style.",
    url: "/find-your-scent",
    keywords: [
      "find your scent",
      "fragrance",
      "scent",
      "recommendation",
      "discover",
      "quiz",
      "match",
      "carousel",
    ],
  },
  {
    title: "Contact Us",
    description: "Get in touch with our team for orders, enquiries, or support.",
    url: "/contact-us",
    keywords: [
      "contact",
      "contact us",
      "support",
      "help",
      "email",
      "phone",
      "whatsapp",
      "enquiry",
      "inquiries",
      "address",
    ],
  },
];

export function searchStaticPages(
  query: string,
  limit = 4
): SearchPageResult[] {
  const normalized = query.trim().toLowerCase();
  if (normalized.length < 2) return [];

  const tokens = normalized.split(/\s+/).filter(Boolean);

  const scored = STATIC_PAGES_INDEX.map((page) => {
    const titleLower = page.title.toLowerCase();
    const descLower = page.description.toLowerCase();
    const keywordsLower = page.keywords.map((k) => k.toLowerCase());

    let score = 0;

    if (titleLower === normalized) score += 100;
    else if (titleLower.startsWith(normalized)) score += 60;
    else if (titleLower.includes(normalized)) score += 40;

    if (keywordsLower.some((k) => k === normalized)) score += 50;
    else if (keywordsLower.some((k) => k.includes(normalized))) score += 25;

    if (descLower.includes(normalized)) score += 15;

    if (score === 0 && tokens.length > 1) {
      const allTokensMatch = tokens.every(
        (token) =>
          titleLower.includes(token) ||
          descLower.includes(token) ||
          keywordsLower.some((k) => k.includes(token))
      );
      if (allTokensMatch) score += 10;
    }

    return { page, score };
  })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score || a.page.title.localeCompare(b.page.title))
    .slice(0, limit);

  return scored.map(({ page }) => ({
    title: page.title,
    description: page.description,
    url: page.url,
  }));
}
