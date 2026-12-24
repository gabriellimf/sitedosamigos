import { NextRequest } from "next/server";
import { afterEach, beforeEach, expect, test, vi } from "vitest";

const fetchMock = vi.fn<typeof fetch>();
const logMock = vi.fn();

let GET: (request: NextRequest) => Promise<Response>;

beforeEach(async () => {
  fetchMock.mockReset();
  fetchMock.mockImplementation(async () => Response.json({ items: [] }));
  logMock.mockReset();
  vi.stubGlobal("fetch", fetchMock);
  vi.spyOn(console, "error").mockImplementation(logMock);
  vi.stubEnv("YOUTUBE_API_KEY", "test-key");
  vi.resetModules();
  ({ GET } = await import("./route"));
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
  vi.useRealTimers();
});

function search(text: string, address = "203.0.113.1") {
  const url = `http://localhost/api/karaoke/search?${new URLSearchParams({ q: text })}`;
  return GET(new NextRequest(url, { headers: { "x-forwarded-for": `${address}, 10.0.0.1` } }));
}

function youtubeError(status: number, reason: string) {
  return Response.json({ error: { code: status, errors: [{ reason }] } }, { status });
}

function sentUrl() {
  return new URL(String(fetchMock.mock.calls[0][0]));
}

test("returns only id, title, channel and thumbnail, with the entities decoded", async () => {
  fetchMock.mockResolvedValue(
    Response.json({
      kind: "youtube#searchListResponse",
      items: [
        {
          id: { kind: "youtube#video", videoId: "dQw4w9WgXcQ" },
          snippet: {
            title: "Tom &amp; Jerry &quot;ao vivo&quot; &#39;99 &amp;lt;",
            channelTitle: "Rock &amp; Roll",
            description: "not needed",
            thumbnails: {
              default: { url: "https://i.ytimg.com/vi/dQw4w9WgXcQ/default.jpg" },
              medium: { url: "https://i.ytimg.com/vi/dQw4w9WgXcQ/mqdefault.jpg" },
            },
          },
        },
        { id: { kind: "youtube#channel", channelId: "UC123" }, snippet: { title: "A channel" } },
        {
          id: { kind: "youtube#video", videoId: "nNO0JatC8g8" },
          snippet: { title: "No thumbnail", channelTitle: "A channel", thumbnails: {} },
        },
      ],
    }),
  );

  const response = await search("tom e jerry");

  expect(response.status).toBe(200);
  expect(await response.json()).toEqual({
    results: [
      {
        id: "dQw4w9WgXcQ",
        title: `Tom & Jerry "ao vivo" '99 &lt;`,
        channel: "Rock & Roll",
        thumbnail: "https://i.ytimg.com/vi/dQw4w9WgXcQ/mqdefault.jpg",
      },
    ],
  });
});

test("sends the cleaned query with the word karaoke", async () => {
  await search("  evidencias   ao vivo ");

  expect(Object.fromEntries(sentUrl().searchParams)).toEqual({
    part: "snippet",
    type: "video",
    videoEmbeddable: "true",
    maxResults: "10",
    q: "evidencias ao vivo karaoke",
  });
});

test.each(["   ", "a".repeat(101)])("rejects the query %j with no YouTube call", async (text) => {
  const response = await search(text);

  expect(response.status).toBe(400);
  expect(await response.json()).toEqual({ error: "invalid-query" });
  expect(fetchMock).not.toHaveBeenCalled();
});

test("the key goes in the header and not in the URL, the response or the log", async () => {
  fetchMock.mockResolvedValue(youtubeError(403, "quotaExceeded"));

  const response = await search("evidencias");

  const headers = new Headers(fetchMock.mock.calls[0][1]?.headers);
  expect(headers.get("X-Goog-Api-Key")).toBe("test-key");
  expect(sentUrl().href).not.toContain("test-key");
  expect(await response.text()).not.toContain("test-key");
  expect(logMock).toHaveBeenCalledTimes(1);
  const logged = JSON.stringify(logMock.mock.calls);
  expect(logged).toContain("quotaExceeded");
  expect(logged).not.toMatch(/test-key|evidencias|203\.0\.113\.1/);
});

test.each([
  [400, "badRequest"],
  [401, "authError"],
  [403, "quotaExceeded"],
  [429, "rateLimitExceeded"],
])("YouTube status %i gives 503", async (status, reason) => {
  fetchMock.mockResolvedValue(youtubeError(status, reason));

  const response = await search("evidencias");

  expect(response.status).toBe(503);
  expect(await response.json()).toEqual({ error: "search-unavailable" });
});

test("a missing key gives 503 with no YouTube call", async () => {
  vi.stubEnv("YOUTUBE_API_KEY", undefined);

  const response = await search("evidencias");

  expect(response.status).toBe(503);
  expect(await response.json()).toEqual({ error: "search-unavailable" });
  expect(fetchMock).not.toHaveBeenCalled();
});

test.each<[string, () => Promise<Response>]>([
  ["another status", async () => youtubeError(500, "backendError")],
  ["a network error", async () => Promise.reject(new TypeError("fetch failed"))],
  ["a body that is not JSON", async () => new Response("<html>")],
  ["a body with no items", async () => Response.json({ hello: "world" })],
])("%s gives 502", async (_name, answer) => {
  fetchMock.mockImplementation(answer);

  const response = await search("evidencias");

  expect(response.status).toBe(502);
  expect(await response.json()).toEqual({ error: "search-failed" });
});

test("a repeated query makes one YouTube call", async () => {
  await search("Evidencias");
  const response = await search(" evidencias  karaoke ");

  expect(response.status).toBe(200);
  expect(fetchMock).toHaveBeenCalledTimes(1);
});

test("a failure is not cached", async () => {
  fetchMock.mockResolvedValueOnce(youtubeError(500, "backendError"));
  await search("evidencias");

  expect((await search("evidencias")).status).toBe(200);
});

test("the 11th YouTube call of one address in a minute gives 429 and works again later", async () => {
  vi.useFakeTimers();
  for (let song = 1; song <= 10; song++) {
    expect((await search(`song ${song}`)).status).toBe(200);
  }

  const limited = await search("song 11");
  expect(limited.status).toBe(429);
  expect(await limited.json()).toEqual({ error: "too-many-searches" });
  expect((await search("song 1")).status).toBe(200);
  expect((await search("song 11", "203.0.113.2")).status).toBe(200);
  expect(fetchMock).toHaveBeenCalledTimes(11);

  vi.advanceTimersByTime(60_000);
  expect((await search("song 12")).status).toBe(200);
});
