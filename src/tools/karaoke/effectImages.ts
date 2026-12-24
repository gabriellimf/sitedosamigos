/**
 * Images of the effects, for `backgroundImage` in `tailwind.config.ts`.
 * As images and not as SVG in the page, because on a TV each element of an effect costs time.
 */
export function confettiImage(colors: string[]): string {
  const count = 54;
  const pieces = Array.from({ length: count }, (_, index) => {
    const center = pointAt(index * 137.5, 46 * ((index + 0.5) / count) ** 0.7);
    const height = index % 3 === 0 ? 2.8 : 6.8;
    const place = `translate(${center}) rotate(${(index * 71) % 360})`;
    const color = colors[index % colors.length];
    return `<path transform="${place}" fill="${color}" d="M-2.4 ${-height / 2}h4.8v${height}h-4.8z"/>`;
  });
  return svgImage(pieces.join(""));
}

export function fireworkImage(color: string): string {
  const outer = `<g stroke="${color}">${rays(0, 18, 34, 2.2)}${rays(0, 43, 43, 4.6)}</g>`;
  const inner = `<g stroke="#fff">${rays(15, 10, 22, 1.8)}${rays(15, 30, 30, 3)}</g>`;
  return svgImage(`<g stroke-linecap="round">${outer}${inner}</g>`);
}

/** Twelve lines away from the center. A line with no length shows as a dot. */
function rays(firstAngle: number, from: number, to: number, width: number): string {
  const lines = Array.from({ length: 12 }, (_, ray) => {
    const angle = firstAngle + ray * 30;
    return `M${pointAt(angle, from)}L${pointAt(angle, to)}`;
  });
  return `<path stroke-width="${width}" d="${lines.join("")}"/>`;
}

function pointAt(angle: number, distance: number): string {
  const radians = (angle * Math.PI) / 180;
  return [Math.cos(radians), Math.sin(radians)]
    .map((share) => (share * distance).toFixed(1))
    .join(" ");
}

function svgImage(content: string): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-50 -50 100 100">${content}</svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}
