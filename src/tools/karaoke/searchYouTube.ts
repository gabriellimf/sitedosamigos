export type Song = {
  id: string;
  title: string;
  channel: string;
  thumbnail: string;
};

export type YouTubeOutcome =
  | { results: Song[] }
  | { error: "search-unavailable" | "search-failed" };

type YouTubeItem = {
  id: { videoId?: string };
  snippet: {
    title: string;
    channelTitle: string;
    thumbnails: { medium?: { url: string } };
  };
};

/** Our parameters are fixed, so a 400 means a bad key. */
const keyOrQuotaStatuses = [400, 401, 403, 429];

export async function searchYouTube(query: string): Promise<YouTubeOutcome> {
  const key = process.env.YOUTUBE_API_KEY;
  if (!key) {
    logFailure(null, "YOUTUBE_API_KEY is not set");
    return { error: "search-unavailable" };
  }

  const params = new URLSearchParams({
    part: "snippet",
    type: "video",
    videoEmbeddable: "true",
    maxResults: "10",
    q: query,
  });

  let status: number | null = null;
  try {
    const response = await fetch(`https://www.googleapis.com/youtube/v3/search?${params}`, {
      headers: { "X-Goog-Api-Key": key },
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });
    status = response.status;

    if (!response.ok) {
      logFailure(status, await readReason(response));
      return {
        error: keyOrQuotaStatuses.includes(status) ? "search-unavailable" : "search-failed",
      };
    }

    const { items }: { items: YouTubeItem[] } = await response.json();
    return { results: items.flatMap(toSong) };
  } catch (error) {
    logFailure(status, error instanceof Error ? error.name : "unknown");
    return { error: "search-failed" };
  }
}

function toSong({ id, snippet }: YouTubeItem): Song[] {
  if (!id.videoId || !snippet.thumbnails.medium) return [];

  return [
    {
      id: id.videoId,
      title: decodeEntities(snippet.title),
      channel: decodeEntities(snippet.channelTitle),
      thumbnail: snippet.thumbnails.medium.url,
    },
  ];
}

const entities: Record<string, string> = {
  "&amp;": "&",
  "&lt;": "<",
  "&gt;": ">",
  "&quot;": '"',
  "&#39;": "'",
};

function decodeEntities(text: string): string {
  return text.replace(/&(?:amp|lt|gt|quot|#39);/g, (entity) => entities[entity]);
}

async function readReason(response: Response): Promise<string> {
  const body = await response.json().catch(() => null);
  return body?.error?.errors?.[0]?.reason ?? "unknown";
}

/** Error messages can hold the key or the guest's text, so only the status and the reason are logged. */
function logFailure(status: number | null, reason: string) {
  console.error("YouTube search failed", { status, reason });
}
