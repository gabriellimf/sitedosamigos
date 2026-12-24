import { NextRequest } from "next/server";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { GET } from "./route";

const { createHttpClient, createTokenRequest } = vi.hoisted(() => {
  const createTokenRequest = vi.fn();
  return {
    createTokenRequest,
    createHttpClient: vi.fn(() => ({ auth: { createTokenRequest } })),
  };
});

vi.mock("@ably/pubsub-server", () => ({ createHttpClient }));

const id = "0123456789abcdef";

beforeEach(() => {
  vi.stubEnv("ABLY_API_KEY", "app.name:secret");
  createHttpClient.mockClear();
  createTokenRequest.mockReset();
  createTokenRequest.mockImplementation(async (params) => ({ ...params, mac: "signature" }));
});

afterEach(() => {
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
});

function requestToken(params: Record<string, string>) {
  const url = `http://localhost/api/karaoke/token?${new URLSearchParams(params)}`;
  return GET(new NextRequest(url));
}

test.each([
  ["stage", "subscribe"],
  ["jury", "publish"],
])("the token of the %s can only %s, on one channel", async (role, operation) => {
  const response = await requestToken({ role, id });

  expect(response.status).toBe(200);
  expect(response.headers.get("Cache-Control")).toBe("no-store");
  expect(await response.json()).toEqual({
    capability: { karaoke: [operation] },
    clientId: `${role}-${id}`,
    ttl: 600_000,
    mac: "signature",
  });
});

test.each<Record<string, string>>([
  { id },
  { role: "admin", id },
  { role: "toString", id },
  { role: "jury" },
  { role: "jury", id: "Ana" },
  { role: "jury", id: `${id}0` },
  { role: "jury", id: `${id}\n` },
  { role: "jury", id: "*" },
])("rejects %j", async (params) => {
  const response = await requestToken(params);

  expect(response.status).toBe(400);
  expect(createHttpClient).not.toHaveBeenCalled();
});

test("a missing key gives 503", async () => {
  vi.stubEnv("ABLY_API_KEY", undefined);

  const response = await requestToken({ role: "jury", id });

  expect(response.status).toBe(503);
  expect(response.headers.get("Cache-Control")).toBe("no-store");
});

test("a failure gives 502, with the key in neither the answer nor the log", async () => {
  const logs = (["log", "warn", "error"] as const).map((method) =>
    vi.spyOn(console, method).mockImplementation(() => {}),
  );
  createTokenRequest.mockRejectedValue(new Error("invalid key app.name:secret"));

  const response = await requestToken({ role: "stage", id });

  expect(response.status).toBe(502);
  expect(await response.json()).toEqual({ error: "token-failed" });
  for (const log of logs) expect(log).not.toHaveBeenCalled();
});
