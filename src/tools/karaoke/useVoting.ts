import { useEffect, useRef, useState } from "react";
import { randomId } from "./openRoom";
import type { Reaction } from "./reactions";
import { useStageRoom } from "./useRoom";
import { startVoting, type Voting } from "./voting";

/** The average is null when nobody voted. */
export type VotingState = "open" | { average: string | null };

export function useVoting(onReaction: (reaction: Reaction) => void) {
  const votingRef = useRef<Voting | null>(null);
  /** Null when there is no voting to show. */
  const [voting, setVoting] = useState<VotingState | null>(null);
  const callVote = useStageRoom(onReaction, (ballot) => votingRef.current?.receive(ballot));

  useEffect(() => () => votingRef.current?.cancel(), []);

  function start() {
    votingRef.current?.cancel();
    const round = randomId();
    votingRef.current = startVoting(round, (average) => setVoting({ average }));
    setVoting("open");
    callVote(round);
  }

  function close() {
    votingRef.current?.cancel();
    setVoting(null);
  }

  return { voting, start, close };
}
