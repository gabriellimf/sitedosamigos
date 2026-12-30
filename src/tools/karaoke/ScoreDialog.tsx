import { useEffect, useEffectEvent, useRef } from "react";
import { buttonClasses } from "./buttonClasses";
import { scores, votingTime } from "./voting";

/** The dialog opens while the jurors still tap reactions, and such a tap must not vote. */
const restTime = 500;

type ScoreDialogProps = {
  isConnected: boolean;
  stateMessage: string;
  onVote: (score: number) => void;
  onClose: () => void;
};

export function ScoreDialog({ isConnected, stateMessage, onVote, onClose }: ScoreDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const openedAtRef = useRef(0);
  const handleTimeout = useEffectEvent(onClose);

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog?.showModal();
    // The browser puts the focus on the first score, and that looks like a chosen one.
    titleRef.current?.focus();
    openedAtRef.current = performance.now();
    const timer = setTimeout(() => handleTimeout(), votingTime);

    return () => {
      clearTimeout(timer);
      dialog?.close();
    };
  }, []);

  function vote(score: number, now: number) {
    if (!isConnected || now - openedAtRef.current < restTime) return;
    onVote(score);
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="score-title"
      onKeyDown={(event) => {
        if (event.key === "Escape") event.preventDefault();
      }}
      onCancel={(event) => event.preventDefault()}
      className="m-auto w-[min(92vw,30em)] rounded-card bg-night p-card-padding text-center text-action text-white backdrop:bg-ink/80"
    >
      <h2 ref={titleRef} id="score-title" tabIndex={-1} className="font-semibold outline-none">
        Avalie essa performance
      </h2>
      <p role="status" className="min-h-[1.3em] text-card-description font-medium text-sun">
        {stateMessage}
      </p>
      <div className="flex flex-wrap justify-center gap-[0.6em]">
        {scores.map((score) => (
          <button
            key={score}
            type="button"
            aria-disabled={!isConnected}
            onClick={(event) => vote(score, event.timeStamp)}
            className={`w-[3.4em] !px-0 ${buttonClasses}`}
          >
            {score}
          </button>
        ))}
      </div>
    </dialog>
  );
}
