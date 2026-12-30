export type AttackPhase = 'idle' | 'startup' | 'active' | 'recovery';
export type CombatSnapshot = { phase: AttackPhase; stamina: number; cooldownRemaining: number; activeFrame: boolean };
export class CombatController {
  phase: AttackPhase = 'idle';
  stamina: number;
  readonly maxStamina: number;
  private elapsed = 0;
  private cooldown = 0;
  constructor(maxStamina = 100, initialStamina = maxStamina) {
    this.maxStamina = Math.max(1, maxStamina);
    this.stamina = Math.max(0, Math.min(this.maxStamina, initialStamina));
  }
  tryAttack(cost = 22): boolean {
    if (this.phase !== 'idle' || this.cooldown > 0 || this.stamina < cost) return false;
    this.stamina -= cost;
    this.phase = 'startup';
    this.elapsed = 0;
    return true;
  }
  update(dt: number): CombatSnapshot {
    const step = Math.max(0, Math.min(0.05, Number.isFinite(dt) ? dt : 0));
    this.cooldown = Math.max(0, this.cooldown - step);
    if (this.phase === 'idle') this.stamina = Math.min(this.maxStamina, this.stamina + 18 * step);
    else {
      this.elapsed += step;
      if (this.phase === 'startup' && this.elapsed >= 0.10) {
        this.phase = 'active'; this.elapsed = 0;
      } else if (this.phase === 'active' && this.elapsed >= 0.14) {
        this.phase = 'recovery'; this.elapsed = 0;
      } else if (this.phase === 'recovery' && this.elapsed >= 0.24) {
        this.phase = 'idle'; this.elapsed = 0; this.cooldown = 0.08;
      }
    }
    // Sample every active simulation tick; per-attack hit ledgers de-duplicate damage.
    return { phase: this.phase, stamina: this.stamina, cooldownRemaining: this.cooldown, activeFrame: this.phase === 'active' };
  }
  cancel(): void { this.phase = 'idle'; this.elapsed = 0; }
  get snapshot(): CombatSnapshot {
    return { phase: this.phase, stamina: this.stamina, cooldownRemaining: this.cooldown, activeFrame: false };
  }
}
