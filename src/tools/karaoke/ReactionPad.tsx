import { useRef, useState } from "react";
import { focusRing } from "@/components/focusRing";
import { ConfettiIcon, FireworkIcon, LifebuoyIcon } from "@/components/icons";
import { textLinkClasses } from "@/components/textLinkClasses";
import type { RoomState } from "./openRoom";
import { canPress, cooldown, reactionTypes, type ReactionType } from "./reactions";
import { ScoreDialog } from "./ScoreDialog";
import { useJuryRoom } from "./useRoom";

const buttons = {
  confetes: {
    label: "Confetes",
    icon: ConfettiIcon,
    colorClasses: "from-raspberry to-grape text-white",
  },
  fogos: {
    label: "Fogos",
    icon: FireworkIcon,
    colorClasses: "from-lagoon to-ocean text-white",
  },
  socorro: {
    label: "Socorro",
    icon: LifebuoyIcon,
    colorClasses: "from-sun to-mango text-ink",
  },
};

const stateMessages: Record<RoomState, string> = {
  connecting: "Conectando...",
  connected: "",
  lost: "Sem conexão. Tentando de novo...",
};

type ReactionPadProps = { name: string; onClearName: () => void };

export function ReactionPad({ name, onClearName }: ReactionPadProps) {
  const { state, send, round, vote, closeVoting } = useJuryRoom();
  const lastPressesRef = useRef<Partial<Record<ReactionType, number>>>({});
  const [resting, setResting] = useState<ReactionType[]>([]);
  const isConnected = state === "connected";

  function press(type: ReactionType, now: number) {
    if (!isConnected || !canPress(lastPressesRef.current, type, now)) return;

    lastPressesRef.current[type] = now;
    send({ type, name });
    setResting((current) => [...current, type]);
    setTimeout(
      () => setResting((current) => current.filter((other) => other !== type)),
      cooldown,
    );
  }

  return (
    <>
      <div className="flex flex-wrap items-baseline justify-between gap-x-gap text-card-description">
        <p className="min-w-0 break-words font-semibold">Olá, {name}</p>
        <button type="button" onClick={onClearName} className={`text-mist ${textLinkClasses}`}>
          trocar nome
        </button>
      </div>
      <p role="status" className="min-h-[1.3em] text-card-description font-medium text-sun">
        {stateMessages[state]}
      </p>
      <div className="flex flex-1 flex-col gap-gap landscape:flex-row">
        {reactionTypes.map((type) => {
          const { label, icon: Icon, colorClasses } = buttons[type];
          const isResting = resting.includes(type);
          return (
            <button
              key={type}
              type="button"
              aria-disabled={!isConnected || isResting}
              onClick={(event) => {
                press(type, event.timeStamp);
                // Zero is the keyboard. After a touch, the focus ring would look like a chosen option.
                if (event.detail > 0) event.currentTarget.blur();
              }}
              className={`flex flex-1 select-none flex-wrap content-center items-center gap-gap rounded-card bg-gradient-to-br px-[10%] py-2 text-[length:min(theme(fontSize.card-name[0]),13vw)] font-semibold leading-tight aria-disabled:cursor-default landscape:flex-col landscape:flex-nowrap landscape:justify-center landscape:px-2 ${
                isConnected ? colorClasses : "from-night-light to-night-light text-mist"
              } ${isResting ? "scale-95 opacity-60" : ""} ${focusRing}`}
            >
              <Icon className="size-icon shrink-0" />
              {label}
            </button>
          );
        })}
      </div>
      {round !== null && (
        <ScoreDialog
          key={round}
          isConnected={isConnected}
          stateMessage={stateMessages[state]}
          onVote={(score) => {
            vote(round, score);
            closeVoting();
          }}
          onClose={closeVoting}
        />
      )}
    </>
  );
}
