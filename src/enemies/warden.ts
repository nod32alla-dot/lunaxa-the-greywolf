export type WardenPhase = 1 | 2 | 3;
export type WardenAttack = 'slam' | 'lunge' | 'sweep';

export function wardenPhase(hpRatio: number): WardenPhase {
  if (hpRatio <= 0.25) return 3;
  if (hpRatio <= 0.6) return 2;
  return 1;
}

export function wardenAttack(index: number): WardenAttack {
  return (['slam', 'lunge', 'sweep'] as const)[((Math.floor(index) % 3) + 3) % 3];
}

export function wardenTuning(phase: WardenPhase) {
  return {
    moveSpeed: phase === 1 ? 68 : phase === 2 ? 82 : 98,
    windup: phase === 1 ? 0.95 : phase === 2 ? 0.78 : 0.62,
    cooldown: phase === 1 ? 2.1 : phase === 2 ? 1.75 : 1.45,
    damage: phase === 1 ? 22 : phase === 2 ? 27 : 32,
    slamRadius: phase === 3 ? 142 : 124,
    lungeLength: phase === 3 ? 235 : 205,
    sweepRadius: phase === 3 ? 150 : 132
  };
}

export function wardenAttackHits(attack: WardenAttack, distance: number, angleFromAim: number, tuning: ReturnType<typeof wardenTuning>): boolean {
  if (attack === 'slam') return distance <= tuning.slamRadius;
  if (attack === 'lunge') return distance <= tuning.lungeLength && Math.abs(angleFromAim) <= 0.34;
  return distance <= tuning.sweepRadius && Math.abs(angleFromAim) <= 1.18;
}
export function wardenPhaseChanged(previous: WardenPhase, next: WardenPhase): boolean {
  return next > previous;
}

export function wardenStaggerDuration(phase: WardenPhase): number {
  return phase === 3 ? 0.12 : phase === 2 ? 0.16 : 0.2;
}

export function wardenKnockbackScale(phase: WardenPhase): number {
  return phase === 3 ? 0.25 : phase === 2 ? 0.4 : 0.55;
}
