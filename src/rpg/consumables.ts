export interface ConsumableState { materials: Record<string, number>; health: number; maxHealth: number }
export interface ConsumableResult { state: ConsumableState; used: boolean; restored: number; reason: 'used' | 'empty' | 'full' }

/** Consume one stored healing draught, restoring up to 45 health without mutating input. */
export function useHealingDraught(state: ConsumableState): ConsumableResult {
  const count = Math.max(0, Math.floor(Number(state.materials['Healing Draught']) || 0));
  if (state.health >= state.maxHealth) return { state: { ...state, materials: { ...state.materials } }, used: false, restored: 0, reason: 'full' };
  if (count < 1) return { state: { ...state, materials: { ...state.materials } }, used: false, restored: 0, reason: 'empty' };
  const health = Math.min(state.maxHealth, state.health + 45);
  return { state: { ...state, materials: { ...state.materials, 'Healing Draught': count - 1 }, health }, used: true, restored: health - state.health, reason: 'used' };
}
