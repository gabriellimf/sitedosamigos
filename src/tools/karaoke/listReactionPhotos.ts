import path from "node:path";
import { listPublicFiles } from "../listPublicFiles";

export function listReactionPhotos(
  folder = path.join(process.cwd(), "public", "images", "reactions"),
): string[] {
  return listPublicFiles({
    folder,
    url: "/images/reactions",
    // `next/image` knows an SVG only by a lower-case `.svg`.
    pattern: /\.(svg|[Pp][Nn][Gg]|[Jj][Pp][Ee]?[Gg]|[Ww][Ee][Bb][Pp])$/,
  });
}
