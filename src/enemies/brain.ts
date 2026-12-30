export type EnemyState = 'patrol' | 'investigate' | 'pursue' | 'windup' | 'attack' | 'recovery' | 'stagger' | 'retreat' | 'dead';
export type EnemyBrain = { state: EnemyState; timer: number; attackReady: boolean };
export type EnemyDecision = { brain: EnemyBrain; moveSpeed: number; attackNow: boolean; telegraph: boolean };
export function createEnemyBrain(): EnemyBrain { return { state: 'patrol', timer: 0, attackReady: false }; }

/** Small deterministic state machine. Distance is measured in world pixels. */
export function tickEnemyBrain(brain: EnemyBrain, distance: number, dt: number, healthRatio = 1): EnemyDecision {
  const step = Math.max(0, Math.min(0.05, Number.isFinite(dt) ? dt : 0));
  const next = { ...brain, timer: Math.max(0, brain.timer - step) < 0.000001 ? 0 : Math.max(0, brain.timer - step), attackReady: false };
  if (next.state === 'dead') return { brain: next, moveSpeed: 0, attackNow: false, telegraph: false };
  if (healthRatio <= 0) next.state = 'dead';
  else if (next.state === 'stagger') { if (next.timer === 0) { next.state = 'pursue'; next.timer = 0.15; } }
  else if (healthRatio < 0.22 && distance < 110 && next.state !== 'retreat') { next.state = 'retreat'; next.timer = 0.8; }
  else if (next.state === 'retreat') { if (next.timer === 0) next.state = 'pursue'; }
  else if (distance > 460) { next.state = 'patrol'; next.timer = 0; }
  else if (distance > 190) { next.state = distance > 300 ? 'investigate' : 'pursue'; next.timer = 0; }
  else if (next.state === 'patrol' || next.state === 'investigate' || next.state === 'pursue') {
    next.state = 'windup'; next.timer = 0.42;
  } else if (next.state === 'windup' && next.timer === 0) {
    next.state = 'attack'; next.timer = 0.12; next.attackReady = true;
  } else if (next.state === 'attack' && next.timer === 0) {
    next.state = 'recovery'; next.timer = 0.65;
  } else if (next.state === 'recovery' && next.timer === 0) {
    next.state = 'pursue'; next.timer = 0.12;
  }
  const speed = next.state === 'retreat' ? 82 : next.state === 'pursue' ? 58 : next.state === 'investigate' ? 38 : 0;
  return { brain: next, moveSpeed: speed, attackNow: next.attackReady, telegraph: next.state === 'windup' };
}
export function staggerEnemy(brain: EnemyBrain, duration = 0.32): EnemyBrain {
  return { state: 'stagger', timer: Math.max(0.05, duration), attackReady: false };
}
