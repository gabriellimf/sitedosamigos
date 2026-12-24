import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterEach, beforeEach, expect, test } from "vitest";
import { listSounds } from "./listSounds";

let folder: string;

beforeEach(() => {
  folder = mkdtempSync(path.join(tmpdir(), "sounds-"));
});

afterEach(() => {
  rmSync(folder, { recursive: true });
});

test("lists only the sound files, sorted, with URLs that are safe", () => {
  for (const file of ["b.mp3", "Trovão #1.MP3", "a.wav", "c.m4a", ".gitkeep", "notes.txt", "mp3"]) {
    writeFileSync(path.join(folder, file), "");
  }

  expect(listSounds(folder)).toEqual([
    "/sounds/Trov%C3%A3o%20%231.MP3",
    "/sounds/a.wav",
    "/sounds/b.mp3",
    "/sounds/c.m4a",
  ]);
});

test("a missing folder gives an empty list", () => {
  expect(listSounds(path.join(folder, "missing"))).toEqual([]);
});

test("any other read error is not hidden", () => {
  const file = path.join(folder, "file");
  writeFileSync(file, "");

  expect(() => listSounds(file)).toThrow("ENOTDIR");
});
