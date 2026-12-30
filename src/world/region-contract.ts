export type RegionSpawn = Readonly<{ id: string; kind: 'npc'|'enemy'|'resource'; x: number; y: number }>;
export type RegionSceneContract = Readonly<{
  id: string;
  bounds: Readonly<{ x: number; y: number; width: number; height: number }>;
  tilemapKey: string;
  collisionLayer: string;
  exits: readonly Readonly<{ id: string; targetRegion: string; x: number; y: number }>[];
  spawns: readonly RegionSpawn[];
}>;

export function validateRegionContract(region: RegionSceneContract): string[] {
  const errors: string[] = [];
  if (!region.id.trim()) errors.push('region id is required');
  if (!region.tilemapKey.trim()) errors.push('tilemap key is required');
  if (!region.collisionLayer.trim()) errors.push('collision layer is required');
  const b = region.bounds;
  if (![b.x,b.y,b.width,b.height].every(Number.isFinite) || b.width <= 0 || b.height <= 0) errors.push('region bounds must be finite with positive dimensions');
  const ids = new Set<string>();
  for (const item of [...region.exits,...region.spawns]) {
    if (!item.id.trim()) errors.push('all exits and spawns need ids');
    if (ids.has(item.id)) errors.push('duplicate region object id: '+item.id);
    ids.add(item.id);
    if (!Number.isFinite(item.x) || !Number.isFinite(item.y)) errors.push(item.id+': coordinates must be finite');
    if (item.x < b.x || item.y < b.y || item.x > b.x+b.width || item.y > b.y+b.height) errors.push(item.id+': coordinates outside region bounds');
  }
  for (const exit of region.exits) if (!exit.targetRegion.trim()) errors.push(exit.id+': target region is required');
  return errors;
}
