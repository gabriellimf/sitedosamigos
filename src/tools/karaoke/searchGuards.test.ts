import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { createCache } from "./searchGuards";

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  vi.useRealTimers();
});

test("a cache entry expires after its lifetime", () => {
  const cache = createCache<string>({ lifetime: 1000, maxEntries: 2 });
  cache.set("a", "A");

  vi.advanceTimersByTime(999);
  expect(cache.get("a")).toBe("A");
  vi.advanceTimersByTime(1);
  expect(cache.get("a")).toBeUndefined();
});

test("the oldest cache entry leaves when the cache is full", () => {
  const cache = createCache<string>({ lifetime: 1000, maxEntries: 2 });
  cache.set("a", "A");
  cache.set("b", "B");
  cache.set("c", "C");

  expect([cache.get("a"), cache.get("b"), cache.get("c")]).toEqual([undefined, "B", "C"]);
});
