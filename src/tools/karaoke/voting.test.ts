import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { averageText, parseBallot, parseVoteCall, startVoting } from "./voting";

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  vi.useRealTimers();
});

function start(round = "r1") {
  const results: (string | null)[] = [];
  const voting = startVoting(round, (average) => results.push(average));
  const receive = (juror: string, score: number | null, ballotRound = round) =>
    voting.receive({ round: ballotRound, juror, score });
  return { voting, results, receive };
}

test.each([
  [[8, 9], "8,5"],
  [[7], "7,0"],
  [[0], "0,0"],
  [[10, 10], "10,0"],
  [[8, 8, 9], "8,3"],
  // 8.35 is a little less than 8,35 in binary.
  [[...Array(13).fill(8), ...Array(7).fill(9)], "8,4"],
])("the average of %j is %s", (scores, text) => {
  expect(averageText(scores)).toBe(text);
});

test("no scores give no average", () => {
  expect(averageText([])).toBeNull();
});

test("the voting ends at once when all jurors have voted", () => {
  const { results, receive } = start();

  receive("ana", null);
  receive("bia", null);
  receive("ana", 8);
  expect(results).toEqual([]);
  receive("bia", 9);

  expect(results).toEqual(["8,5"]);
  vi.advanceTimersByTime(60_000);
  expect(results).toEqual(["8,5"]);
});

test("a juror who did not vote stays out of the average when the time ends", () => {
  const { results, receive } = start();

  receive("ana", null);
  receive("bia", null);
  receive("ana", 7);
  vi.advanceTimersByTime(20_000);
  expect(results).toEqual([]);
  vi.advanceTimersByTime(1000);

  expect(results).toEqual(["7,0"]);
});

test("a voting without votes ends without an average", () => {
  const { results, receive } = start();

  receive("ana", null);
  vi.advanceTimersByTime(21_000);

  expect(results).toEqual([null]);
});

test("only the first vote of a juror counts", () => {
  const { results, receive } = start();

  receive("bia", null);
  receive("ana", 3);
  receive("ana", 10);
  receive("ana", null);
  receive("bia", 3);

  expect(results).toEqual(["3,0"]);
});

test("votes of another round do not count", () => {
  const { results, receive } = start("r2");

  receive("ana", 10, "r1");
  receive("ana", 4);

  expect(results).toEqual(["4,0"]);
});

test("a cancelled voting gives no result", () => {
  const { voting, results, receive } = start();

  voting.cancel();
  receive("ana", 5);
  vi.advanceTimersByTime(60_000);

  expect(results).toEqual([]);
});

test("reads the messages of the voting, with only the known fields", () => {
  expect(parseVoteCall({ type: "vote-call", round: "r1", other: 1 })).toBe("r1");
  expect(parseBallot({ type: "ballot", round: "r1", juror: "ana", score: 0, other: 1 })).toEqual({
    round: "r1",
    juror: "ana",
    score: 0,
  });
  expect(parseBallot({ type: "ballot", round: "r1", juror: "ana", score: null })?.score).toBeNull();
});

test.each([null, "vote-call", {}, { type: "vote-call" }, { type: "fogos", round: "r1" }])(
  "%j is no vote call",
  (data) => {
    expect(parseVoteCall(data)).toBeNull();
  },
);

test.each([-1, 11, 7.5, "8", undefined, NaN])("the score %j is not valid", (score) => {
  expect(parseBallot({ type: "ballot", round: "r1", juror: "ana", score })).toBeNull();
});

test.each([null, {}, { type: "fogos", name: "Ana" }, { type: "ballot", round: "r1", score: 8 }])(
  "%j is no ballot",
  (data) => {
    expect(parseBallot(data)).toBeNull();
  },
);
