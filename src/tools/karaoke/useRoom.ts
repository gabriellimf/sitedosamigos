import { useCallback, useEffect, useEffectEvent, useRef, useState } from "react";
import { openJury, openStage, type Jury, type RoomState } from "./openRoom";
import type { Reaction } from "./reactions";

export function useStageRoom(onReaction: (reaction: Reaction) => void) {
  const handleReaction = useEffectEvent(onReaction);

  useEffect(() => openStage((reaction) => handleReaction(reaction)), []);
}

export function useJuryRoom() {
  const [state, setState] = useState<RoomState>("connecting");
  const juryRef = useRef<Jury | null>(null);

  useEffect(() => {
    const jury = openJury(setState);
    juryRef.current = jury;
    return jury.close;
  }, []);

  const send = useCallback((reaction: Reaction) => juryRef.current?.send(reaction), []);
  return { state, send };
}
