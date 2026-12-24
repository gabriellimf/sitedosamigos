import type { ToolIcon } from "@/tools/registry";

type IconProps = { className?: string };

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

export const toolIcons: Record<ToolIcon, React.ComponentType<IconProps>> = {
  "masked-die": MaskedDieIcon,
  hourglass: HourglassIcon,
};
