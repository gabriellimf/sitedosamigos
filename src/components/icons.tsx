import type { FaceIcon } from "@/tools/dado-ladrao/faces";
import type { ToolIcon } from "@/tools/registry";

type IconProps = { className?: string };

function LineIcon({ className, children }: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {children}
    </svg>
  );
}

export function ChevronLeftIcon({ className }: IconProps) {
  return (
    <LineIcon className={className}>
      <path d="M40 12 20 32l20 20" />
    </LineIcon>
  );
}

function ArrowLeftIcon({ className }: IconProps) {
  return (
    <LineIcon className={className}>
      <path fill="currentColor" d="M30 10 7 32l23 22V41h26V23H30Z" />
    </LineIcon>
  );
}

function ArrowRightIcon({ className }: IconProps) {
  return (
    <LineIcon className={className}>
      <path fill="currentColor" d="M34 10l23 22-23 22V41H8V23h26Z" />
    </LineIcon>
  );
}

function TwoPeopleIcon({ className }: IconProps) {
  return (
    <LineIcon className={className}>
      <path d="M18 11h28M39 4l7 7-7 7M25 4l-7 7 7 7" />
      <g fill="currentColor" stroke="none">
        <circle cx="16" cy="32" r="8" />
        <circle cx="48" cy="32" r="8" />
        <path d="M2 60v-4a14 14 0 0 1 28 0v4ZM34 60v-4a14 14 0 0 1 28 0v4Z" />
      </g>
    </LineIcon>
  );
}

function AnyPersonIcon({ className }: IconProps) {
  return (
    <LineIcon className={className}>
      <g fill="currentColor" stroke="none">
        <circle cx="24" cy="23" r="11" />
        <path d="M4 60v-3a20 20 0 0 1 40 0v3Z" />
        <circle cx="52" cy="35" r="4" />
      </g>
      <path d="M44 11a8 8 0 1 1 11 7.5c-2.5 1-3 2.5-3 5" />
    </LineIcon>
  );
}

function NoSwapIcon({ className }: IconProps) {
  return (
    <LineIcon className={className}>
      <circle cx="32" cy="32" r="27" />
      <path d="M13 13 51 51" />
      <path strokeWidth="5" d="M30 22h16M40 16l6 6-6 6M34 42H18M24 36l-6 6 6 6" />
    </LineIcon>
  );
}

function RollAgainIcon({ className }: IconProps) {
  return (
    <LineIcon className={className}>
      <path d="M55 32a23 23 0 1 1-7-16.5L55 22M55 7v15H40" />
      <g fill="currentColor" stroke="none">
        <circle cx="25" cy="25" r="4" />
        <circle cx="39" cy="39" r="4" />
        <circle cx="32" cy="32" r="4" />
      </g>
    </LineIcon>
  );
}

export const faceIcons: Record<FaceIcon, React.ComponentType<IconProps>> = {
  "arrow-left": ArrowLeftIcon,
  "two-people": TwoPeopleIcon,
  "any-person": AnyPersonIcon,
  "no-swap": NoSwapIcon,
  "arrow-right": ArrowRightIcon,
  "roll-again": RollAgainIcon,
};

function MaskedDieIcon({ className }: IconProps) {
  return (
    <svg viewBox="4 4 56 56" fill="currentColor" aria-hidden="true" className={className}>
      <g transform="rotate(-8 32 32)">
        <path
          fillRule="evenodd"
          d="M18 6h28a12 12 0 0 1 12 12v28a12 12 0 0 1-12 12H18A12 12 0 0 1 6 46V18A12 12 0 0 1 18 6Z
             M12 24c0-4 3-6 7-6h26c4 0 7 2 7 6 0 8-4 13-10 13-5 0-6-4-10-4s-5 4-10 4c-6 0-10-5-10-13Z
             M18.5 27a4 4 0 1 0 8 0 4 4 0 1 0-8 0Z
             M37.500 27a4 4 0 1 0 8 0 4 4 0 1 0-8 0Z
             M15 47a3.500 3.500 0 1 0 7 0 3.500 3.500 0 1 0-7 0Z
             M28.500 47a3.500 3.500 0 1 0 7 0 3.500 3.500 0 1 0-7 0Z
             M42 47a3.500 3.500 0 1 0 7 0 3.500 3.500 0 1 0-7 0Z"
        />
      </g>
    </svg>
  );
}

function HourglassIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="11 4 56 56"
      fill="none"
      stroke="currentColor"
      strokeWidth="5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M14 8h36M14 56h36M19 8v9c0 7 13 9 13 15s-13 8-13 15v9M45 8v9c0 7-13 9-13 15s13 8 13 15v9" />
      <path d="M28 50h8" />
    </svg>
  );
}

export function MicrophoneIcon({ className }: IconProps) {
  return (
    <svg viewBox="7 5 52 52" fill="currentColor" aria-hidden="true" className={className}>
      <g transform="rotate(42 32 32)">
        <path d="M19 15a13 13 0 0 1 26 0v5H19Z" />
        <path d="M20 25h24a12 12 0 0 1-4 7l-3 25a4 4 0 0 1-4 4h-2a4 4 0 0 1-4-4l-3-25a12 12 0 0 1-4-7Z" />
      </g>
    </svg>
  );
}

export function ConfettiIcon({ className }: IconProps) {
  return (
    <svg viewBox="4 4 56 56" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M19 25 39 45 11 57a3 3 0 0 1-4-4Z" />
      <circle cx="14" cy="13" r="4" />
      <circle cx="54" cy="47" r="4" />
      <circle cx="44" cy="21" r="4" />
      <path d="M25 6l7 2-2 7-7-2ZM51 7l6 5-5 6-6-5ZM47 33l7-2 2 7-7 2Z" />
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
        d="M29 25q7-3 5-10M40 35q3-6 9-5"
      />
    </svg>
  );
}

export function FireworkIcon({ className }: IconProps) {
  return (
    <LineIcon className={className}>
      <path d="M32 16V7M41 19l6-6M44 28h9M41 37l6 6M23 37l-6 6M20 28h-9M23 19l-6-6M32 40v17" />
      <g fill="currentColor" stroke="none">
        <circle cx="32" cy="28" r="5" />
        <circle cx="50" cy="55" r="3" />
        <circle cx="14" cy="55" r="3" />
      </g>
    </LineIcon>
  );
}

export function LifebuoyIcon({ className }: IconProps) {
  return (
    <LineIcon className={className}>
      <circle cx="32" cy="32" r="26" />
      <circle cx="32" cy="32" r="11" />
      <path d="M14 14l10 10M50 14 40 24M50 50 40 40M14 50l10-10" />
    </LineIcon>
  );
}

export function JuryIcon({ className }: IconProps) {
  return (
    <svg viewBox="13 4 56 56" fill="currentColor" aria-hidden="true" className={className}>
      <path
        fillRule="evenodd"
        d="M22 4h20a8 8 0 0 1 8 8v40a8 8 0 0 1-8 8H22a8 8 0 0 1-8-8V12a8 8 0 0 1 8-8Z
           M22 9a3 3 0 0 0-3 3v40a3 3 0 0 0 3 3h20a3 3 0 0 0 3-3V12a3 3 0 0 0-3-3Z"
      />
      <path d="M32 20l3.500 7.500 8 1-6 5.500 1.500 8-7-4-7 4 1.500-8-6-5.500 8-1Z" />
    </svg>
  );
}

export const toolIcons: Record<ToolIcon, React.ComponentType<IconProps>> = {
  "masked-die": MaskedDieIcon,
  hourglass: HourglassIcon,
  microphone: MicrophoneIcon,
};
