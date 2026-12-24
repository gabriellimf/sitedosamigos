import { expect, test } from "vitest";
import { parseVideoId } from "./parseVideoId";

const id = "dQw4w9WgXcQ";

test.each([
  [id, id],
  [`  ${id}  `, id],
  [`https://www.youtube.com/watch?v=${id}`, id],
  [`https://www.youtube.com/watch?list=PL123&t=42s&v=${id}&index=2`, id],
  [`http://youtube.com/watch?v=${id}`, id],
  [`youtube.com/watch?v=${id}`, id],
  [`m.youtube.com/watch?v=${id}`, id],
  [`https://music.youtube.com/watch?v=${id}&si=abc`, id],
  [` https://youtu.be/${id}?si=abc&t=10 `, id],
  [`youtu.be/${id}`, id],
  [`https://www.youtube.com/shorts/${id}?feature=share`, id],
  [`https://www.youtube.com/live/${id}`, id],
  [`https://www.youtube.com/embed/${id}?rel=0`, id],
  [`https://www.youtube-nocookie.com/embed/${id}`, id],
  ["", null],
  ["evidencias chitaozinho e xororo", null],
  ["dQw4w9WgXc", null],
  ["https://www.youtube.com/", null],
  ["https://www.youtube.com/watch?v=short", null],
  ["https://www.youtube.com/playlist?list=PL123", null],
  ["https://www.youtube.com/embed/videoseries?list=PL123", null],
  ["https://www.youtube.com/embed/live_stream?channel=UC123", null],
  [`https://www.youtube.com/channel/${id}`, null],
  [`https://youtube.com.example.org/watch?v=${id}`, null],
  [`https://youtube.com@example.org/watch?v=${id}`, null],
  [`https://example.org/?u=https://youtu.be/${id}`, null],
  [`javascript:alert("${id}")`, null],
])("parseVideoId(%j) returns %j", (text, expected) => {
  expect(parseVideoId(text)).toBe(expected);
});
