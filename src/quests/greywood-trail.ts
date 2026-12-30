export type GreywoodStage = 'locked' | 'available' | 'tracking' | 'warden' | 'complete' | 'claimed';
export type GreywoodFlags = Record<string, boolean>;

export function greywoodStage(flags: GreywoodFlags): GreywoodStage {
  if (flags.greywoodRewardClaimed) return 'claimed';
  if (flags.greywoodWardenDefeated) return 'complete';
  if (flags.greywoodClueNorth && flags.greywoodClueRuins) return 'warden';
  if (flags.greywoodQuestAccepted) return 'tracking';
  if (flags.greywoodTrailHeard) return 'available';
  return 'locked';
}

export function acceptGreywoodQuest(flags: GreywoodFlags): GreywoodFlags {
  if (!flags.greywoodTrailHeard || flags.greywoodQuestAccepted) return flags;
  return { ...flags, greywoodQuestAccepted: true };
}

export function discoverGreywoodClue(flags: GreywoodFlags, clue: 'north' | 'ruins'): { flags: GreywoodFlags; discovered: boolean; readyForWarden: boolean } {
  if (!flags.greywoodQuestAccepted) return { flags, discovered: false, readyForWarden: false };
  const key = clue === 'north' ? 'greywoodClueNorth' : 'greywoodClueRuins';
  if (flags[key]) return { flags, discovered: false, readyForWarden: Boolean(flags.greywoodClueNorth && flags.greywoodClueRuins) };
  const next = { ...flags, [key]: true };
  return { flags: next, discovered: true, readyForWarden: Boolean(next.greywoodClueNorth && next.greywoodClueRuins) };
}

export function defeatGreywoodWarden(flags: GreywoodFlags): GreywoodFlags {
  return flags.greywoodClueNorth && flags.greywoodClueRuins
    ? { ...flags, greywoodWardenDefeated: true }
    : flags;
}

export function claimGreywoodReward(flags: GreywoodFlags): { flags: GreywoodFlags; claimed: boolean } {
  if (!flags.greywoodWardenDefeated || flags.greywoodRewardClaimed) return { flags, claimed: false };
  return { flags: { ...flags, greywoodRewardClaimed: true }, claimed: true };
}
