/** Must match `md:grid-rows-5` in ResultList. */
const resultsPerColumn = 5;

/** Returns `current` when the focus must stay, "above" when it leaves the list, and null for a key that the page handles. */
export function nextResultIndex(
  key: string,
  current: number,
  count: number,
  hasTwoColumns: boolean,
): number | "above" | null {
  if (key === "ArrowLeft" || key === "ArrowRight") {
    if (!hasTwoColumns) return current;
    const next = key === "ArrowRight" ? current + resultsPerColumn : current - resultsPerColumn;
    return next >= 0 && next < count ? next : current;
  }
  if (!hasTwoColumns) return null;

  const row = current % resultsPerColumn;
  if (key === "ArrowUp" && row === 0) return "above";
  const isLastOfColumn = row === resultsPerColumn - 1 || current === count - 1;
  return key === "ArrowDown" && isLastOfColumn ? current : null;
}
