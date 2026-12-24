import path from "node:path";
import { listPublicFiles } from "../listPublicFiles";

export function listSounds(folder = path.join(process.cwd(), "public", "sounds")): string[] {
  return listPublicFiles({ folder, url: "/sounds", pattern: /\.(mp3|m4a|wav)$/i });
}
