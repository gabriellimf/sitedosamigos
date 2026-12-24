const steps = new Map([
  ["ArrowRight", 1],
  ["ArrowDown", 1],
  ["ArrowLeft", -1],
  ["ArrowUp", -1],
]);

/** `current` is -1 when no focusable element has focus. Returns null when the focus must not move. */
export function nextFocusIndex(
  key: string,
  current: number,
  count: number,
  inTextField = false,
): number | null {
  const step = steps.get(key);
  if (step === undefined || count === 0) return null;
  if (inTextField && (key === "ArrowLeft" || key === "ArrowRight")) return null;
  if (current === -1) return 0;

  const next = current + step;
  return next >= 0 && next < count ? next : null;
}
