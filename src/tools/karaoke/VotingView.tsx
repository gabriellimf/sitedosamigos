import { buttonClasses } from "./buttonClasses";
import { solidTextClasses } from "./solidTextClasses";
import type { VotingState } from "./useVoting";

type VotingViewProps = { voting: VotingState; onClose: () => void };

export function VotingView({ voting, onClose }: VotingViewProps) {
  return (
    <div className="flex w-full flex-1 flex-col items-center justify-center gap-gap px-safe-x text-center">
      <div role="status">
        {voting === "open" ? (
          <p className="text-result font-semibold">
            <span className={solidTextClasses}>Os jurados estão avaliando...</span>
          </p>
        ) : voting.average === null ? (
          <p className="text-result font-semibold">
            <span className={solidTextClasses}>Sem avaliações</span>
          </p>
        ) : (
          <div className={solidTextClasses}>
            <p className="text-subtitle text-mist">Média dos jurados</p>
            <p className="text-[length:calc(theme(fontSize.result[0])*2)] font-semibold leading-tight text-sun">
              {voting.average}
            </p>
          </div>
        )}
      </div>
      <button type="button" autoFocus onClick={onClose} className={`text-action ${buttonClasses}`}>
        Escolher outra música
      </button>
    </div>
  );
}
