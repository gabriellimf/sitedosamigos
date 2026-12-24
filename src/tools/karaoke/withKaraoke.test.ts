import { expect, test } from "vitest";
import { withKaraoke } from "./withKaraoke";

test.each([
  ["evidencias", "evidencias karaoke"],
  ["evidencias karaoke", "evidencias karaoke"],
  ["Karaokê evidencias", "Karaokê evidencias"],
  ["KARAOKE evidencias", "KARAOKE evidencias"],
])("withKaraoke(%j) returns %j", (text, expected) => {
  expect(withKaraoke(text)).toBe(expected);
});
