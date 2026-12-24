import { freeSpans, photoWait, placePhoto, type PhotoPlace, type Span } from "./effectPlaces";
import type { ReactionType } from "./reactions";

const burstColors = ["sun", "mint", "mango", "blossom"] as const;

export type ConfettiSheet = { left: number; top: number; drift: number; spin: number };
export type FireworkBurst = {
  left: number;
  top: number;
  delay: number;
  color: (typeof burstColors)[number];
};
export type RisingPhoto = PhotoPlace & {
  /** Null shows the default icon. */
  src: string | null;
  startsAt: number;
  wait: number;
  /** Top of the area where the photo can show. */
  areaTop: number;
  /** The way from below the bottom edge to above the top, in pixels. Negative, because up is negative. */
  rise: number;
  stillRise: number;
};

export type StageEffect = {
  id: number;
  lifetime: number;
} & (
  | { type: "confetes"; sheets: ConfettiSheet[] }
  | { type: "fogos"; bursts: FireworkBurst[] }
  | { type: "socorro"; photo: RisingPhoto }
);

/** The size of the screen and the box of the player in it, in pixels. */
export type EffectArea = {
  width: number;
  height: number;
  player: { left: number; right: number; bottom: number };
  isSongView: boolean;
};

type EffectOptions = {
  id: number;
  type: ReactionType;
  running: StageEffect[];
  photos: string[];
  area: EffectArea;
  now: number;
};

type FreeArea = {
  spans: Span[];
  top: number;
  width: number;
  height: number;
  fieldsBottom: number;
  isSongView: boolean;
};

const burstTime = 3000;
const photoTime = 4000;
const burstDistance = 1000;

/** Shares of the screen height that the image needs above its center, at the highest point of its way. */
const confettiReach = 0.21;
const fireworkReach = 0.17;

export function createEffect({
  id,
  type,
  running,
  photos,
  area: { width, height, player, isSongView },
  now,
}: EffectOptions): StageEffect {
  const spans = freeSpans(width, player);
  const top = spans.length > 1 ? 0 : player.bottom;
  const fieldsBottom = Math.max(height * 0.27, top);
  const free = { spans, top, width, height, fieldsBottom, isSongView };

  if (type === "socorro") {
    const photo = startPhoto(free, running, photos, now);
    return { id, type, lifetime: photo.wait + photoTime, photo };
  }
  if (type === "fogos") return { id, type, lifetime: burstTime, bursts: createBursts(free) };
  return { id, type, lifetime: burstTime, sheets: createSheets(free) };
}

function startPhoto(
  free: FreeArea,
  running: StageEffect[],
  photos: string[],
  now: number,
): RisingPhoto {
  const others = running.flatMap((effect) => (effect.type === "socorro" ? [effect.photo] : []));
  const place = placePhoto({
    spans: free.spans,
    screenWidth: free.width,
    recent: others.map(({ left }) => left),
  });
  const wait = photoWait(place.span, others, now);
  return {
    ...place,
    src: photos.length > 0 ? pickOne(photos) : null,
    startsAt: now + wait,
    wait,
    areaTop: free.top,
    // More than the height of the photo, so it is out before its element goes.
    rise: free.top - free.height - place.width * 1.4,
    // The tilted corners need 7% of the width more on each side.
    stillRise: -between(place.width * 1.07, free.height - free.fieldsBottom - place.width * 0.07),
  };
}

/** Below the search fields, so the text of the fields can be read. */
function burstsTop({ top, fieldsBottom, height, isSongView }: FreeArea, reach: number): number {
  return isSongView ? top : fieldsBottom + reach * height;
}

function createSheets(free: FreeArea): ConfettiSheet[] {
  const { spans, width, height } = free;
  const top = burstsTop(free, confettiReach);
  return [spans[0], spans[spans.length - 1]].map((span) => ({
    left: between(span.left, span.right),
    top: top + between(0.1, 0.5) * (height - top),
    drift: between(-0.05, 0.05) * width,
    spin: between(-90, 90),
  }));
}

function createBursts(free: FreeArea): FireworkBurst[] {
  const { spans, height } = free;
  const top = burstsTop(free, fireworkReach);
  const firstSpan = Math.floor(Math.random() * spans.length);
  const firstColor = Math.floor(Math.random() * burstColors.length);
  return [0, 1].map((burst) => {
    const { left, right } = spans[(firstSpan + burst) % spans.length];
    return {
      left: between(left, right),
      top: top + between(0.15, 0.75) * (height - top),
      delay: burst * burstDistance,
      color: burstColors[(firstColor + burst) % burstColors.length],
    };
  });
}

function between(low: number, high: number): number {
  return low + Math.random() * (high - low);
}

function pickOne<Item>(items: Item[]): Item {
  return items[Math.floor(Math.random() * items.length)];
}
