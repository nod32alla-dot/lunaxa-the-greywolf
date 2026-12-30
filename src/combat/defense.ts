/** Time-window helpers for damage immunity. Times are seconds on the game clock. */
export function isInvulnerable(now: number, invulnerableUntil: number): boolean {
  return Number.isFinite(now) && Number.isFinite(invulnerableUntil) && now < invulnerableUntil;
}

export function grantInvulnerability(now: number, currentUntil: number, duration: number): number {
  const safeNow = Number.isFinite(now) ? now : 0;
  const safeUntil = Number.isFinite(currentUntil) ? currentUntil : safeNow;
  const safeDuration = Number.isFinite(duration) ? Math.max(0, duration) : 0;
  return Math.max(safeUntil, safeNow + safeDuration);
}
