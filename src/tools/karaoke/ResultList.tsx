import Image from "next/image";
import { focusRing } from "@/components/focusRing";
import { nextResultIndex } from "./nextResultIndex";
import type { Song } from "./searchYouTube";

type ResultListProps = {
  songs: Song[];
  focusedSongId: string | null;
  onChoose: (song: Song) => void;
  onLeaveAbove: () => void;
};

export function ResultList({ songs, focusedSongId, onChoose, onLeaveAbove }: ResultListProps) {
  function moveFocus(event: React.KeyboardEvent<HTMLUListElement>) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;

    const buttons = Array.from(event.currentTarget.querySelectorAll("button"));
    const current = buttons.findIndex((button) => button === document.activeElement);
    const hasTwoColumns = buttons.some((button) => button.offsetLeft !== buttons[0].offsetLeft);
    const next = nextResultIndex(event.key, current, buttons.length, hasTwoColumns);
    if (next === null) return;

    event.preventDefault();
    if (next === "above") onLeaveAbove();
    else buttons[next].focus();
  }

  return (
    <ul
      onKeyDown={moveFocus}
      className="grid grid-cols-1 gap-x-gap gap-y-[1.4vh] md:grid-flow-col md:grid-cols-2 md:grid-rows-5"
    >
      {songs.map((song) => (
        <li key={song.id} className="min-w-0">
          <button
            type="button"
            autoFocus={song.id === focusedSongId}
            onClick={() => onChoose(song)}
            className={`flex h-full w-full items-center gap-[0.75em] overflow-hidden rounded-xl bg-night-light pr-[0.75em] text-left text-card-description leading-tight ${focusRing}`}
          >
            <Image
              src={song.thumbnail}
              alt=""
              width={320}
              height={180}
              unoptimized
              className="h-thumbnail-h w-thumbnail-w shrink-0 object-cover"
            />
            <span className="min-w-0 flex-1">
              <span className="line-clamp-2 break-words font-medium">{song.title}</span>
              <span className="block truncate text-mist">{song.channel}</span>
            </span>
          </button>
        </li>
      ))}
    </ul>
  );
}
