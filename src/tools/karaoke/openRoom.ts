import { createClient, type PubSubClient } from "@ably/pubsub-device";
import { isTooOld, parseReaction, type Reaction } from "./reactions";
import { roomChannel, type RoomRole } from "./room";
import { parseBallot, parseVoteCall, voteCall, type Ballot } from "./voting";

/** "connecting" is only the first try. Every later try is "lost". */
export type RoomState = "connecting" | "connected" | "lost";

export type Jury = {
  send: (reaction: Reaction) => void;
  vote: (round: string, score: number) => void;
  close: () => void;
};

export type Stage = { callVote: (round: string) => void; close: () => void };

type RoomHandlers = {
  onOpen?: (client: PubSubClient) => void;
  onConnected?: (client: PubSubClient) => void;
  onState?: (state: RoomState) => void;
};

const restartDelay = 5000;

export function openJury(
  onState: (state: RoomState) => void,
  onVoteCall: (round: string) => void,
): Jury {
  const room = openRoom("jury", {
    onState,
    onOpen(client) {
      channelOf(client)
        .subscribe(({ data }) => {
          const round = parseVoteCall(data);
          if (round === null) return;
          // The stage counts the jurors by these answers, so it knows when all have voted.
          sendBallot(round, null);
          onVoteCall(round);
        })
        .catch(ignoreError);
    },
  });

  function sendBallot(round: string, score: number | null) {
    publish(room.client(), "ballot", { type: "ballot", round, juror: room.id, score });
  }

  return {
    send: (reaction) => publish(room.client(), "reaction", reaction),
    vote: sendBallot,
    close: room.close,
  };
}

export function openStage(
  onReaction: (reaction: Reaction) => void,
  onBallot: (ballot: Ballot) => void,
): Stage {
  let ablyClockLead: number | null = null;

  const room = openRoom("stage", {
    onOpen(client) {
      channelOf(client)
        .subscribe(({ data, timestamp }) => {
          const ballot = parseBallot(data);
          if (ballot) {
            onBallot(ballot);
            return;
          }
          const isOld =
            ablyClockLead !== null && isTooOld(timestamp, performance.now() + ablyClockLead);
          const reaction = isOld ? null : parseReaction(data);
          if (reaction) onReaction(reaction);
        })
        .catch(ignoreError);
    },
    onConnected(client) {
      client.time().then((time) => {
        ablyClockLead = time - performance.now();
      }, ignoreError);
    },
  });
  return {
    callVote: (round) => publish(room.client(), "vote-call", voteCall(round)),
    close: room.close,
  };
}

function openRoom(role: RoomRole, { onOpen, onConnected, onState }: RoomHandlers) {
  // Ably stops a client for good when a renewed token has another id.
  const id = randomId();
  let restartTimer: ReturnType<typeof setTimeout> | undefined;
  let isFirstTry = true;
  let client = open();

  function open(): PubSubClient {
    const opened = createClient({
      authUrl: "/api/karaoke/token",
      authParams: { role, id },
      queueMessages: false,
      transportParams: { heartbeatInterval: 5000 },
      disconnectedRetryTimeout: 2000,
      suspendedRetryTimeout: 5000,
      // The library logs to the console by default, and its error texts can hold the key name.
      logLevel: 0,
    });

    opened.connection.on(({ current, previous }) => {
      if (current !== "connecting") isFirstTry = false;
      if (current === "connected") {
        onState?.("connected");
        onConnected?.(opened);
        return;
      }

      onState?.(isFirstTry ? "connecting" : "lost");
      if (current === "failed" || current === "closed") {
        restartTimer = setTimeout(reopen, restartDelay);
      } else if (role === "jury" && previous === "connected") {
        // The library sends an unanswered press again after a drop, also with `queueMessages: false`.
        reopen();
      }
    });
    onOpen?.(opened);
    return opened;
  }

  function reopen() {
    close();
    client = open();
  }

  function close() {
    clearTimeout(restartTimer);
    client.connection.off();
    client.close();
  }

  return { id, client: () => client, close };
}

function channelOf(client: PubSubClient) {
  return client.channels.get(roomChannel);
}

function publish(client: PubSubClient, name: string, data: unknown) {
  channelOf(client).publish(name, data).catch(ignoreError);
}

export function randomId(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(8));
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
}

function ignoreError() {}
