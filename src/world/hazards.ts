export type HazardPhase = 'safe' | 'warning' | 'active';
export type HazardState = { phase: HazardPhase; elapsed: number; cycle: number };
export type HazardTiming = { safe: number; warning: number; active: number };
export type HazardStep = { state: HazardState; damage: boolean; phaseChanged: boolean };

export const CAVE_VENT_TIMING: HazardTiming = { safe: 3.2, warning: 1.1, active: 0.65 };

export function createHazardState(cycle = 0): HazardState {
  return { phase: 'safe', elapsed: 0, cycle: Math.max(0, cycle) };
}

/** Advances a deterministic warning/strike cycle and emits one damage pulse per active phase. */
export function advanceHazard(state: HazardState, deltaSeconds: number, timing: HazardTiming = CAVE_VENT_TIMING): HazardStep {
  const safe = Math.max(0.01, timing.safe);
  const warning = Math.max(0.01, timing.warning);
  const active = Math.max(0.01, timing.active);
  const durations: Record<HazardPhase, number> = { safe, warning, active };
  let phase = state.phase;
  let elapsed = Math.max(0, state.elapsed);
  let cycle = Math.max(0, state.cycle);
  let damage = false;
  let phaseChanged = false;
  let remaining = Math.max(0, Number.isFinite(deltaSeconds) ? deltaSeconds : 0);
  // Consume each phase boundary so long frames cannot skip the warning or damage pulse.
  while (remaining > 0) {
    const untilBoundary = durations[phase] - elapsed;
    if (remaining + 1e-9 < untilBoundary) { elapsed += remaining; remaining = 0; }
    else {
      remaining = Math.max(0, remaining - untilBoundary);
      elapsed = 0;
      phase = phase === 'safe' ? 'warning' : phase === 'warning' ? 'active' : 'safe';
      if (phase === 'active') damage = true;
      if (phase === 'safe') cycle += 1;
      phaseChanged = true;
    }
  }
  return { state: { phase, elapsed, cycle }, damage, phaseChanged };
}
