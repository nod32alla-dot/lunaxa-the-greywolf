export type RoutinePhase = 'morning' | 'day' | 'evening' | 'night';
export type Routine = { phase: RoutinePhase; target: { x: number; y: number }; activity: string };

/** A 4-minute village day: 60s morning, 120s day, 60s evening, 60s night. */
export function villagePhase(seconds: number): RoutinePhase {
  const t = ((Number.isFinite(seconds) ? seconds : 0) % 300 + 300) % 300;
  if (t < 60) return 'morning';
  if (t < 180) return 'day';
  if (t < 240) return 'evening';
  return 'night';
}

const destinations: Record<string, Record<RoutinePhase, { x: number; y: number; activity: string }>> = {
  Mara: {
    morning: { x: 430, y: 745, activity: 'Opening the quartermaster stall' },
    day: { x: 455, y: 725, activity: 'Sorting caravan supplies' },
    evening: { x: 430, y: 745, activity: 'Closing the quartermaster stall' },
    night: { x: 390, y: 760, activity: 'Resting after a long shift' }
  },
  Edrin: {
    morning: { x: 230, y: 650, activity: 'Reading the village records' },
    day: { x: 270, y: 680, activity: 'Walking the village square' },
    evening: { x: 500, y: 790, activity: 'Sharing village stories by the campfire' },
    night: { x: 205, y: 670, activity: 'Resting by the hearth' }
  },
  Tomas: {
    morning: { x: 590, y: 620, activity: 'Lighting the forge' },
    day: { x: 620, y: 645, activity: 'Working at the forge' },
    evening: { x: 550, y: 850, activity: 'Joining the evening gathering' },
    night: { x: 560, y: 645, activity: 'Resting after the forge closes' }
  },
  Sella: {
    morning: { x: 740, y: 850, activity: 'Preparing for the hunt' },
    day: { x: 780, y: 875, activity: 'Checking the forest trail' },
    evening: { x: 600, y: 790, activity: 'Sharing a hunter’s tale by the fire' },
    night: { x: 710, y: 870, activity: 'Resting near the village edge' }
  },
  Sentinel: {
    morning: { x: 850, y: 650, activity: 'Taking the morning watch' },
    day: { x: 885, y: 680, activity: 'Patrolling the eastern road' },
    evening: { x: 850, y: 650, activity: 'Changing the watch' },
    night: { x: 820, y: 675, activity: 'Keeping the night watch' }
  }
};

export function npcRoutine(name: string, seconds: number): Routine | undefined {
  const phase = villagePhase(seconds);
  const schedule = destinations[name];
  const stop = schedule?.[phase];
  return stop ? { phase, target: { x: stop.x, y: stop.y }, activity: stop.activity } : undefined;
}

const greetings: Record<string, string> = {
  Mara: 'Good to see you, Ray.',
  Edrin: 'The old stories remember everything.',
  Tomas: 'The forge can wait a moment.',
  Sella: 'The forest has been quiet today.',
  Sentinel: 'Keep to the road, hunter.'
};

/** Returns a short contextual greeting while Ray is close enough to speak. */
export function npcGreeting(name: string, distance: number, radius = 112): string | undefined {
  if (!Number.isFinite(distance) || distance < 0 || distance > radius) return undefined;
  return greetings[name];
}
