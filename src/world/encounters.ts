import type { AreaDefinition, AreaId } from './areas';

export type EncounterProfile = { tier: 1 | 2 | 3 | 4; minDistance: number; maxDistance: number };
const profiles: Record<AreaId, readonly EncounterProfile[]> = {
  frosthollow: [{ tier: 1, minDistance: 210, maxDistance: 310 }],
  'whispering-wood': [
    { tier: 1, minDistance: 190, maxDistance: 290 },
    { tier: 2, minDistance: 210, maxDistance: 320 },
    { tier: 3, minDistance: 240, maxDistance: 340 }
  ],
  'sunken-cavern': [
    { tier: 2, minDistance: 210, maxDistance: 300 },
    { tier: 3, minDistance: 220, maxDistance: 330 },
    { tier: 4, minDistance: 250, maxDistance: 360 }
  ],
  'old-ruins': [
    { tier: 2, minDistance: 210, maxDistance: 300 },
    { tier: 3, minDistance: 230, maxDistance: 340 },
    { tier: 4, minDistance: 260, maxDistance: 370 }
  ],
  'buried-road': [{ tier: 4, minDistance: 250, maxDistance: 360 }]
};

/** Frosthollow is a safe settlement; hostile encounters begin beyond its boundary. */
export function encountersEnabled(areaId: AreaId): boolean {
  return areaId !== 'frosthollow';
}

/** Selects an encounter tier from a normalized roll, weighted towards the area's intended danger. */
export function encounterProfile(areaId: AreaId, roll: number): EncounterProfile {
  const choices = profiles[areaId];
  const normalized = Number.isFinite(roll) ? Math.max(0, Math.min(0.999999, roll)) : 0;
  return choices[Math.floor(normalized * choices.length)];
}

/** Keep a spawn candidate inside the current area's playable bounds. */
export function clampEncounterSpawn(area: AreaDefinition, x: number, y: number, margin = 36): { x: number; y: number } {
  return {
    x: Math.max(area.bounds.left + margin, Math.min(area.bounds.right - margin, x)),
    y: Math.max(area.bounds.top + margin, Math.min(area.bounds.bottom - margin, y))
  };
}
