export type SealStep = { progress: number; solved: boolean; reset: boolean; flags: Record<string, boolean> };
export const BURIED_ROAD_SEQUENCE = [1, 3, 2] as const;

/** Persisted boolean flags represent each aligned seal; wrong inputs reset the sequence. */
export function activateBuriedRoadSeal(flags: Record<string, boolean>, pressed: number): SealStep {
  const solved = flags.buriedRoadSealsSolved === true;
  if (solved) return { progress: 3, solved: true, reset: false, flags: { ...flags } };
  const progress = flags.buriedRoadSeal1 ? flags.buriedRoadSeal3 ? 2 : 1 : 0;
  const expected = BURIED_ROAD_SEQUENCE[progress];
  if (pressed !== expected) {
    const next = { ...flags };
    delete next.buriedRoadSeal1;
    delete next.buriedRoadSeal3;
    return { progress: 0, solved: false, reset: true, flags: next };
  }
  const next = { ...flags };
  next['buriedRoadSeal' + pressed] = true;
  const nextProgress = progress + 1;
  if (nextProgress === BURIED_ROAD_SEQUENCE.length) next.buriedRoadSealsSolved = true;
  return { progress: nextProgress, solved: nextProgress === BURIED_ROAD_SEQUENCE.length, reset: false, flags: next };
}
