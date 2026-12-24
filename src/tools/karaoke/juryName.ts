import { cleanName } from "./reactions";

const storageKey = "karaoke-jury-name";

export function readJuryName(): string {
  try {
    return cleanName(localStorage.getItem(storageKey) ?? "");
  } catch {
    return "";
  }
}

export function saveJuryName(name: string) {
  try {
    if (name) localStorage.setItem(storageKey, name);
    else localStorage.removeItem(storageKey);
  } catch {
    // Some browsers block the storage. The page keeps the name in memory.
  }
}
