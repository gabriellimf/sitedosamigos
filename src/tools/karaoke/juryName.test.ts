import { afterEach, expect, test, vi } from "vitest";
import { readJuryName, saveJuryName } from "./juryName";

afterEach(() => vi.unstubAllGlobals());

function stubStorage() {
  const saved = new Map<string, string>();
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => saved.get(key) ?? null,
    setItem: (key: string, value: string) => saved.set(key, value),
    removeItem: (key: string) => saved.delete(key),
  });
  return saved;
}

test("the name stays in the browser until it is cleared", () => {
  const saved = stubStorage();

  saveJuryName("Ana");
  expect(readJuryName()).toBe("Ana");
  saveJuryName("");

  expect(readJuryName()).toBe("");
  expect(saved.size).toBe(0);
});

test("a browser that blocks the storage gives an empty name and no error", () => {
  const block = () => {
    throw new Error("blocked");
  };
  vi.stubGlobal("localStorage", { getItem: block, setItem: block, removeItem: block });

  expect(() => saveJuryName("Ana")).not.toThrow();
  expect(readJuryName()).toBe("");
});
