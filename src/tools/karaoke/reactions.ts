export const reactionTypes = ["confetes", "fogos", "socorro"] as const;

export type ReactionType = (typeof reactionTypes)[number];
export type Reaction = { type: ReactionType; name: string };

export const maxNameLength = 20;
export const cooldown = 1000;

const maxAge = 5000;
const maxEffects = 32;

// Not `\p{C}`: in an old browser it also has the emoji that are newer than the browser.
const visibleCharacter = /[^\s\p{Cc}\p{Cf}\p{Cs}\p{M}\u115F\u1160\u2800\u3164\uFFA0]/u;

export function parseReaction(data: unknown): Reaction | null {
  const { type, name } = (data ?? {}) as Record<string, unknown>;
  const knownType = reactionTypes.find((known) => known === type);
  if (!knownType || typeof name !== "string") return null;

  const cleaned = cleanName(name);
  return cleaned ? { type: knownType, name: cleaned } : null;
}

/** Empty when the name has no visible character. */
export function cleanName(text: string): string {
  const name = Array.from(text.trim()).slice(0, maxNameLength).join("").trimEnd();
  return visibleCharacter.test(name) ? name : "";
}

export function isTooOld(sentAt: number, now: number): boolean {
  return now - sentAt > maxAge;
}

export function canPress(
  lastPresses: Partial<Record<ReactionType, number>>,
  type: ReactionType,
  now: number,
): boolean {
  const lastPress = lastPresses[type];
  return lastPress === undefined || now - lastPress >= cooldown;
}

export function hasRoomForEffect(runningCount: number): boolean {
  return runningCount < maxEffects;
}
