/** Spreads past the left and right edges of the parent. A short screen has text there, so it gets only the glow. */
export function Confetti() {
  return (
    <div className="pointer-events-none absolute left-[-50%] top-0 h-full w-[200%] bg-spotlight">
      <svg viewBox="0 0 200 100" className="size-full short:hidden">
        <g className="fill-sun">
          <rect x="22" y="20" width="7" height="3" rx="1" transform="rotate(35 25 21)" />
          <rect x="167" y="62" width="7" height="3" rx="1" transform="rotate(-40 170 63)" />
          <circle cx="44" cy="80" r="2" />
          <circle cx="158" cy="14" r="2" />
        </g>
        <g className="fill-raspberry">
          <rect x="36" y="48" width="7" height="3" rx="1" transform="rotate(-25 39 49)" />
          <rect x="176" y="28" width="7" height="3" rx="1" transform="rotate(20 179 29)" />
          <circle cx="14" cy="62" r="2" />
        </g>
        <g className="fill-mist">
          <rect x="152" y="84" width="6" height="3" rx="1" transform="rotate(50 155 85)" />
          <rect x="46" y="8" width="6" height="3" rx="1" transform="rotate(-50 49 9)" />
          <circle cx="188" cy="52" r="2" />
        </g>
        <g className="fill-grape">
          <circle cx="30" cy="68" r="2.5" />
          <circle cx="162" cy="42" r="2.5" />
        </g>
      </svg>
    </div>
  );
}
