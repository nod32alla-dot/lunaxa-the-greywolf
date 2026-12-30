export type PerceptionState = { alerted: boolean; lastKnown?: { x: number; y: number }; memory: number };
export type PerceptionInput = { enemy: { x: number; y: number }; player: { x: number; y: number }; previous: PerceptionState; dt: number; visible: boolean; sightRange?: number; hearingRange?: number; memorySeconds?: number };
export type PerceptionResult = { state: PerceptionState; target?: { x: number; y: number }; detectedNow: boolean };

/** Pure perception update: sight acquires, sound investigates, memory decays deterministically. */
export function updatePerception(input: PerceptionInput): PerceptionResult {
  const dt = Math.max(0, Math.min(0.25, Number.isFinite(input.dt) ? input.dt : 0));
  const sight = Math.max(0, input.sightRange ?? 300);
  const hearing = Math.max(sight, input.hearingRange ?? 420);
  const memorySeconds = Math.max(0, input.memorySeconds ?? 4);
  const distance = Math.hypot(input.player.x - input.enemy.x, input.player.y - input.enemy.y);
  const seen = input.visible && distance <= sight;
  const heard = distance <= hearing;
  if (seen) {
    const state = { alerted: true, lastKnown: { ...input.player }, memory: memorySeconds };
    return { state, target: state.lastKnown, detectedNow: !input.previous.alerted };
  }
  if (heard) {
    const state = { alerted: true, lastKnown: { ...input.player }, memory: Math.max(input.previous.memory, memorySeconds * 0.5) };
    return { state, target: state.lastKnown, detectedNow: !input.previous.alerted };
  }
  const memory = Math.max(0, input.previous.memory - dt);
  const state = { alerted: memory > 0, lastKnown: memory > 0 ? input.previous.lastKnown : undefined, memory };
  return { state, target: state.lastKnown, detectedNow: false };
}
