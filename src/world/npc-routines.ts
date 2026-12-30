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
    morning: { x: 650, y: 885, activity: 'Opening the quartermaster stall beside the village board' },
    day: { x: 675, y: 865, activity: 'Sorting caravan supplies in the village yard' },
    evening: { x: 640, y: 910, activity: 'Closing the quartermaster stall' },
    night: { x: 615, y: 925, activity: 'Resting after a long shift' }
  },
  Edrin: {
    morning: { x: 270, y: 850, activity: 'Reading the village records near the old bench' },
    day: { x: 300, y: 865, activity: 'Walking the homestead yard' },
    evening: { x: 600, y: 995, activity: 'Sharing village stories by the campfire' },
    night: { x: 250, y: 875, activity: 'Resting by the hearth' }
  },
  Tomas: {
    morning: { x: 690, y: 650, activity: 'Lighting the forge' },
    day: { x: 710, y: 680, activity: 'Working at the forge' },
    evening: { x: 610, y: 985, activity: 'Joining the evening gathering' },
    night: { x: 685, y: 660, activity: 'Resting after the forge closes' }
  },
  Sella: {
    morning: { x: 720, y: 945, activity: 'Preparing for the hunt' },
    day: { x: 750, y: 950, activity: 'Checking the forest trail' },
    evening: { x: 615, y: 980, activity: 'Sharing a hunter’s tale by the fire' },
    night: { x: 710, y: 920, activity: 'Resting near the village edge' }
  },
  Sentinel: {
    morning: { x: 790, y: 700, activity: 'Taking the morning watch' },
    day: { x: 815, y: 755, activity: 'Patrolling the eastern road' },
    evening: { x: 790, y: 700, activity: 'Changing the watch' },
    night: { x: 780, y: 720, activity: 'Keeping the night watch' }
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
