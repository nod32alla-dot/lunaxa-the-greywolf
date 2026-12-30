export type PointOfInterest = { id: string; name: string; region: string; description: string; x: number; y: number; xp: number };

export const FRONTIER_POINTS_OF_INTEREST: readonly PointOfInterest[] = [
  { id: 'old-pilgrim-shrine', name: 'Pilgrim’s Stone', region: 'Whispering Wood', description: 'A weathered shrine bears a worn wolf sigil and a prayer for safe passage through the northern forests.', x: 1010, y: 250, xp: 25 },
  { id: 'stillwater-pool', name: 'Stillwater Pool', region: 'Northern Ridge', description: 'The water is unnaturally clear. Small offerings beneath the stones suggest travellers once stopped here before crossing the ridge.', x: 2310, y: 240, xp: 30 },
  { id: 'sunken-waystone', name: 'Sunken Waystone', region: 'Sunken Cavern', description: 'A half-buried waystone carries an old road mark. Its inscription points towards a forgotten route beneath the eastern ridge.', x: 1650, y: 1390, xp: 35 },
  { id: 'surveyors-last-camp', name: 'Surveyor’s Last Camp', region: 'Eastern Ridge', description: 'A cold fire ring, a cracked measuring lens and a water-stained field book remain beneath the rock shelf. The final legible note reads: “The old road does not end at the ruin. It descends.”', x: 1840, y: 1000, xp: 40 }
] as const;

export type PoiDiscovery = { flags: Record<string, boolean>; discovered: boolean; entry?: PointOfInterest };

export function discoverPointOfInterest(flags: Record<string, boolean>, point: PointOfInterest): PoiDiscovery {
  const key = 'poi:' + point.id;
  if (flags[key]) return { flags: { ...flags }, discovered: false, entry: point };
  return { flags: { ...flags, [key]: true }, discovered: true, entry: point };
}

export function discoveredPointsOfInterest(flags: Record<string, boolean>): PointOfInterest[] {
  return FRONTIER_POINTS_OF_INTEREST.filter(point => flags['poi:' + point.id] === true).slice();
}
