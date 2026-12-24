import { useRef } from "react";
import { focusRing } from "@/components/focusRing";
import { ToolHeader } from "@/components/ToolHeader";
import { buttonClasses } from "./buttonClasses";
import { JuryInvite } from "./JuryInvite";
import { ResultList } from "./ResultList";
import type { Song } from "./searchYouTube";
import { solidTextClasses } from "./solidTextClasses";

export type FocusTarget = "search-field" | "link-field" | { songId: string };

type SearchViewProps = {
  text: string;
  link: string;
  songs: Song[];
  message: string | null;
  isSearching: boolean;
  isRepeatedSearch: boolean;
  focusTarget: FocusTarget | null;
  onTextChange: (text: string) => void;
  onLinkChange: (link: string) => void;
  onSearch: () => Promise<boolean>;
  onPlayLink: () => void;
  onChooseSong: (song: Song) => void;
};

const formClasses = "flex flex-wrap items-center gap-x-gap gap-y-2 md:flex-nowrap";
const labelClasses = "w-full shrink-0 md:w-[14em]";
const inputClasses = `min-w-0 flex-1 rounded-2xl border-2 border-mist bg-night px-[0.75em] py-[0.3em] ${focusRing}`;
const submitClasses = `w-[6em] shrink-0 ${buttonClasses}`;

export function SearchView({
  text,
  link,
  songs,
  message,
  isSearching,
  isRepeatedSearch,
  focusTarget,
  onTextChange,
  onLinkChange,
  onSearch,
  onPlayLink,
  onChooseSong,
}: SearchViewProps) {
  const searchFormRef = useRef<HTMLFormElement>(null);
  const playLinkRef = useRef<HTMLButtonElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  async function submitSearch(event: React.FormEvent) {
    event.preventDefault();
    if (!text.trim()) return;

    const isAnswerUsed = await onSearch();
    if (isAnswerUsed && searchFormRef.current?.contains(document.activeElement)) {
      resultsRef.current?.querySelector("button")?.focus();
    }
  }

  function submitLink(event: React.FormEvent) {
    event.preventDefault();
    if (link.trim()) onPlayLink();
  }

  return (
    <div className="flex w-full flex-1 flex-col gap-[2vh] px-safe-x">
      <ToolHeader title="Vou cantar" backHref="/karaoke" backLabel="Karaoke" />

      <div className="flex flex-col gap-[1.6vh] text-card-description">
        <form ref={searchFormRef} onSubmit={submitSearch} className={formClasses}>
          <label htmlFor="song-search" className={labelClasses}>
            <span className={solidTextClasses}>Busque uma música</span>
          </label>
          <input
            id="song-search"
            type="text"
            maxLength={100}
            autoComplete="off"
            enterKeyHint="search"
            autoFocus={focusTarget === "search-field"}
            value={text}
            onChange={(event) => onTextChange(event.target.value)}
            className={inputClasses}
          />
          <button type="submit" aria-disabled={isRepeatedSearch} className={submitClasses}>
            Buscar
          </button>
        </form>
        <form onSubmit={submitLink} className={formClasses}>
          <label htmlFor="video-link" className={labelClasses}>
            <span className={solidTextClasses}>Ou cole um link do YouTube</span>
          </label>
          <input
            id="video-link"
            type="text"
            autoComplete="off"
            enterKeyHint="go"
            autoFocus={focusTarget === "link-field"}
            value={link}
            onChange={(event) => onLinkChange(event.target.value)}
            className={inputClasses}
          />
          <button ref={playLinkRef} type="submit" className={submitClasses}>
            Tocar
          </button>
        </form>
      </div>

      <div className="min-h-[1.3em] text-card-description font-medium">
        <p role="alert" className="text-sun">
          {message && <span className={solidTextClasses}>{message}</span>}
        </p>
        <p role="status">{isSearching && "Buscando..."}</p>
      </div>

      <div ref={resultsRef}>
        {songs.length > 0 && (
          <ResultList
            songs={songs}
            focusedSongId={
              focusTarget && typeof focusTarget === "object" ? focusTarget.songId : null
            }
            onChoose={onChooseSong}
            onLeaveAbove={() => playLinkRef.current?.focus()}
          />
        )}
      </div>

      <footer className="mt-auto flex flex-wrap justify-between gap-x-gap text-footnote text-mist">
        <JuryInvite />
        {songs.length > 0 && (
          <p>
            <span className={solidTextClasses}>Resultados do YouTube</span>
          </p>
        )}
      </footer>
    </div>
  );
}
