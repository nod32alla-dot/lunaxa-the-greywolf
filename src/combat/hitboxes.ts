export type FacingVector = Readonly<{ x: number; y: number }>;
export type StrikeDefinition = Readonly<{
  attackId: string;
  origin: { x: number; y: number };
  facing: FacingVector;
  reach: number;
  halfAngleRadians: number;
  damage: number;
}>;
export type CombatTarget = Readonly<{
  id: string;
  x: number;
  y: number;
  radius?: number;
  alive?: boolean;
}>;
export type HitLedger = Readonly<Record<string, readonly string[]>>;
export type StrikeResolution = Readonly<{
  hitIds: readonly string[];
  ledger: Record<string, string[]>;
}>;

/**
 * Resolve one directional melee strike against a target snapshot.
 * A target can be hit at most once by a given attackId, even when the caller
 * resolves the same active hit window over several simulation ticks.
 */
export function resolveStrike(
  strike: StrikeDefinition,
  targets: readonly CombatTarget[],
  previous: HitLedger = {}
): StrikeResolution {
  const ledger: Record<string, string[]> = Object.fromEntries(
    Object.entries(previous).map(([key, values]) => [key, [...values]])
  );
  const attackId = strike.attackId.trim();
  if (!attackId || !Number.isFinite(strike.origin.x) || !Number.isFinite(strike.origin.y) ||
      !Number.isFinite(strike.facing.x) || !Number.isFinite(strike.facing.y) ||
      !Number.isFinite(strike.reach) || strike.reach <= 0 ||
      !Number.isFinite(strike.halfAngleRadians) || !Number.isFinite(strike.damage) ||
      strike.damage <= 0) {
    return { hitIds: [], ledger };
  }

  const facingLength = Math.hypot(strike.facing.x, strike.facing.y);
  if (facingLength === 0) return { hitIds: [], ledger };
  const fx = strike.facing.x / facingLength;
  const fy = strike.facing.y / facingLength;
  const halfAngle = Math.max(0, Math.min(Math.PI, strike.halfAngleRadians));
  const threshold = Math.cos(halfAngle);
  const alreadyHit = new Set(ledger[attackId] ?? []);
  const seenThisPass = new Set<string>();
  const hitIds: string[] = [];

  for (const target of targets) {
    const id = target.id.trim();
    if (!id || seenThisPass.has(id) || alreadyHit.has(id) || target.alive === false ||
        !Number.isFinite(target.x) || !Number.isFinite(target.y)) continue;
    seenThisPass.add(id);
    const dx = target.x - strike.origin.x;
    const dy = target.y - strike.origin.y;
    const distance = Math.hypot(dx, dy);
    const radius = Number.isFinite(target.radius) ? Math.max(0, target.radius ?? 0) : 0;
    if (distance > strike.reach + radius) continue;
    if (distance > 0 && (dx * fx + dy * fy) / distance < threshold) continue;
    hitIds.push(id);
    alreadyHit.add(id);
  }

  ledger[attackId] = [...alreadyHit];
  return { hitIds, ledger };
}
