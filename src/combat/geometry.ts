export type CombatPoint = { x: number; y: number };

/** Returns true only when a target is inside both the reach and facing arc. */
export function isInsideAttackArc(origin: CombatPoint, target: CombatPoint, facingRadians: number, reach: number, halfAngle: number): boolean {
  const dx = target.x - origin.x;
  const dy = target.y - origin.y;
  const distance = Math.hypot(dx, dy);
  if (distance === 0 || distance > reach) return false;
  const angle = Math.atan2(dy, dx);
  const difference = Math.atan2(Math.sin(angle - facingRadians), Math.cos(angle - facingRadians));
  return Math.abs(difference) <= halfAngle;
}

/** Knockback is bounded and points away from the source, including diagonal hits. */
export function knockbackPoint(source: CombatPoint, target: CombatPoint, distance: number): CombatPoint {
  const dx = target.x - source.x;
  const dy = target.y - source.y;
  const length = Math.hypot(dx, dy) || 1;
  const amount = Math.max(0, distance);
  return { x: target.x + dx / length * amount, y: target.y + dy / length * amount };
}
