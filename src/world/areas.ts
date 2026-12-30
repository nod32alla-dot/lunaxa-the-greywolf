export type AreaId = 'frosthollow' | 'whispering-wood' | 'sunken-cavern' | 'old-ruins';
export type AreaDefinition = {
  id: AreaId;
  name: string;
  bounds: { left: number; top: number; right: number; bottom: number };
  entry: { x: number; y: number };
  exits: AreaId[];
  danger: 1 | 2 | 3;
  description: string;
};

export const AREAS: readonly AreaDefinition[] = [
  { id: 'frosthollow', name: 'Frosthollow', bounds: { left: 0, top: 380, right: 850, bottom: 1200 }, entry: { x: 520, y: 720 }, exits: ['whispering-wood'], danger: 1, description: 'A guarded settlement on the northern road.' },
  { id: 'whispering-wood', name: 'Whispering Wood', bounds: { left: 850, top: 100, right: 1800, bottom: 1700 }, entry: { x: 1020, y: 850 }, exits: ['frosthollow', 'sunken-cavern', 'old-ruins'], danger: 2, description: 'A dense forest crossed by old hunting tracks.' },
  { id: 'sunken-cavern', name: 'Sunken Cavern', bounds: { left: 1450, top: 1050, right: 2070, bottom: 1700 }, entry: { x: 1570, y: 1220 }, exits: ['whispering-wood', 'old-ruins'], danger: 3, description: 'A prototype cave region beneath the eastern ridge.' },
  { id: 'old-ruins', name: 'Old Ruins', bounds: { left: 1780, top: 350, right: 2600, bottom: 1200 }, entry: { x: 1960, y: 560 }, exits: ['whispering-wood', 'sunken-cavern'], danger: 3, description: 'A weathered ruin site beyond the forest.' }
] as const;

export function areaAt(x: number, y: number): AreaDefinition | undefined {
  // Resolve overlaps by preferring the smallest containing region.
  return AREAS.filter(a => x >= a.bounds.left && x <= a.bounds.right && y >= a.bounds.top && y <= a.bounds.bottom)
    .sort((a, b) => (a.bounds.right-a.bounds.left)*(a.bounds.bottom-a.bounds.top) - (b.bounds.right-b.bounds.left)*(b.bounds.bottom-b.bounds.top))[0];
}

export function canTravel(from: AreaId, to: AreaId): boolean {
  return AREAS.find(a => a.id === from)?.exits.includes(to) ?? false;
}

export function validateAreaGraph(): string[] {
  const errors: string[] = [];
  const ids = new Set(AREAS.map(a => a.id));
  for (const area of AREAS) {
    if (area.bounds.left >= area.bounds.right || area.bounds.top >= area.bounds.bottom) errors.push(area.id + ': invalid bounds');
    if (!ids.has(area.id)) errors.push(area.id + ': unknown id');
    for (const exit of area.exits) if (!ids.has(exit)) errors.push(area.id + ': unknown exit ' + exit);
  }
  return errors;
}
