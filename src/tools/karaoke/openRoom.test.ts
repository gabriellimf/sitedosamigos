import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { openJury, openStage, type RoomState } from "./openRoom";
import type { Reaction } from "./reactions";
import type { Ballot } from "./voting";

type Change = { current: string; previous: string };
type Message = { data: unknown; timestamp: number };

class FakeClient {
  state = "initialized";
  closed = false;
  published: unknown[] = [];
  listener: ((change: Change) => void) | null = null;
  receive: (message: Message) => void = () => {};
  time = async () => ablyNow;
  connection = {
    on: (listener: (change: Change) => void) => (this.listener = listener),
    off: () => (this.listener = null),
  };
  channels = {
    get: () => ({
      subscribe: async (receive: (message: Message) => void) => {
        this.receive = receive;
      },
      publish: async (_event: string, data: unknown) => {
        if (this.state !== "connected") throw new Error("not connected");
        this.published.push(data);
      },
    }),
  };
  constructor(public options: { authParams: { role: string; id: string } }) {}
  close() {
    this.closed = true;
  }
  async become(current: string) {
    const previous = this.state;
    this.state = current;
    this.listener?.({ current, previous });
    await vi.advanceTimersByTimeAsync(0);
  }
}

const { clients } = vi.hoisted(() => ({ clients: [] as unknown[] }));
let ablyNow: number;

vi.mock("@ably/pubsub-device", () => ({
  createClient(options: FakeClient["options"]) {
    const client = new FakeClient(options);
    clients.push(client);
    return client;
  },
}));

const clientAt = (index: number) => clients[index] as FakeClient;

beforeEach(() => {
  clients.length = 0;
  ablyNow = 1_000_000;
  vi.useFakeTimers();
});

afterEach(() => {
  vi.useRealTimers();
});

function startJury() {
  const states: RoomState[] = [];
  const rounds: string[] = [];
  const jury = openJury(
    (state) => states.push(state),
    (round) => rounds.push(round),
  );
  return { jury, rounds, lastState: () => states[states.length - 1] };
}

function startStage() {
  const reactions: Reaction[] = [];
  const ballots: Ballot[] = [];
  const { callVote, close } = openStage(
    (reaction) => reactions.push(reaction),
    (ballot) => ballots.push(ballot),
  );
  return { callVote, close, reactions, ballots };
}

test.each(["disconnected", "failed"])(
  "the jury is connecting only during the first try, and lost after it ends as %s",
  async (end) => {
    const { lastState } = startJury();

    await clientAt(0).become("connecting");
    expect(lastState()).toBe("connecting");
    await clientAt(0).become(end);
    expect(lastState()).toBe("lost");
    await vi.advanceTimersByTimeAsync(5000);
    await clientAt(clients.length - 1).become("connecting");
    expect(lastState()).toBe("lost");
    await clientAt(clients.length - 1).become("connected");
    expect(lastState()).toBe("connected");
  },
);

test("the jury is lost after a drop, also while the new client connects", async () => {
  const { lastState } = startJury();

  await clientAt(0).become("connecting");
  await clientAt(0).become("connected");
  expect(lastState()).toBe("connected");
  await clientAt(0).become("disconnected");
  await clientAt(1).become("connecting");
  expect(lastState()).toBe("lost");
});

test("a drop closes the jury client, because the library sends an unanswered press again", async () => {
  startJury();

  await clientAt(0).become("connected");
  await clientAt(0).become("disconnected");

  expect(clientAt(0).closed).toBe(true);
  expect(clients).toHaveLength(2);
  expect(clientAt(1).options.authParams).toEqual(clientAt(0).options.authParams);
});

test("the stage keeps its client after a drop", async () => {
  startStage();

  await clientAt(0).become("connected");
  await clientAt(0).become("disconnected");

  expect(clientAt(0).closed).toBe(false);
  expect(clients).toHaveLength(1);
});

test.each(["failed", "closed"])("a client that is %s is replaced after 5 seconds", async (state) => {
  startStage();

  await clientAt(0).become(state);
  await vi.advanceTimersByTimeAsync(4999);
  expect(clients).toHaveLength(1);
  await vi.advanceTimersByTimeAsync(1);

  expect(clients).toHaveLength(2);
});

test("a closed page makes no new client", async () => {
  const { close } = startStage();

  await clientAt(0).become("failed");
  close();
  await vi.advanceTimersByTimeAsync(10_000);

  expect(clientAt(0).closed).toBe(true);
  expect(clients).toHaveLength(1);
});

test("the jury sends through the client that is connected now", async () => {
  const { jury } = startJury();
  await clientAt(0).become("connected");
  await clientAt(0).become("disconnected");
  await clientAt(1).become("connected");

  jury.send({ type: "fogos", name: "Ana" });

  expect(clientAt(1).published).toEqual([{ type: "fogos", name: "Ana" }]);
});

test("the stage gives only valid messages that are not old by the Ably clock", async () => {
  const { reactions } = startStage();
  const receive = (name: unknown, timestamp: number) =>
    clientAt(0).receive({ data: { type: "socorro", name }, timestamp });

  receive("Before the clock", 1);
  await clientAt(0).become("connected");
  await vi.advanceTimersByTimeAsync(60_000);
  receive("New", ablyNow + 56_000);
  receive("Old", ablyNow + 54_000);
  receive(7, ablyNow + 60_000);

  expect(reactions.map(({ name }) => name)).toEqual(["Before the clock", "New"]);
});

test("the stage calls the vote and receives the ballots", async () => {
  const { callVote, ballots, reactions } = startStage();
  await clientAt(0).become("connected");

  callVote("r1");
  clientAt(0).receive({
    data: { type: "ballot", round: "r1", juror: "ana", score: 8 },
    timestamp: ablyNow,
  });

  expect(clientAt(0).published).toEqual([{ type: "vote-call", round: "r1" }]);
  expect(ballots).toEqual([{ round: "r1", juror: "ana", score: 8 }]);
  expect(reactions).toEqual([]);
});

test("a juror answers the vote call at once and votes with the same id, also after a drop", async () => {
  const { jury, rounds } = startJury();
  const juror = clientAt(0).options.authParams.id;
  await clientAt(0).become("connected");

  clientAt(0).receive({ data: { type: "vote-call", round: "r1" }, timestamp: ablyNow });
  await clientAt(0).become("disconnected");
  await clientAt(1).become("connected");
  jury.vote("r1", 9);

  expect(rounds).toEqual(["r1"]);
  expect(clientAt(0).published).toEqual([{ type: "ballot", round: "r1", juror, score: null }]);
  expect(clientAt(1).published).toEqual([{ type: "ballot", round: "r1", juror, score: 9 }]);
});

test("a juror ignores the reactions of the others", async () => {
  const { rounds } = startJury();
  await clientAt(0).become("connected");

  clientAt(0).receive({ data: { type: "fogos", name: "Ana" }, timestamp: ablyNow });

  expect(rounds).toEqual([]);
  expect(clientAt(0).published).toEqual([]);
});
