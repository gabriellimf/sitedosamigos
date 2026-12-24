import { readdirSync } from "node:fs";

type PublicFiles = { folder: string; url: string; pattern: RegExp };

/** Server only. The synchronous read lets Next.js run it at build and keep the page static. */
export function listPublicFiles({ folder, url, pattern }: PublicFiles): string[] {
  return readFolder(folder)
    .filter((file) => pattern.test(file))
    .sort()
    .map((file) => `${url}/${encodeURIComponent(file)}`);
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
