export type RelationshipQuestGate = 'mattsons-oath' | 'greywood-trail';

/** Story gates are deterministic and use persisted relationship/faction state. */
export function canAccessRelationshipContent(
  gate: RelationshipQuestGate,
  trust: number,
  factionReputation: number,
  flags: Record<string, boolean>
): boolean {
  if (gate === 'mattsons-oath') {
    return trust >= 25 && factionReputation >= 1 && flags.mattsonsOathHeard !== true;
  }
  return trust >= 25 && flags.contractClaimed === true && flags.greywoodTrailHeard !== true;
}

export function mattsonsOathResponse(reputation: number): string {
  if (reputation >= 20) return 'The Mattsons still speak your name with respect. Their northern oath was made to protect the road, not the house.';
  if (reputation >= 1) return 'You have earned a place in the Mattsons’ confidence. Their northern oath was made to protect the road, not the house.';
  return 'The Mattsons’ northern oath is not a story I can share with a stranger.';
}

export function greywoodTrailResponse(trust: number): string {
  return trust >= 60
    ? 'You have proved yourself beyond the contract. I will show you the old Greywood trail, but the choice to follow it is yours.'
    : 'You have kept your word. There is an older trail beyond the pines, and I may yet trust you with it.';
}
