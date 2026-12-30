export type OldRoadGateState = { unlocked: boolean; reason: 'missing-waystone' | 'runes-unsolved' | 'ready' };

/** The hidden descent requires both the surveyor's route clue and the ruin mechanism. */
export function oldRoadGateState(flags: Record<string, boolean>): OldRoadGateState {
  if (flags['poi:sunken-waystone'] !== true) return { unlocked: false, reason: 'missing-waystone' };
  if (flags.ruinPuzzleSolved !== true) return { unlocked: false, reason: 'runes-unsolved' };
  return { unlocked: true, reason: 'ready' };
}
