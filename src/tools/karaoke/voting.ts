/** `score` is null when the juror is in the room and has not voted yet. */
export type Ballot = { round: string; juror: string; score: number | null };

export type Voting = { receive: (ballot: Ballot) => void; cancel: () => void };

export const scores = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
export const votingTime = 20_000;

/** A vote from the last second needs time to arrive. */
const arrivalTime = 1000;

/** `onEnd` gets null when nobody voted. */
export function startVoting(round: string, onEnd: (average: string | null) => void): Voting {
  const votes = new Map<string, number | null>();
  let isOpen = true;
  const timer = setTimeout(end, votingTime + arrivalTime);

  function cancel() {
    isOpen = false;
    clearTimeout(timer);
  }

  function end() {
    cancel();
    onEnd(averageText(Array.from(votes.values()).filter((score) => score !== null)));
  }

  return {
    receive({ round: ballotRound, juror, score }) {
      if (!isOpen || ballotRound !== round || typeof votes.get(juror) === "number") return;

      votes.set(juror, score);
      if (!Array.from(votes.values()).includes(null)) end();
    },
    cancel,
  };
}

export function averageText(votes: number[]): string | null {
  if (votes.length === 0) return null;

  const sum = votes.reduce((total, score) => total + score, 0);
  // Not `toFixed` on the average itself: it rounds 8.35 down.
  return (Math.round((sum * 10) / votes.length) / 10).toFixed(1).replace(".", ",");
}

export function voteCall(round: string) {
  return { type: "vote-call", round };
}

export function parseVoteCall(data: unknown): string | null {
  const { type, round } = (data ?? {}) as Record<string, unknown>;
  return type === "vote-call" && typeof round === "string" ? round : null;
}

export function parseBallot(data: unknown): Ballot | null {
  const { type, round, juror, score } = (data ?? {}) as Record<string, unknown>;
  if (type !== "ballot" || typeof round !== "string" || typeof juror !== "string") return null;
  if (score !== null && !scores.includes(score as number)) return null;
  return { round, juror, score: score as number | null };
}
