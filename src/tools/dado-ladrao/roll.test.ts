import { expect, test } from "vitest";
import { faces } from "./faces";
import { nextRotation, pickSound, rollFace, turnsFor } from "./roll";

const sides = [0, 1, 2, 3, 4, 5];

test.each([
  [0, 0],
  [0.17, 1],
  [0.34, 2],
  [0.5, 3],
  [0.67, 4],
  [0.84, 5],
  [1 - Number.EPSILON, 5],
])("rollFace turns the random number %f into side %i", (random, side) => {
  expect(rollFace(() => random)).toBe(side);
});

const pairs = sides.flatMap((from) => sides.map((to) => [from, to]));

test.each(pairs)("the dice turns from side %i to side %i", (from, to) => {
  const turns = 3;
  const current = nextRotation({ x: 0, y: 0 }, from, turns);
  const next = nextRotation(current, to, turns);
  const target = faces[to].rotation;

  expect(Math.abs((next.x - target.x) % 360)).toBe(0);
  expect(Math.abs((next.y - target.y) % 360)).toBe(0);

  for (const turn of [next.x - current.x, next.y - current.y]) {
    expect(turn).toBeGreaterThanOrEqual(turns * 360);
    expect(turn).toBeLessThan((turns + 1) * 360);
  }
});

test.each([
  [0, 0],
  [0.25, 1],
  [0.5, 2],
  [1 - Number.EPSILON, 3],
])("pickSound turns the random number %f into sound %i of four", (random, sound) => {
  expect(pickSound(4, () => random)).toBe(sound);
});

test("pickSound gives null for an empty list", () => {
  expect(pickSound(0, () => 0)).toBeNull();
});

test.each([
  [300, 2],
  [2500, 2],
  [3750, 3],
  [5000, 4],
  [10000, 8],
])("a spin of %i ms has %i turns", (ms, turns) => {
  expect(turnsFor(ms)).toBe(turns);
});
