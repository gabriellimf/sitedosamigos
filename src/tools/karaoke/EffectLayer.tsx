import { memo, useEffect, useImperativeHandle, useRef, useState } from "react";
import { createEffect, type EffectArea, type StageEffect } from "./createEffect";
import { EffectView, ReactionPhoto } from "./EffectView";
import { hasRoomForEffect, type ReactionType } from "./reactions";

export type EffectLayerHandle = { show: (type: ReactionType) => void };

type EffectLayerProps = {
  ref: React.Ref<EffectLayerHandle>;
  photos: string[];
  playerRef: React.RefObject<HTMLElement | null>;
  isSongView: boolean;
};

/** Loads all photos when the stage opens, so the first "socorro" is not late. */
const LoadedPhotos = memo(function LoadedPhotos({ photos }: { photos: string[] }) {
  return (
    <div className="hidden">
      {photos.map((src) => (
        <ReactionPhoto key={src} src={src} />
      ))}
    </div>
  );
});

/** The YouTube terms allow nothing in front of the player, so this layer is below all of the stage. */
export function EffectLayer({ ref, photos, playerRef, isSongView }: EffectLayerProps) {
  const [effects, setEffects] = useState<StageEffect[]>([]);
  const runningRef = useRef<StageEffect[]>([]);
  const nextIdRef = useRef(0);
  const areaRef = useRef<EffectArea | null>(null);

  // Not at each reaction: with many effects on the page, a layout read is slow on a TV.
  useEffect(() => {
    function measure() {
      if (!playerRef.current) return;
      const { clientWidth: width, clientHeight: height } = document.documentElement;
      const player = playerRef.current.getBoundingClientRect();
      areaRef.current = { width, height, player, isSongView };
    }

    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [playerRef, isSongView]);

  function update(running: StageEffect[]) {
    runningRef.current = running;
    setEffects(running);
  }

  function show(type: ReactionType) {
    if (!areaRef.current || !hasRoomForEffect(runningRef.current.length)) return;

    const id = nextIdRef.current;
    nextIdRef.current += 1;
    const effect = createEffect({
      id,
      type,
      running: runningRef.current,
      photos,
      area: areaRef.current,
      now: performance.now(),
    });
    update([...runningRef.current, effect]);
    setTimeout(
      () => update(runningRef.current.filter((other) => other.id !== id)),
      effect.lifetime,
    );
  }

  useImperativeHandle(ref, () => ({ show }));

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed bottom-0 left-0 right-0 top-0 -z-10 overflow-hidden"
    >
      <LoadedPhotos photos={photos} />
      {effects.map((effect) => (
        <EffectView key={effect.id} effect={effect} />
      ))}
    </div>
  );
}
