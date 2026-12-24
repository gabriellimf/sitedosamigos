import { faces, type Rotation } from "./faces";

const FULL_TURN = 360;
const MINIMUM_TURNS = 2;
const MS_PER_TURN = 1250;

export function rollFace(rng: () => number = Math.random): number {
  return Math.floor(rng() * faces.length);
}

export function pickSound(count: number, rng: () => number = Math.random): number | null {
  return count === 0 ? null : Math.floor(rng() * count);
}

/** A longer spin has more turns, so the cube keeps about the same speed. */
export function turnsFor(ms: number): number {
  return Math.max(MINIMUM_TURNS, Math.round(ms / MS_PER_TURN));
}

/** Both axes always turn forward, so the transform changes also when the same side comes twice. */
export function nextRotation(current: Rotation, faceIndex: number, turns: number): Rotation {
  const target = faces[faceIndex].rotation;
  return {
    x: nextAngle(current.x, target.x, turns),
    y: nextAngle(current.y, target.y, turns),
  };
}

function nextAngle(current: number, target: number, turns: number): number {
  const minimum = current + turns * FULL_TURN;
  const missing = (((target - minimum) % FULL_TURN) + FULL_TURN) % FULL_TURN;
  return minimum + missing;
}
