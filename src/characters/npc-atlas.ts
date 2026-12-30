export const FROSTHOLLOW_NPC_FRAMES = {
  Mara: 0,
  Edrin: 1,
  Tomas: 2,
  Sella: 3,
  Sentinel: 4
} as const;

export type FrosthollowNpcId = keyof typeof FROSTHOLLOW_NPC_FRAMES;

/** Returns the authored 64×64 atlas frame for a named Frosthollow NPC. */
export function npcAtlasFrame(name: string): number | undefined {
  return Object.prototype.hasOwnProperty.call(FROSTHOLLOW_NPC_FRAMES, name)
    ? FROSTHOLLOW_NPC_FRAMES[name as FrosthollowNpcId]
    : undefined;
}
