import { expect, test } from "vitest";
import { nextFocusIndex } from "./nextFocusIndex";

test.each([
  ["ArrowRight", 0, 3, 1],
  ["ArrowDown", 0, 3, 1],
  ["ArrowLeft", 2, 3, 1],
  ["ArrowUp", 2, 3, 1],
])("%s moves from element %i of %i to element %i", (key, current, count, next) => {
  expect(nextFocusIndex(key, current, count)).toBe(next);
});

test.each([
  ["ArrowRight", 2],
  ["ArrowDown", 2],
  ["ArrowLeft", 0],
  ["ArrowUp", 0],
])("%s stops at the end, on element %i of 3", (key, current) => {
  expect(nextFocusIndex(key, current, 3)).toBeNull();
});

test.each(["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp"])(
  "%s goes to the first element when none has focus",
  (key) => {
    expect(nextFocusIndex(key, -1, 3)).toBe(0);
  },
);

test.each([
  ["ArrowRight", null],
  ["ArrowLeft", null],
  ["ArrowDown", 2],
  ["ArrowUp", 0],
])("in a text field, %s gives %s", (key, next) => {
  expect(nextFocusIndex(key, 1, 3, true)).toBe(next);
});

test("does not move when there are no focusable elements", () => {
  expect(nextFocusIndex("ArrowRight", -1, 0)).toBeNull();
});

test("ignores other keys", () => {
  expect(nextFocusIndex("Enter", 0, 3)).toBeNull();
});
