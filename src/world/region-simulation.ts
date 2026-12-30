export type RegionKey = string;

/**
 * Entity simulation is regional: only entities in the player's active region
 * receive AI/routine updates. This keeps distant regions dormant until entered.
 */
export function shouldSimulateInRegion(playerRegion: RegionKey | undefined, entityRegion: RegionKey | undefined): boolean {
  return Boolean(playerRegion && entityRegion && playerRegion === entityRegion);
}

/** Filter a stable snapshot without mutating the original collection. */
export function entitiesForRegion<T>(
  entities: readonly T[],
  playerRegion: RegionKey | undefined,
  getRegion: (entity: T) => RegionKey | undefined
): T[] {
  if (!playerRegion) return [];
  return entities.filter(entity => shouldSimulateInRegion(playerRegion, getRegion(entity)));
}
