const videoIdPattern = /^[\w-]{11}$/;

/** YouTube embed keywords for a playlist and a channel. They have the shape of a video id. */
const embedKeywords = ["videoseries", "live_stream"];

const youtubeHosts = [
  "youtube.com",
  "www.youtube.com",
  "m.youtube.com",
  "music.youtube.com",
  "youtube-nocookie.com",
  "www.youtube-nocookie.com",
];

export function parseVideoId(text: string): string | null {
  const trimmed = text.trim();
  if (isVideoId(trimmed)) return trimmed;

  const url = toUrl(trimmed);
  const candidate = url && videoIdFromUrl(url);
  return candidate && isVideoId(candidate) ? candidate : null;
}

function isVideoId(text: string): boolean {
  return videoIdPattern.test(text) && !embedKeywords.includes(text);
}

function toUrl(text: string): URL | null {
  try {
    return new URL(/^https?:\/\//i.test(text) ? text : `https://${text}`);
  } catch {
    return null;
  }
}

function videoIdFromUrl(url: URL): string | null {
  const [first, second = null] = url.pathname.split("/").slice(1);

  if (url.hostname === "youtu.be") return first;
  if (!youtubeHosts.includes(url.hostname)) return null;
  if (first === "watch") return url.searchParams.get("v");
  return ["shorts", "live", "embed"].includes(first) ? second : null;
}
