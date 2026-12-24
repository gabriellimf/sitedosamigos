import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterEach, beforeEach, expect, test } from "vitest";
import { listReactionPhotos } from "./listReactionPhotos";

let folder: string;

beforeEach(() => {
  folder = mkdtempSync(path.join(tmpdir(), "reactions-"));
});

afterEach(() => {
  rmSync(folder, { recursive: true });
});

test("lists only the image files, with URLs that are safe", () => {
  const images = ["a.svg", "b.PNG", "c.jpg", "d.jpeg", "e.webp", "festa #1.jpg"];
  for (const file of [...images, ".gitkeep", ".DS_Store", "video.mp4", "a.svg.txt", "png", "g.SVG"]) {
    writeFileSync(path.join(folder, file), "");
  }

  expect(listReactionPhotos(folder)).toEqual([
    "/images/reactions/a.svg",
    "/images/reactions/b.PNG",
    "/images/reactions/c.jpg",
    "/images/reactions/d.jpeg",
    "/images/reactions/e.webp",
    "/images/reactions/festa%20%231.jpg",
  ]);
});

test("an empty or missing folder gives an empty list", () => {
  expect(listReactionPhotos(folder)).toEqual([]);
  expect(listReactionPhotos(path.join(folder, "missing"))).toEqual([]);
});
