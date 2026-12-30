"use client";

import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import { EffectLayer, type EffectLayerHandle } from "./EffectLayer";
import {
  invalidLinkMessage,
  noResultsMessage,
  playerErrorMessage,
  playerNotLoadedMessage,
  searchErrorMessages,
} from "./messages";
import { parseVideoId } from "./parseVideoId";
import { requestSongs } from "./requestSongs";
import { SearchView, type FocusTarget } from "./SearchView";
import type { Song } from "./searchYouTube";
import { SongView, type Playback } from "./SongView";
import { useVoting } from "./useVoting";
import { useYouTubePlayer } from "./useYouTubePlayer";
import { VotingView } from "./VotingView";

function ignoreHeldEnter(event: React.KeyboardEvent) {
  if (event.key === "Enter" && event.repeat) event.preventDefault();
}

export function KaraokeStage({ reactionPhotos }: { reactionPhotos: string[] }) {
  const [text, setText] = useState("");
  const [link, setLink] = useState("");
  const [songs, setSongs] = useState<Song[]>([]);
  const [message, setMessage] = useState<string | null>(null);
  const [pendingQuery, setPendingQuery] = useState<string | null>(null);
  const [focusTarget, setFocusTarget] = useState<FocusTarget | null>("search-field");
  /** Null shows the search view. */
  const [playback, setPlayback] = useState<Playback | null>(null);
  const latestSearchRef = useRef(0);
  const effectsRef = useRef<EffectLayerHandle>(null);
  const { voting, start: startVoting, close: closeVoting } = useVoting(({ type }) =>
    effectsRef.current?.show(type),
  );

  const { hostRef, load, stop, pause, resume } = useYouTubePlayer({
    onPlaying: () => setPlayback("playing"),
    onPaused: () => setPlayback((current) => (current === "blocked" ? current : "paused")),
    onBlocked: () => setPlayback("blocked"),
    onEnded() {
      setText("");
      setLink("");
      setSongs([]);
      setFocusTarget("search-field");
      showSearch(null);
      startVoting();
    },
    onError: (code) => showSearch(playerErrorMessage(code)),
    onLoadFailure: () => showSearch(playerNotLoadedMessage),
  });

  function showSearch(newMessage: string | null) {
    stop();
    setMessage(newMessage);
    setPlayback(null);
  }

  function play(videoId: string, returnTo: FocusTarget) {
    load(videoId);
    latestSearchRef.current += 1;
    setPendingQuery(null);
    setMessage(null);
    setFocusTarget(returnTo);
    setPlayback("playing");
  }

  function playLink() {
    const videoId = parseVideoId(link);
    if (videoId) play(videoId, "link-field");
    else setMessage(invalidLinkMessage);
  }

  async function search(): Promise<boolean> {
    const query = text.trim();
    if (query === pendingQuery) return false;

    latestSearchRef.current += 1;
    const thisSearch = latestSearchRef.current;
    setPendingQuery(query);
    setSongs([]);
    setMessage(null);
    setFocusTarget(null);

    const outcome = await requestSongs(query);
    if (thisSearch !== latestSearchRef.current) return false;

    // The caller moves the focus to the first result, so the results must be on the page.
    flushSync(() => {
      setPendingQuery(null);
      if ("error" in outcome) {
        setMessage(searchErrorMessages[outcome.error]);
      } else {
        setSongs(outcome.results);
        if (outcome.results.length === 0) setMessage(noResultsMessage);
      }
    });
    return true;
  }

  const isSongView = playback !== null;

  return (
    <main
      onKeyDown={ignoreHeldEnter}
      className="relative isolate flex min-h-screen flex-col items-center gap-gap py-safe-y supports-[min-height:100dvh]:min-h-dvh"
    >
      <EffectLayer
        ref={effectsRef}
        photos={reactionPhotos}
        playerRef={hostRef}
        isSongView={isSongView}
      />
      {voting !== null && <VotingView voting={voting} onClose={closeVoting} />}
      {!isSongView && voting === null && (
        <SearchView
          text={text}
          link={link}
          songs={songs}
          message={message}
          isSearching={pendingQuery !== null}
          isRepeatedSearch={pendingQuery !== null && pendingQuery === text.trim()}
          focusTarget={focusTarget}
          onTextChange={setText}
          onLinkChange={setLink}
          onSearch={search}
          onPlayLink={playLink}
          onChooseSong={(song) => play(song.id, { songId: song.id })}
        />
      )}
      <div
        ref={hostRef}
        className={`h-player-stacked min-h-[200px] w-full min-w-[200px] bg-black landscape:h-player-h landscape:w-player-w ${
          isSongView ? "" : "invisible absolute top-safe-y"
        }`}
      />
      {isSongView && (
        <SongView
          playback={playback}
          onPause={pause}
          onResume={resume}
          onLeave={() => showSearch(null)}
        />
      )}
    </main>
  );
}
