import { useEffect, useRef } from "react";
import { buttonClasses } from "./buttonClasses";
import { JuryInvite } from "./JuryInvite";

export type Playback = "playing" | "paused" | "blocked";

type SongViewProps = {
  playback: Playback;
  onPause: () => void;
  onResume: () => void;
  onLeave: () => void;
};

export function SongView({ playback, onPause, onResume, onLeave }: SongViewProps) {
  const mainButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    /** The page gets no keys while the focus is inside the player, and not every way in sends an event. */
    const timer = window.setInterval(() => {
      if (document.activeElement?.tagName === "IFRAME") mainButtonRef.current?.focus();
    }, 200);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="mt-auto flex w-full flex-wrap items-center justify-between gap-gap px-safe-x">
      <div className="flex flex-wrap items-center gap-gap text-card-description">
        {playback === "blocked" ? (
          <button
            key="start"
            ref={mainButtonRef}
            type="button"
            autoFocus
            onClick={onResume}
            className={`text-action ${buttonClasses}`}
          >
            Tocar
          </button>
        ) : (
          <button
            key="toggle"
            ref={mainButtonRef}
            type="button"
            autoFocus
            onClick={playback === "paused" ? onResume : onPause}
            className={buttonClasses}
          >
            {playback === "paused" ? "Continuar" : "Pausar"}
          </button>
        )}
        <button type="button" onClick={onLeave} className={buttonClasses}>
          Voltar
        </button>
      </div>
      <div className="text-footnote text-mist">
        <JuryInvite />
      </div>
    </div>
  );
}
