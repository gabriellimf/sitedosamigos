import { readdirSync } from "node:fs";
import path from "node:path";

const SOUND_FILE = /\.(mp3|m4a|wav)$/i;

/** Server only. The synchronous read lets Next.js run it at build and keep the page static. */
export function listSounds(folder = path.join(process.cwd(), "public", "sounds")): string[] {
  return readFolder(folder)
    .filter((file) => SOUND_FILE.test(file))
    .sort()
    .map((file) => `/sounds/${encodeURIComponent(file)}`);
}

function readFolder(folder: string): string[] {
  try {
    return readdirSync(folder);
  } catch (error) {
    // Git does not keep an empty folder.
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return [];
    throw error;
  }
}
