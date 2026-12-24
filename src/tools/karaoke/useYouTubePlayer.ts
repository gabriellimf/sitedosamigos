import { useEffect, useEffectEvent, useRef, useState } from "react";
import { forgetYouTubeApi, loadYouTubeApi, type YouTubePlayer } from "./loadYouTubeApi";

const ended = 0;
const playing = 1;
const paused = 2;

const readyLimit = 20_000;

type PlayerHandlers = {
  onPlaying: () => void;
  onPaused: () => void;
  onEnded: () => void;
  onBlocked: () => void;
  onError: (code: number) => void;
  onLoadFailure: () => void;
};

export function useYouTubePlayer(handlers: PlayerHandlers) {
  const hostRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<YouTubePlayer | null>(null);
  const waitingVideoRef = useRef<string | null>(null);
  const loadFailedRef = useRef(false);
  /** The player still sends events after `stopVideo`, and they can include "ended". */
  const videoRef = useRef<"none" | "loading" | "started">("none");
  const [attempt, setAttempt] = useState(0);

  const handleState = useEffectEvent((state: number) => {
    if (videoRef.current === "none") return;
    if (state === playing) {
      videoRef.current = "started";
      handlers.onPlaying();
    }
    if (state === paused) handlers.onPaused();
    if (state === ended && videoRef.current === "started") handlers.onEnded();
  });

  const handleError = useEffectEvent((code: number) => {
    if (videoRef.current !== "none") handlers.onError(code);
  });

  const handleBlocked = useEffectEvent(() => {
    if (videoRef.current !== "none") handlers.onBlocked();
  });

  const handleLoadFailure = useEffectEvent(() => {
    loadFailedRef.current = true;
    handlers.onLoadFailure();
  });

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let closed = false;
    let player: YouTubePlayer | null = null;

    const close = () => {
      closed = true;
      window.clearTimeout(readyTimer);
      playerRef.current = null;
      player?.destroy();
      player = null;
      host.textContent = "";
    };

    const giveUp = () => {
      if (closed) return;
      close();
      forgetYouTubeApi();
      handleLoadFailure();
    };

    const readyTimer = window.setTimeout(giveUp, readyLimit);

    loadYouTubeApi().then(
      (api) => {
        if (closed) return;
        const mount = document.createElement("div");
        host.appendChild(mount);
        const created = new api.Player(mount, {
          // Not in the API reference. The standard host calls DoubleClick before the guest plays a video.
          host: "https://www.youtube-nocookie.com",
          width: "100%",
          height: "100%",
          playerVars: { fs: 0, playsinline: 1, rel: 0, origin: window.location.origin },
          events: {
            onReady() {
              if (closed) return;
              window.clearTimeout(readyTimer);
              playerRef.current = created;
              if (waitingVideoRef.current) created.loadVideoById(waitingVideoRef.current);
              waitingVideoRef.current = null;
            },
            onStateChange: (event) => handleState(event.data),
            onError: (event) => handleError(event.data),
            onAutoplayBlocked: () => handleBlocked(),
          },
        });
        player = created;
      },
      giveUp,
    );

    return close;
  }, [attempt]);

  function load(videoId: string) {
    videoRef.current = "loading";
    if (playerRef.current) {
      playerRef.current.loadVideoById(videoId);
      return;
    }
    waitingVideoRef.current = videoId;
    if (loadFailedRef.current) {
      loadFailedRef.current = false;
      setAttempt((previous) => previous + 1);
    }
  }

  /** Before the first "playing" event, `pauseVideo` cancels the start and sends no "paused" event. */
  function pause() {
    if (videoRef.current === "started") playerRef.current?.pauseVideo();
  }

  function stop() {
    videoRef.current = "none";
    waitingVideoRef.current = null;
    playerRef.current?.stopVideo();
  }

  return {
    hostRef,
    load,
    stop,
    pause,
    resume: () => playerRef.current?.playVideo(),
  };
}
