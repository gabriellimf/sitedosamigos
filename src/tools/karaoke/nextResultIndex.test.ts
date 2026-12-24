import { expect, test } from "vitest";
import { nextResultIndex } from "./nextResultIndex";

test.each([
  ["ArrowRight", 0, 5],
  ["ArrowRight", 4, 9],
  ["ArrowLeft", 5, 0],
  ["ArrowLeft", 9, 4],
])("%s moves from result %i to result %i, on the same row", (key, current, next) => {
  expect(nextResultIndex(key, current, 10, true)).toBe(next);
});

test.each([
  ["ArrowLeft", 2, 10],
  ["ArrowRight", 7, 10],
  ["ArrowRight", 3, 8],
])("%s stays on result %i of %i when there is no result on that side", (key, current, count) => {
  expect(nextResultIndex(key, current, count, true)).toBe(current);
});

test.each([0, 5])("ArrowUp leaves the list from result %i, the first of a column", (current) => {
  expect(nextResultIndex("ArrowUp", current, 10, true)).toBe("above");
});

test.each([
  [4, 10],
  [9, 10],
  [6, 7],
])("ArrowDown stays on result %i of %i, the last of a column", (current, count) => {
  expect(nextResultIndex("ArrowDown", current, count, true)).toBe(current);
});

test.each([
  ["ArrowUp", 1],
  ["ArrowUp", 6],
  ["ArrowDown", 0],
  ["ArrowDown", 5],
  ["Enter", 0],
])("leaves %s on result %i to the page", (key, current) => {
  expect(nextResultIndex(key, current, 10, true)).toBeNull();
});

test.each(["ArrowLeft", "ArrowRight"])("%s stays in a list with one column", (key) => {
  expect(nextResultIndex(key, 5, 10, false)).toBe(5);
});

test.each([
  ["ArrowUp", 5],
  ["ArrowDown", 4],
])("leaves %s on result %i to the page in a list with one column", (key, current) => {
  expect(nextResultIndex(key, current, 10, false)).toBeNull();
});
