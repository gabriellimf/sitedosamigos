import { expect, test } from "vitest";
import {
  freeSpans,
  photoWait,
  pickLinePlace,
  placePhoto,
  type PhotoPlace,
  type Span,
} from "./effectPlaces";

const screenWidth = 1280;
const player = { left: 192, right: 1088 };
const strips = freeSpans(screenWidth, player);

function boundsOf({ left, width, tilt }: PhotoPlace): Span {
  const angle = (Math.abs(tilt) * Math.PI) / 180;
  const half = (width * (Math.cos(angle) + Math.sin(angle))) / 2;
  const center = left + width / 2;
  return { left: center - half, right: center + half };
}

function placeMany(count: number, spans: Span[], random: () => number): PhotoPlace[] {
  const places: PhotoPlace[] = [];
  for (let photo = 0; photo < count; photo++) {
    const recent = places.map(({ left }) => left);
    places.push(placePhoto({ spans, screenWidth, recent, random }));
  }
  return places;
}

const randomSources: [string, () => number][] = [
  ["the lowest value", () => 0],
  ["the highest value", () => 1 - Number.EPSILON],
  ["the real source", Math.random],
];

test.each(randomSources)("32 tilted photos stay on the screen and off the player, with %s", (_name, random) => {
  for (const place of placeMany(32, strips, random)) {
    const { left, right } = boundsOf(place);
    expect(left).toBeGreaterThanOrEqual(0);
    expect(right).toBeLessThanOrEqual(screenWidth);
    expect(right <= player.left || left >= player.right).toBe(true);
  }
});

test.each(randomSources)("8 photos take 8 places, 4 on each side, with %s", (_name, random) => {
  const lefts = placeMany(8, strips, random).map(({ left }) => left);

  expect(new Set(lefts.map(Math.round)).size).toBe(8);
  expect(lefts.filter((left) => left < player.left)).toHaveLength(4);
});

test("a player as wide as the screen leaves the whole width, for the area below it", () => {
  const spans = freeSpans(screenWidth, { left: 0.2, right: screenWidth - 0.2 });

  expect(spans).toEqual([{ left: 0, right: screenWidth }]);
  for (const place of placeMany(8, spans, Math.random)) {
    expect(place.width).toBeCloseTo(screenWidth / 5);
    expect(boundsOf(place).left).toBeGreaterThanOrEqual(0);
    expect(boundsOf(place).right).toBeLessThanOrEqual(screenWidth);
  }
});

test("photos that come together in one strip start 0.3 s apart, and wait 0.9 s at most", () => {
  const starts: { span: number; startsAt: number }[] = [];
  for (let photo = 0; photo < 5; photo++) {
    starts.push({ span: 0, startsAt: 1000 + photoWait(0, starts, 1000) });
  }

  expect(starts.map(({ startsAt }) => startsAt)).toEqual([1000, 1300, 1600, 1900, 1900]);
});

test("a photo does not wait for the other strip, or for a photo that started long ago", () => {
  expect(photoWait(1, [{ span: 0, startsAt: 1000 }], 1000)).toBe(0);
  expect(photoWait(0, [{ span: 0, startsAt: 1000 }], 1200)).toBe(100);
  expect(photoWait(0, [{ span: 0, startsAt: 1000 }], 1400)).toBe(0);
});

test("a name line takes the first free place", () => {
  expect(pickLinePlace([], 8)).toBe(0);
  expect(pickLinePlace([0, 1, 3], 8)).toBe(2);
});

test("with no free place, a name line covers the line that is there for the longest time", () => {
  expect(pickLinePlace([2, 0, 1], 3)).toBe(2);
  expect(pickLinePlace([2, 0, 1, 2], 3)).toBe(0);
});
