import { areaById, canTravel, type AreaId } from './areas';
export type WorldPoint = { x: number; y: number };
export type TravelResult = { ok: true; destination: AreaId; spawn: WorldPoint } | { ok: false; reason: 'unknown-area' | 'not-connected' };

/** Resolves a transition only across declared reciprocal area links. */
export function resolveTravel(from: AreaId, to: AreaId): TravelResult {
  try {
    if (!canTravel(from, to)) return { ok: false, reason: 'not-connected' };
    const entry = areaById(to).entry;
    return { ok: true, destination: to, spawn: { x: entry.x, y: entry.y } };
  } catch {
    return { ok: false, reason: 'unknown-area' };
  }
}
