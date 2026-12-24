import { expect, test } from "vitest";
import { faces } from "./faces";

test("the dice has six sides with the exact texts", () => {
  expect(faces.map((face) => face.text)).toEqual([
    "Troque com o da esquerda",
    "Troque entre 2 participantes",
    "Troque com qualquer um",
    "Não troque",
    "Troque com a sua direita",
    "Jogue outra vez",
  ]);
});

test("each side has its own rotation", () => {
  const rotations = faces.map(({ rotation }) => `${rotation.x},${rotation.y}`);
  expect(new Set(rotations).size).toBe(6);
});
