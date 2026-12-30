export type RelationshipTier = 'stranger' | 'acquaintance' | 'trusted' | 'close ally';
export type RelationshipState = { trust: number; tier: RelationshipTier };
const clamp = (n: number) => Math.max(-100, Math.min(100, Math.trunc(Number.isFinite(n) ? n : 0)));
export function relationshipTier(trust: number): RelationshipTier {
  const score = clamp(trust);
  if (score >= 60) return 'close ally';
  if (score >= 25) return 'trusted';
  if (score >= 5) return 'acquaintance';
  return 'stranger';
}
/** Apply a deliberate dialogue outcome without mutating the caller's save. */
export function applyRelationshipChoice(
  trust: number, factionReputation: number, trustDelta: number, reputationDelta = 0
): { trust: number; factionReputation: number; tier: RelationshipTier } {
  const nextTrust = clamp(trust + trustDelta);
  return {
    trust: nextTrust,
    factionReputation: clamp(factionReputation + reputationDelta),
    tier: relationshipTier(nextTrust)
  };
}
export function relationshipState(trust: number): RelationshipState {
  const score = clamp(trust);
  return { trust: score, tier: relationshipTier(score) };
}
