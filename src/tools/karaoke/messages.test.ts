import { expect, test } from "vitest";
import { playerErrorMessage } from "./messages";

test.each([101, 150])("code %i says that the video plays only on YouTube", (code) => {
  expect(playerErrorMessage(code)).toBe(
    "Este vídeo não pode tocar fora do YouTube. Escolha outro.",
  );
});

test("code 100 says that the video is gone", () => {
  expect(playerErrorMessage(100)).toBe("Este vídeo não existe mais. Escolha outro.");
});

test.each([2, 5, 153, 999])("code %i gives the general message", (code) => {
  expect(playerErrorMessage(code)).toBe(
    "O vídeo parou por um erro do YouTube. Tente de novo ou escolha outro.",
  );
});
