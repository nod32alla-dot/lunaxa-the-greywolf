import type { RoutinePhase } from '../world/npc-routines';

export type DialogueQuestState = 'available' | 'investigating' | 'choice' | 'resolved';

const lines: Record<string, Record<RoutinePhase, string>> = {
  Mara: { morning: 'The first light brings the traders, if the road is kind.', day: 'I keep the quartermaster books balanced, even when the caravans do not arrive.', evening: 'The fire is warmer when the village is together.', night: 'A quiet road is not always a safe road.' },
  Edrin: { morning: 'A new day is another page in the village record.', day: 'The old maps disagree about the eastern road.', evening: 'Come closer. There are stories best told by firelight.', night: 'Memory keeps watch when the village sleeps.' },
  Tomas: { morning: 'The forge needs tending before the work begins.', day: 'Good steel takes patience, not haste.', evening: 'Even a smith must leave the anvil sometimes.', night: 'The coals are banked. Tomorrow the hammer rings again.' },
  Sella: { morning: 'The tracks are easier to read before the snow is disturbed.', day: 'Keep your eyes on the tree line, not just the path.', evening: 'The hunt can wait. Tonight we share what we have learned.', night: 'Wolves move freely after dark. So should your caution.' },
  Sentinel: { morning: 'The morning watch has reported no trouble.', day: 'The eastern road remains under observation.', evening: 'The watch changes, but the duty does not.', night: 'I will remember your face if you return after curfew.' }
};

const questLines: Record<DialogueQuestState, string> = {
  available: 'The missing caravan is still the village’s chief concern.',
  investigating: 'Word of your investigation has reached the settlement.',
  choice: 'Everyone is waiting to hear what you will do with the evidence.',
  resolved: 'The caravan affair has left its mark on Frosthollow.'
};

/** Builds a short, repeatable line grounded in the NPC's current routine and quest state. */
export function npcDialogueLine(name: string, phase: RoutinePhase, quest: DialogueQuestState): string | undefined {
  const line = lines[name]?.[phase];
  return line ? line + ' ' + questLines[quest] : undefined;
}
