import { expect, test } from "vitest";
import { canPress, cleanName, hasRoomForEffect, isTooOld, parseReaction } from "./reactions";

test("a valid message gives the reaction, with only the known fields", () => {
  expect(parseReaction({ type: "fogos", name: "  Ana  ", html: "<b>" })).toEqual({
    type: "fogos",
    name: "Ana",
  });
});

test.each([
  null,
  undefined,
  "confetes",
  [],
  {},
  { type: "confetes" },
  { type: "bomba", name: "Ana" },
  { type: "toString", name: "Ana" },
  { type: ["confetes"], name: "Ana" },
  { type: "confetes", name: 7 },
  { type: "confetes", name: { toString: "Ana" } },
  { type: "confetes", name: " \n " },
])("ignores the message %j", (data) => {
  expect(parseReaction(data)).toBeNull();
});

test("the name is cut to 20 characters and an emoji at the cut stays whole", () => {
  expect(cleanName(`${"a".repeat(19)}🎤🎤`)).toBe(`${"a".repeat(19)}🎤`);
  expect(cleanName("🎤".repeat(20))).toBe("🎤".repeat(20));
});

test("the cut leaves no space at the end of the name", () => {
  expect(cleanName(`${"a".repeat(19)} bcd`)).toBe("a".repeat(19));
});

test("a name needs a visible character, and the joiner inside an emoji stays", () => {
  expect(cleanName("\u200B\u2060\u3164\u0301")).toBe("");
  expect(cleanName("👩\u200D🎤")).toBe("👩\u200D🎤");
});

test("a message is too old after 5 seconds", () => {
  expect(isTooOld(10_000, 15_000)).toBe(false);
  expect(isTooOld(10_000, 15_001)).toBe(true);
});

test("a message from a clock a little ahead of ours is not too old", () => {
  expect(isTooOld(10_200, 10_000)).toBe(false);
});

test("a press stops only its own button, for 1 second", () => {
  const lastPresses = { fogos: 5000 };

  expect(canPress(lastPresses, "fogos", 5999)).toBe(false);
  expect(canPress(lastPresses, "fogos", 6000)).toBe(true);
  expect(canPress(lastPresses, "confetes", 5000)).toBe(true);
});

test("32 effects can run at the same time", () => {
  expect(hasRoomForEffect(31)).toBe(true);
  expect(hasRoomForEffect(32)).toBe(false);
});
