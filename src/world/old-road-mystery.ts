export type OldRoadStage = 'untraced' | 'pilgrim-mark' | 'surveyors-record' | 'descent-confirmed';

export type OldRoadMystery = {
  stage: OldRoadStage;
  title: string;
  journal: string;
  nextLead: string;
};

const has = (flags: Record<string, boolean>, id: string) => flags['poi:' + id] === true;

/** Derive the old-road investigation from persisted landmark discoveries. */
export function oldRoadMystery(flags: Record<string, boolean>): OldRoadMystery {
  if (has(flags, 'sunken-waystone')) return {
    stage: 'descent-confirmed',
    title: 'The Road Beneath the Ridge',
    journal: 'The waystone confirms the surveyor’s final deduction: the old road descends below the eastern ridge. Its route predates the present ruins, and its builders marked the passage with the same worn wolf sign found at the Pilgrim’s Stone.',
    nextLead: 'Align the three ancient runes in the Old Ruins to reveal the buried descent.'
  };
  if (has(flags, 'surveyors-last-camp')) return {
    stage: 'surveyors-record',
    title: 'The Surveyor’s Last Record',
    journal: 'The surveyor found evidence that the old road continued beneath the eastern ruin. The broken measuring lens and field book suggest the route was deliberately concealed, not simply lost.',
    nextLead: 'Search the Sunken Cavern for the matching road mark.'
  };
  if (has(flags, 'old-pilgrim-shrine')) return {
    stage: 'pilgrim-mark',
    title: 'A Mark Before the Road',
    journal: 'The wolf sigil at the Pilgrim’s Stone is older than Frosthollow. It appears to be a wayfinding mark rather than a house emblem. Someone used it to guide travellers along a road that no longer appears on local maps.',
    nextLead: 'Look for a surveyor’s camp near the eastern ridge.'
  };
  return {
    stage: 'untraced',
    title: 'The Old Road',
    journal: 'No reliable account of the old road has been found yet.',
    nextLead: 'Investigate the Pilgrim’s Stone in Whispering Wood.'
  };
}
