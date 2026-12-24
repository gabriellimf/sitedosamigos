import { expect, test } from "vitest";
import { addEffect, createEffect, type StageEffect } from "./createEffect";

const area = {
  width: 1280,
  height: 720,
  player: { left: 192, right: 1088, bottom: 540 },
  isSongView: true,
};

test("a name line that loses its place to a newer line is gone for good", () => {
  let running: StageEffect[] = [];
  for (let id = 0; id <= 12; id++) {
    const reaction = { type: id === 0 ? "socorro" : "confetes", name: "Ana" } as const;
    const effect = createEffect({ id, reaction, running, photos: [], area, now: id * 70 });
    running = addEffect(running, effect);
  }

  expect(running.filter(({ line }) => line === null).map(({ id }) => id)).toEqual([0]);
  expect(running).toHaveLength(13);
});
