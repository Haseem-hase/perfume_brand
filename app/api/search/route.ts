import { NextResponse, type NextRequest } from "next/server";
import {
  normalizeSearchQuery,
  performGlobalSearch,
  SEARCH_MAX_LENGTH,
  SEARCH_MIN_LENGTH,
} from "@/services/search.service";

export async function GET(request: NextRequest) {
  const rawQuery = request.nextUrl.searchParams.get("q") ?? "";
  const trimmed = rawQuery.trim().replace(/\s+/g, " ");

  if (trimmed.length > SEARCH_MAX_LENGTH) {
    return NextResponse.json(
      {
        error: `Search query must be at most ${SEARCH_MAX_LENGTH} characters.`,
      },
      {
        status: 400,
        headers: { "Cache-Control": "no-store" },
      }
    );
  }

  const query = normalizeSearchQuery(trimmed);

  if (query.length < SEARCH_MIN_LENGTH) {
    return NextResponse.json(
      {
        query,
        products: [],
        categories: [],
        pages: [],
        totalCount: 0,
      },
      {
        status: 200,
        headers: {
          "Cache-Control": "public, s-maxage=30, stale-while-revalidate=60",
        },
      }
    );
  }

  try {
    const result = await performGlobalSearch(query);
    return NextResponse.json(result, {
      status: 200,
      headers: {
        "Cache-Control": result.partialFailure
          ? "no-store"
          : "public, s-maxage=30, stale-while-revalidate=60",
      },
    });
  } catch {
    console.error("Search route unexpected failure.");
    return NextResponse.json(
      {
        error: "Unable to complete search right now. Please try again.",
      },
      {
        status: 500,
        headers: { "Cache-Control": "no-store" },
      }
    );
  }
}
