export type EnemyState = 'patrol' | 'investigate' | 'pursue' | 'windup' | 'attack' | 'recovery' | 'stagger' | 'retreat' | 'dead';
export type EnemyBrain = { state: EnemyState; timer: number; attackReady: boolean };
export type EnemyStyle = 'hunter' | 'ambusher' | 'skirmisher' | 'brute';
export type EnemyTuning = { preferredRange: number; attackRange: number; windup: number; recovery: number; style: EnemyStyle };
export type EnemyDecision = { brain: EnemyBrain; moveSpeed: number; attackNow: boolean; telegraph: boolean };
export function createEnemyBrain(): EnemyBrain { return { state: 'patrol', timer: 0, attackReady: false }; }

/** Deterministic combat state machine; archetype tuning changes spacing and attack cadence. */
export function tickEnemyBrain(brain: EnemyBrain, distance: number, dt: number, healthRatio = 1, tuning?: EnemyTuning): EnemyDecision {
  const step = Math.max(0, Math.min(0.05, Number.isFinite(dt) ? dt : 0));
  const cfg: EnemyTuning = tuning ?? { preferredRange: 72, attackRange: 82, windup: 0.42, recovery: 0.65, style: 'hunter' };
  const remaining = Math.max(0, brain.timer - step);\n  const next = { ...brain, timer: remaining < 0.000001 ? 0 : remaining, attackReady: false };
  if (next.state === 'dead') return { brain: next, moveSpeed: 0, attackNow: false, telegraph: false };
  if (healthRatio <= 0) next.state = 'dead';
  else if (next.state === 'stagger') { if (next.timer === 0) { next.state = 'pursue'; next.timer = 0.15; } }
  else if (healthRatio < 0.22 && distance < 110 && next.state !== 'retreat') { next.state = 'retreat'; next.timer = 0.8; }
  else if (next.state === 'retreat') { if (next.timer === 0) next.state = 'pursue'; }
  else if (distance > 460) { next.state = 'patrol'; next.timer = 0; }
  else if (next.state === 'windup' && next.timer === 0) { next.state = 'attack'; next.timer = 0.12; next.attackReady = true; }
  else if (next.state === 'attack' && next.timer === 0) { next.state = 'recovery'; next.timer = cfg.recovery; }
  else if (next.state === 'recovery' && next.timer === 0) { next.state = 'pursue'; next.timer = 0.12; }
  else if (next.state === 'patrol' || next.state === 'investigate' || next.state === 'pursue') {
    if (cfg.style === 'skirmisher' && distance < cfg.preferredRange * 0.72) { next.state = 'retreat'; next.timer = 0.35; }
    else if (distance <= cfg.attackRange) { next.state = 'windup'; next.timer = cfg.windup; }
    else if (distance > 190) { next.state = distance > 300 ? 'investigate' : 'pursue'; next.timer = 0; }
    else { next.state = 'pursue'; next.timer = 0; }
  }
  const speed = next.state === 'retreat' ? (cfg.style === 'skirmisher' ? 112 : 82)
    : next.state === 'pursue' ? (cfg.style === 'brute' ? 38 : cfg.style === 'skirmisher' ? 98 : cfg.style === 'ambusher' ? 58 : 66)
    : next.state === 'investigate' ? 38 : 0;
  return { brain: next, moveSpeed: speed, attackNow: next.attackReady, telegraph: next.state === 'windup' };
}
export function staggerEnemy(brain: EnemyBrain, duration = 0.32): EnemyBrain {
  return { state: 'stagger', timer: Math.max(0.05, duration), attackReady: false };
}
