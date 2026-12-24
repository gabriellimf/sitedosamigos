"use client";

import { useEffect, useRef, useState } from "react";
import { focusRing } from "@/components/focusRing";
import { faceIcons } from "@/components/icons";
import { Confetti } from "./Confetti";
import { faces, type FaceId, type Rotation } from "./faces";
import { playSound } from "./playSound";
import { nextRotation, pickSound, rollFace, turnsFor } from "./roll";

const IDLE_TEXT = "Aperte para rodar";
const SILENT_SPIN_MS = 2500;
const SAFETY_MARGIN_MS = 1000;
/** Long enough to see the result go away, so a second roll of the same side is visible. */
const REDUCED_MOTION_MS = 200;

/** Shows the top and the right side of the cube, so it does not look like a flat square. */
const TILT = "rotateX(-16deg) rotateY(-20deg)";

const faceColors: Record<FaceId, string> = {
  left: "bg-raspberry text-white",
  two: "bg-sun text-ink",
  anyone: "bg-grape text-white",
  keep: "bg-night text-sun",
  right: "bg-mist text-ink",
  again: "bg-white text-raspberry",
};

/** The browser interpolates full turns only while every render has the same functions in the same order. */
function cubeTransform({ x, y }: Rotation) {
  return `${TILT} rotateX(${x}deg) rotateY(${y}deg)`;
}

/** The inverse of the rotation that shows the face, so the shown side and the result use the same data. */
function faceTransform({ x, y }: Rotation) {
  return `rotateY(${-y}deg) rotateX(${-x}deg) translateZ(calc(var(--cube) / 2))`;
}

export function Dice({ sounds }: { sounds: string[] }) {
  const [rotation, setRotation] = useState<Rotation>({ x: 0, y: 0 });
  const target = useRef(rotation);
  const [spinMs, setSpinMs] = useState(SILENT_SPIN_MS);
  const [faceIndex, setFaceIndex] = useState<number | null>(null);
  const [spinning, setSpinning] = useState(false);
  const mounted = useRef(false);
  const cubeRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const audioRefs = useRef<(HTMLAudioElement | null)[]>([]);
  const rollAudio = useRef<HTMLAudioElement | null>(null);
  const finishTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    mounted.current = true;
    buttonRef.current?.focus();
    return () => {
      mounted.current = false;
      window.clearTimeout(finishTimer.current);
      rollAudio.current?.pause();
    };
  }, []);

  async function roll() {
    // Safari does not focus a clicked button.
    buttonRef.current?.focus();
    if (spinning) return;

    const drawn = rollFace();
    setFaceIndex(drawn);
    setSpinning(true);

    const soundIndex = pickSound(sounds.length);
    const audio = soundIndex === null ? null : audioRefs.current[soundIndex];
    rollAudio.current = audio;
    const soundMs = audio && (await playSound(audio));
    if (!mounted.current) return;
    if (soundMs === null) rollAudio.current = null;

    const turnMs = soundMs ?? SILENT_SPIN_MS;
    target.current = nextRotation(rotation, drawn, turnsFor(turnMs));
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reducedMotion) {
      setSpinMs(turnMs);
      setRotation(target.current);
    }

    const silentReducedMotion = reducedMotion && soundMs === null;
    finishTimer.current = window.setTimeout(
      finish,
      silentReducedMotion ? REDUCED_MOTION_MS : turnMs + SAFETY_MARGIN_MS,
    );
  }

  /** Safari starts a sound late and can stall it for a moment, so the cube follows the clock of the sound. */
  function followSound(event: React.SyntheticEvent<HTMLAudioElement>) {
    const { duration, currentTime } = event.currentTarget;
    const soundLeftMs = (duration - currentTime) * 1000;
    const turn = cubeRef.current?.getAnimations()[0];
    if (!rollAudio.current || !turn || soundLeftMs <= 0) return;

    const turnLeftMs = spinMs - Number(turn.currentTime);
    if (turnLeftMs > 0) turn.updatePlaybackRate(turnLeftMs / soundLeftMs);
  }

  function handleSoundEnded() {
    if (rollAudio.current) finish();
  }

  function finish() {
    window.clearTimeout(finishTimer.current);
    rollAudio.current?.pause();
    rollAudio.current = null;
    cubeRef.current?.getAnimations()[0]?.finish();
    setRotation(target.current);
    setSpinning(false);
  }

  /** Remote controls repeat a held key, and each repeat would start a roll and remove the result. */
  function ignoreHeldEnter(event: React.KeyboardEvent) {
    if (event.repeat && event.key === "Enter") event.preventDefault();
  }

  function handleTransitionEnd(event: React.TransitionEvent) {
    if (rollAudio.current) return;
    if (event.target === event.currentTarget && event.propertyName === "transform") finish();
  }

  const settledText = faceIndex === null ? IDLE_TEXT : faces[faceIndex].text;

  return (
    <div className="flex w-full flex-1 flex-col items-center justify-evenly gap-gap [--cube:theme(spacing.cube)] short:flex-row short:[--cube:theme(spacing.cube-short)]">
      <div
        aria-hidden="true"
        className="relative flex size-[calc(var(--cube)*1.4)] shrink-0 items-center justify-center [perspective:calc(var(--cube)*6)]"
      >
        <Confetti />
        <div
          ref={cubeRef}
          className="relative size-[var(--cube)] ease-[cubic-bezier(0.25,0.6,0.4,1)] transition-transform [transform-style:preserve-3d] motion-reduce:transition-none"
          style={{ transform: cubeTransform(rotation), transitionDuration: `${spinMs}ms` }}
          onTransitionEnd={handleTransitionEnd}
        >
          {faces.map((face) => {
            const Icon = faceIcons[face.icon];
            return (
              <div
                key={face.id}
                className="absolute left-0 top-0 size-full bg-white p-[calc(var(--cube)*0.02)] [backface-visibility:hidden]"
                style={{ transform: faceTransform(face.rotation) }}
              >
                <div
                  className={`flex size-full flex-col items-center justify-center gap-[calc(var(--cube)*0.05)] rounded-[calc(var(--cube)*0.1)] text-center text-[length:calc(var(--cube)*0.115)] font-semibold leading-tight ${faceColors[face.id]}`}
                >
                  <Icon className="size-[calc(var(--cube)*0.46)]" />
                  <span className="max-w-[calc(var(--cube)*0.88)]">{face.text}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="relative flex w-full flex-col items-center gap-gap short:w-auto short:flex-1">
        <div className="grid w-full items-center text-balance text-center text-result font-bold">
          <p aria-live="polite" className="[grid-area:1/1]">
            {spinning ? "" : settledText}
          </p>
          {faces.map((face) => (
            <span key={face.id} aria-hidden="true" className="invisible [grid-area:1/1]">
              {face.text}
            </span>
          ))}
        </div>
        <button
          ref={buttonRef}
          type="button"
          aria-disabled={spinning}
          onClick={roll}
          onKeyDown={ignoreHeldEnter}
          className={`touch-manipulation rounded-card bg-gradient-to-br from-raspberry to-grape px-[1.6em] py-[0.6em] text-action font-semibold aria-disabled:cursor-default aria-disabled:from-night-light aria-disabled:to-night-light aria-disabled:text-mist ${focusRing}`}
        >
          Rodar dado
        </button>
      </div>

      {sounds.map((sound, index) => (
        <audio
          key={sound}
          ref={(element) => {
            audioRefs.current[index] = element;
          }}
          src={sound}
          preload="auto"
          className="hidden"
          onTimeUpdate={followSound}
          onEnded={handleSoundEnded}
        />
      ))}
    </div>
  );
}
