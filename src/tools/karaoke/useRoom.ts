import { useCallback, useEffect, useEffectEvent, useRef, useState } from "react";
import { openJury, openStage, type Jury, type RoomState, type Stage } from "./openRoom";
import type { Reaction } from "./reactions";
import type { Ballot } from "./voting";

export function useStageRoom(
  onReaction: (reaction: Reaction) => void,
  onBallot: (ballot: Ballot) => void,
) {
  const stageRef = useRef<Stage | null>(null);
  const handleReaction = useEffectEvent(onReaction);
  const handleBallot = useEffectEvent(onBallot);

  useEffect(() => {
    const stage = openStage(
      (reaction) => handleReaction(reaction),
      (ballot) => handleBallot(ballot),
    );
    stageRef.current = stage;
    return stage.close;
  }, []);

  return useCallback((round: string) => stageRef.current?.callVote(round), []);
}

export function useJuryRoom() {
  const [state, setState] = useState<RoomState>("connecting");
  /** Null when there is no voting. */
  const [round, setRound] = useState<string | null>(null);
  const juryRef = useRef<Jury | null>(null);

  useEffect(() => {
    const jury = openJury(setState, setRound);
    juryRef.current = jury;
    return jury.close;
  }, []);

  const send = useCallback((reaction: Reaction) => juryRef.current?.send(reaction), []);
  const vote = useCallback(
    (votedRound: string, score: number) => juryRef.current?.vote(votedRound, score),
    [],
  );
  const closeVoting = useCallback(() => setRound(null), []);
  return { state, send, round, vote, closeVoting };
}
