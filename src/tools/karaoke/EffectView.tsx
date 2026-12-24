import Image from "next/image";
import { memo } from "react";
import { LifebuoyIcon } from "@/components/icons";
import type { ConfettiSheet, FireworkBurst, RisingPhoto, StageEffect } from "./createEffect";

const burstClasses: Record<FireworkBurst["color"], string> = {
  sun: "bg-firework-sun",
  mint: "bg-firework-mint",
  mango: "bg-firework-mango",
  blossom: "bg-firework-blossom",
};

// On the image and not on the moving box: a rounded clip around a moving child is slow on a TV.
const photoClasses = "size-full rounded-card border-4 border-white bg-grape";

export const EffectView = memo(function EffectView({ effect }: { effect: StageEffect }) {
  return (
    <>
      {effect.type === "confetes" &&
        effect.sheets.map((sheet, index) => <Confetti key={index} {...sheet} />)}
      {effect.type === "fogos" &&
        effect.bursts.map((burst, index) => <Firework key={index} {...burst} />)}
      {effect.type === "socorro" && <Photo {...effect.photo} />}
    </>
  );
});

function Confetti({ left, top, drift, spin }: ConfettiSheet) {
  return (
    <div
      className="absolute m-[calc(theme(spacing.confetti)/-2)] size-confetti bg-confetti motion-safe:animate-confetti"
      style={variables({ left, top }, { "--drift": `${drift}px`, "--spin": `${spin}deg` })}
    />
  );
}

function Firework({ left, top, delay, color }: FireworkBurst) {
  return (
    <div
      className={`absolute m-[calc(theme(spacing.firework)/-2)] size-firework motion-safe:animate-firework ${burstClasses[color]}`}
      style={{ left, top, animationDelay: `${delay}ms` }}
    />
  );
}

function Photo({ left, width, tilt, src, wait, areaTop, rise, stillRise }: RisingPhoto) {
  return (
    <div className="absolute bottom-0 left-0 right-0 z-10 overflow-hidden" style={{ top: areaTop }}>
      <div
        className="absolute top-full translate-y-[var(--still-rise)] rotate-[var(--tilt)] motion-safe:animate-rise"
        style={variables(
          { left, width, height: width, animationDelay: `${wait}ms` },
          { "--rise": `${rise}px`, "--still-rise": `${stillRise}px`, "--tilt": `${tilt}deg` },
        )}
      >
        {src ? <ReactionPhoto src={src} /> : <LifebuoyIcon className={`p-[12%] ${photoClasses}`} />}
      </div>
    </div>
  );
}

/** The fixed width keeps a large photo from a phone small for the TV. */
export function ReactionPhoto({ src }: { src: string }) {
  return (
    <Image
      src={src}
      alt=""
      width={256}
      height={256}
      loading="eager"
      className={`object-cover ${photoClasses}`}
    />
  );
}

function variables(style: React.CSSProperties, values: Record<`--${string}`, string>) {
  return { ...style, ...values } as React.CSSProperties;
}
