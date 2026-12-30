export type WorldPhase = 'morning' | 'day' | 'evening' | 'night';
export type WorldClock = Readonly<{ day: number; hour: number; minute: number; phase: WorldPhase; timeLabel: string; label: string }>;
const DAY_SECONDS = 300;
const START_MINUTE = 6 * 60;

/** The northern frontier completes one game day in five real-time minutes. */
export function worldClock(elapsedSeconds: number): WorldClock {
  const elapsed = Number.isFinite(elapsedSeconds) ? Math.max(0, elapsedSeconds) : 0;
  const day = Math.floor(elapsed / DAY_SECONDS) + 1;
  const withinDay = elapsed % DAY_SECONDS;
  const minuteOfDay = (START_MINUTE + Math.floor(withinDay / DAY_SECONDS * 1440)) % 1440;
  const hour = Math.floor(minuteOfDay / 60);
  const minute = minuteOfDay % 60;
  const phase: WorldPhase = withinDay < 60 ? 'morning' : withinDay < 180 ? 'day' : withinDay < 240 ? 'evening' : 'night';
  const timeLabel = String(hour).padStart(2, '0') + ':' + String(minute).padStart(2, '0');
  return { day, hour, minute, phase, timeLabel, label: 'Day ' + day + ' · ' + timeLabel + ' · ' + phase[0].toUpperCase() + phase.slice(1) };
}
