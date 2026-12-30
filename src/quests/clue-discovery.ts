export type ClueFlags = Record<string, boolean>;
export type ClueDiscovery = { flags: ClueFlags; discovered: boolean };

/** Records a clue once, preventing repeat interaction from farming discovery rewards. */
export function discoverClue(flags: ClueFlags, key: string): ClueDiscovery {
  if (flags[key]) return { flags: { ...flags }, discovered: false };
  return { flags: { ...flags, [key]: true }, discovered: true };
}
