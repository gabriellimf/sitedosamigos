import { existsSync } from "node:fs";
import { expect, test } from "vitest";
import { tools } from "./registry";

test("tool slugs are unique", () => {
  const slugs = tools.map((tool) => tool.slug);

  expect(new Set(slugs).size).toBe(slugs.length);
});

test("each available tool has a page", () => {
  const slugsWithoutPage = tools
    .filter((tool) => tool.status === "available")
    .map((tool) => tool.slug)
    .filter((slug) => !existsSync(`src/app/${slug}/page.tsx`));

  expect(slugsWithoutPage).toEqual([]);
});
