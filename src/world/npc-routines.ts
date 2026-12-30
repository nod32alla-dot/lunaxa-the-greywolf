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
    morning: { x: 755, y: 755, activity: 'Opening the quartermaster stall by the north gate' },
    day: { x: 720, y: 735, activity: 'Sorting caravan supplies in the courtyard' },
    evening: { x: 755, y: 755, activity: 'Closing the quartermaster stall' },
    night: { x: 700, y: 770, activity: 'Resting after a long shift' }
  },
  Edrin: {
    morning: { x: 380, y: 680, activity: 'Reading the Mattson family records' },
    day: { x: 400, y: 705, activity: 'Keeping watch over the house yard' },
    evening: { x: 500, y: 790, activity: 'Sharing old stories by the courtyard fire' },
    night: { x: 380, y: 690, activity: 'Resting by the family hearth' }
  },
  Tomas: {
    morning: { x: 700, y: 625, activity: 'Lighting the forge' },
    day: { x: 720, y: 650, activity: 'Working at the forge' },
    evening: { x: 650, y: 850, activity: 'Joining the courtyard gathering' },
    night: { x: 680, y: 650, activity: 'Resting after the forge closes' }
  },
  Sella: {
    morning: { x: 750, y: 875, activity: 'Preparing for the hunt' },
    day: { x: 760, y: 885, activity: 'Checking the northern trail' },
    evening: { x: 650, y: 790, activity: 'Sharing a hunter’s tale by the fire' },
    night: { x: 750, y: 880, activity: 'Resting near the homestead gate' }
  },
  Sentinel: {
    morning: { x: 860, y: 700, activity: 'Taking the morning watch' },
    day: { x: 885, y: 735, activity: 'Patrolling the northern road' },
    evening: { x: 860, y: 700, activity: 'Changing the watch' },
    night: { x: 830, y: 720, activity: 'Keeping the night watch' }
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
