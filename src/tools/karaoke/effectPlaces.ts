export type Span = { left: number; right: number };

/**
 * `left` and `width` are of the square photo before the tilt, in pixels. `tilt` is in degrees.
 * `span` is the index of the span that holds the photo.
 */
export type PhotoPlace = { left: number; width: number; tilt: number; span: number };

type PhotoOptions = {
  spans: Span[];
  screenWidth: number;
  /** The `left` of the photos on the screen, the oldest first. */
  recent: number[];
  random?: () => number;
};

const maxTilt = 8;
const tiltedShare = Math.cos((maxTilt * Math.PI) / 180) + Math.sin((maxTilt * Math.PI) / 180);

const largestScreenShare = 0.2;
const largestSpanShare = 0.75;

const slotCount = 8;

const photoDistance = 300;
const longestPhotoWait = 900;

/** The strips at the sides of the player. With no strip, the full width, for the area below the player. */
export function freeSpans(screenWidth: number, player: Span): Span[] {
  const strips = [
    { left: 0, right: player.left },
    { left: player.right, right: screenWidth },
  ].filter(({ left, right }) => right - left >= 1);
  return strips.length > 0 ? strips : [{ left: 0, right: screenWidth }];
}

/** The photo goes to the slot that is farthest from the recent photos, at a random point of that slot. */
export function placePhoto({
  spans,
  screenWidth,
  recent,
  random = Math.random,
}: PhotoOptions): PhotoPlace {
  const narrowest = Math.min(...spans.map(({ left, right }) => right - left));
  const width = Math.min(
    screenWidth * largestScreenShare,
    (narrowest * largestSpanShare) / tiltedShare,
  );
  const tiltMargin = (width * (tiltedShare - 1)) / 2;

  const slotsPerSpan = Math.ceil(slotCount / spans.length);
  const slots = spans.flatMap(({ left, right }, span) => {
    const slotWidth = (right - left - width * tiltedShare) / slotsPerSpan;
    return Array.from({ length: slotsPerSpan }, (_, slot) => ({
      left: left + tiltMargin + slot * slotWidth,
      width: slotWidth,
      span,
    }));
  });

  // One photo less than the slots, so one slot is always free.
  const near = recent.slice(1 - slots.length);
  const distances = slots.map((slot) =>
    Math.min(...near.map((left) => Math.abs(slot.left + slot.width / 2 - left))),
  );
  const farthest = Math.max(...distances);
  const best = slots.filter((_, slot) => distances[slot] === farthest);
  const chosen = best[Math.floor(random() * best.length)];

  return {
    // Only the middle half of a slot, so photos in two slots are always apart.
    left: chosen.left + (0.25 + random() / 2) * chosen.width,
    width,
    tilt: (random() * 2 - 1) * maxTilt,
    span: chosen.span,
  };
}

/** Milliseconds until a new photo can start and not lie on the last photo of the same span. */
export function photoWait(
  span: number,
  photos: { span: number; startsAt: number }[],
  now: number,
): number {
  const starts = photos.filter((photo) => photo.span === span).map(({ startsAt }) => startsAt);
  const free = Math.max(...starts) + photoDistance;
  return Math.min(Math.max(free - now, 0), longestPhotoWait);
}

/** The first free place. With no free place, the one with the oldest line. `taken` has the oldest line first. */
export function pickLinePlace(taken: number[], placeCount: number): number {
  const lastUses = Array.from({ length: placeCount }, (_, place) => taken.lastIndexOf(place));
  return lastUses.indexOf(Math.min(...lastUses));
}
