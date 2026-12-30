export type AttackProfile = Readonly<{
  id: string;
  staminaCost: number;
  startupMs: number;
  activeMs: number;
  recoveryMs: number;
  range: number;
  arcDegrees: number;
  damageMultiplier: number;
}>;

export const ATTACK_PROFILES: Readonly<Record<string, AttackProfile>> = {
  quick: { id: 'quick', staminaCost: 8, startupMs: 90, activeMs: 110, recoveryMs: 180, range: 54, arcDegrees: 78, damageMultiplier: 0.8 },
  standard: { id: 'standard', staminaCost: 12, startupMs: 150, activeMs: 130, recoveryMs: 260, range: 66, arcDegrees: 92, damageMultiplier: 1 },
  heavy: { id: 'heavy', staminaCost: 20, startupMs: 260, activeMs: 160, recoveryMs: 420, range: 74, arcDegrees: 105, damageMultiplier: 1.65 }
};

export function attackProfile(id: string): AttackProfile | undefined {
  return ATTACK_PROFILES[id];
}

export function attackDuration(profile: AttackProfile): number {
  return profile.startupMs + profile.activeMs + profile.recoveryMs;
}

export function canStartAttack(profile: AttackProfile, stamina: number): boolean {
  return Number.isFinite(stamina) && stamina >= profile.staminaCost;
}
