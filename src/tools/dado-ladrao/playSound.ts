const START_LIMIT_MS = 1000;

/**
 * Gives the length in milliseconds when the sound starts, or null when it cannot play or starts too late.
 * Call it directly in the press handler: iOS allows sound only there.
 */
export async function playSound(audio: HTMLAudioElement): Promise<number | null> {
  audio.currentTime = 0;

  let limit: number | undefined;
  const tooLate = new Promise<boolean>((resolve) => {
    limit = window.setTimeout(() => resolve(false), START_LIMIT_MS);
  });
  const playing = audio.play().then(
    () => true,
    () => false,
  );
  const started = await Promise.race([playing, tooLate]);
  window.clearTimeout(limit);

  const ms = audio.duration * 1000;
  if (started && Number.isFinite(ms) && ms > 0) return ms;

  // Also cancels a start that is still pending.
  audio.pause();
  return null;
}
