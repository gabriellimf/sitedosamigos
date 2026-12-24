import { createCache, createRateLimit } from "./searchGuards";
import { searchYouTube, type Song, type YouTubeOutcome } from "./searchYouTube";
import { withKaraoke } from "./withKaraoke";

export type SearchOutcome =
  | YouTubeOutcome
  | { error: "invalid-query" | "too-many-searches" };

export type SearchError = Extract<SearchOutcome, { error: string }>["error"];

const maxQueryLength = 100;

const cache = createCache<Song[]>({ lifetime: 60 * 60 * 1000, maxEntries: 100 });
const allowCall = createRateLimit({ maxCalls: 10, period: 60 * 1000 });

export async function searchSongs(text: string, address: string): Promise<SearchOutcome> {
  const cleaned = text.trim().replace(/\s+/g, " ");
  if (!cleaned || cleaned.length > maxQueryLength) return { error: "invalid-query" };

  const query = withKaraoke(cleaned);
  const cacheKey = query.toLowerCase();
  const cached = cache.get(cacheKey);
  if (cached) return { results: cached };

  if (!allowCall(address)) return { error: "too-many-searches" };

  const outcome = await searchYouTube(query);
  if ("results" in outcome) cache.set(cacheKey, outcome.results);
  return outcome;
}
