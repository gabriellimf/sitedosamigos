import type { NextRequest } from "next/server";
import { searchSongs, type SearchError } from "@/tools/karaoke/searchSongs";

const statusByError: Record<SearchError, number> = {
  "invalid-query": 400,
  "too-many-searches": 429,
  "search-unavailable": 503,
  "search-failed": 502,
};

export async function GET(request: NextRequest) {
  const text = request.nextUrl.searchParams.get("q") ?? "";
  const address = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";

  const outcome = await searchSongs(text, address);
  return Response.json(outcome, {
    status: "error" in outcome ? statusByError[outcome.error] : 200,
  });
}
