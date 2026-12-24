import type { SearchOutcome } from "./searchSongs";

const answerLimit = 12_000;

export async function requestSongs(query: string): Promise<SearchOutcome> {
  // `AbortSignal.timeout` needs Chrome 103.
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), answerLimit);

  try {
    const response = await fetch(`/api/karaoke/search?q=${encodeURIComponent(query)}`, {
      signal: controller.signal,
    });
    return await response.json();
  } catch {
    return { error: "search-failed" };
  } finally {
    clearTimeout(timer);
  }
}
