/** The last 15% of the pinned journey holds the completed drink. */
export function matchaFrameTime(progress: number, duration: number) {
  if (!Number.isFinite(duration) || duration <= 0) return 0;
  const normalized = Math.min(1, Math.max(0, progress) / 0.85);
  return normalized * Math.max(0, duration - 1 / 24);
}