export type GatherResult = { flags: Record<string, boolean>; gathered: boolean };

/** Record a world resource node as depleted exactly once. */
export function gatherNode(flags: Record<string, boolean>, key: string): GatherResult {
  if (flags[key]) return { flags: { ...flags }, gathered: false };
  return { flags: { ...flags, [key]: true }, gathered: true };
}

export type ResourceNode = { id: string; name: string; material: string; amount: number };
export const FRONTIER_RESOURCES: ResourceNode[] = [
  { id: 'frosthollow-herb-01', name: 'Frostleaf patch', material: 'Wild Herb', amount: 1 },
  { id: 'forest-ore-01', name: 'Exposed iron seam', material: 'Iron Ore', amount: 1 },
  { id: 'forest-herb-02', name: 'Moonmint patch', material: 'Wild Herb', amount: 2 },
  { id: 'cavern-ore-01', name: 'Cavern iron vein', material: 'Iron Ore', amount: 2 },
  { id: 'ruins-herb-01', name: 'Ashroot growth', material: 'Wild Herb', amount: 1 },
  { id: 'ruins-shard-01', name: 'Resonant crystal', material: 'Ancient Shard', amount: 1 }
];

/** Small exploration XP reward, scaled by yield without making gathering a levelling exploit. */
export function resourceGatherXp(material: string, amount: number): number {
  if (!Number.isFinite(amount) || amount <= 0) return 0;
  const base = material === 'Ancient Shard' ? 14 : material === 'Iron Ore' ? 10 : material === 'Wild Herb' ? 6 : 4;
  return Math.min(24, base + Math.max(0, Math.floor(amount) - 1) * 3);
}
