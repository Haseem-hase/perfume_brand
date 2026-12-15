import { sanityClient } from "@/lib/sanity/client";
import { buildSanityImageUrl } from "@/lib/sanity/imageHelpers";
import {
  SEARCH_CATEGORIES_QUERY,
  SEARCH_PERFUMES_QUERY,
} from "@/lib/sanity/queries/search.queries";
import { searchStaticPages } from "@/lib/search/staticPages";
import type { PerfumeGender } from "@/types/perfume.types";
import type {
  GlobalSearchResponse,
  SanitySearchProductRow,
  SearchCategoryResult,
  SearchProductResult,
} from "@/types/search.types";

export const SEARCH_MIN_LENGTH = 2;
export const SEARCH_MAX_LENGTH = 100;
export const MAX_PRODUCT_RESULTS = 8;
export const MAX_CATEGORY_RESULTS = 4;
export const MAX_PAGE_RESULTS = 4;

const STOP_WORDS = new Set(["for", "of", "the", "and", "in", "with", "to"]);

const GENDER_KEYWORDS: Record<string, PerfumeGender> = {
  "for him": "him",
  him: "him",
  men: "him",
  man: "him",
  male: "him",
  masculine: "him",
  gentlemen: "him",
  "for her": "her",
  her: "her",
  women: "her",
  woman: "her",
  female: "her",
  feminine: "her",
  ladies: "her",
  unisex: "unisex",
};

export function normalizeSearchQuery(rawQuery: string): string {
  return rawQuery.trim().replace(/\s+/g, " ").slice(0, SEARCH_MAX_LENGTH);
}

function mapGenderQuery(lowerQuery: string): PerfumeGender | null {
  if (lowerQuery in GENDER_KEYWORDS) {
    return GENDER_KEYWORDS[lowerQuery];
  }
  const tokens = lowerQuery.split(" ");
  for (const token of tokens) {
    if (token in GENDER_KEYWORDS) {
      return GENDER_KEYWORDS[token];
    }
  }
  return null;
}

function buildGroqMatchParams(normalized: string) {
  const exactLower = normalized.toLowerCase();
  const mappedGender = mapGenderQuery(exactLower);

  const rawTokens = exactLower
    .split(" ")
    .map((token) => token.replace(/[^\p{L}\p{N}-]/gu, ""))
    .filter((token) => token.length >= 2);

  const meaningfulTokens = rawTokens.filter(
    (token) => !STOP_WORDS.has(token)
  );
  const activeTokens =
    meaningfulTokens.length > 0 ? meaningfulTokens : rawTokens;

  // When a multi-word query contains a gender phrase like "for him", keep gender-only intent clean
  // unless there is also a non-gender search term (e.g. "oud for him").
  const nonGenderTokens = activeTokens.filter(
    (token) => !(token in GENDER_KEYWORDS)
  );
  const patternTokens =
    mappedGender && nonGenderTokens.length === 0
      ? [mappedGender]
      : activeTokens.slice(0, 6);

  const matchPatterns = patternTokens.map((token) => `${token}*`);
  const sanitizedFull = exactLower.replace(/[^\p{L}\p{N}\s-]/gu, "").trim();
  const prefixPattern = sanitizedFull ? `${sanitizedFull}*` : `${exactLower}*`;

  return {
    exactLower,
    prefixPattern,
    matchPatterns:
      matchPatterns.length > 0
        ? matchPatterns
        : [`${sanitizedFull || exactLower}*`],
    mappedGender,
  };
}

function scoreProductCandidate(
  row: SanitySearchProductRow,
  exactLower: string,
  tokens: string[],
  mappedGender: PerfumeGender | null
): number {
  const nameLower = row.name.trim().toLowerCase();
  const categoryLower = row.category.name.trim().toLowerCase();
  let weight = typeof row._score === "number" ? row._score : 0;

  if (nameLower === exactLower) {
    weight += 1000;
  } else if (nameLower.startsWith(exactLower)) {
    weight += 500;
  } else if (tokens.some((token) => nameLower.includes(token))) {
    weight += 250;
  }

  if (categoryLower === exactLower) {
    weight += 150;
  } else if (
    categoryLower.startsWith(exactLower) ||
    tokens.some((token) => categoryLower.includes(token))
  ) {
    weight += 120;
  }

  if (mappedGender && row.gender === mappedGender) {
    weight += 100;
  }

  return weight;
}

function mapProductRow(row: SanitySearchProductRow): SearchProductResult {
  const price =
    typeof row.defaultVariant?.price === "number"
      ? row.defaultVariant.price
      : null;
  const originalPrice =
    typeof row.defaultVariant?.originalPrice === "number"
      ? row.defaultVariant.originalPrice
      : null;

  return {
    _id: row._id,
    name: row.name,
    slug: row.slug,
    category: row.category,
    gender: row.gender ?? null,
    imageUrl: buildSanityImageUrl(row.mainImage, {
      width: 160,
      height: 160,
      quality: 75,
    }),
    imageAlt: row.mainImage?.altText || row.name,
    price,
    originalPrice,
  };
}

export async function performGlobalSearch(
  rawQuery: string
): Promise<GlobalSearchResponse> {
  const query = normalizeSearchQuery(rawQuery);
  if (query.length < SEARCH_MIN_LENGTH) {
    return {
      query,
      products: [],
      categories: [],
      pages: [],
      totalCount: 0,
    };
  }

  const pages = searchStaticPages(query, MAX_PAGE_RESULTS);
  const params = buildGroqMatchParams(query);
  const rankingTokens = params.matchPatterns.map((pattern) =>
    pattern.replace(/\*$/, "")
  );

  try {
    const [productRows, categories] = await Promise.all([
      sanityClient.fetch<SanitySearchProductRow[]>(
        SEARCH_PERFUMES_QUERY,
        params,
        { next: { revalidate: 30 } }
      ),
      sanityClient.fetch<SearchCategoryResult[]>(
        SEARCH_CATEGORIES_QUERY,
        params,
        { next: { revalidate: 30 } }
      ),
    ]);

    const sortedProducts = [...(productRows ?? [])].sort((a, b) => {
      const scoreDiff =
        scoreProductCandidate(b, params.exactLower, rankingTokens, params.mappedGender) -
        scoreProductCandidate(a, params.exactLower, rankingTokens, params.mappedGender);
      if (scoreDiff !== 0) return scoreDiff;

      const orderDiff = (a.displayOrder ?? 0) - (b.displayOrder ?? 0);
      if (orderDiff !== 0) return orderDiff;

      return a.name.localeCompare(b.name);
    });

    const products = sortedProducts
      .slice(0, MAX_PRODUCT_RESULTS)
      .map(mapProductRow);
    const trimmedCategories = (categories ?? []).slice(
      0,
      MAX_CATEGORY_RESULTS
    );

    return {
      query,
      products,
      categories: trimmedCategories,
      pages,
      totalCount: products.length + trimmedCategories.length + pages.length,
    };
  } catch {
    console.error("Sanity global search query failed.");
    return {
      query,
      products: [],
      categories: [],
      pages,
      totalCount: pages.length,
      partialFailure: true,
    };
  }
}
