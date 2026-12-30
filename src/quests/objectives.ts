export type ObjectiveState = Readonly<Record<string, boolean>>;
export type ObjectiveUpdate = { state: ObjectiveState; changed: boolean; completed: boolean };

/** Marks a named objective once and preserves unrelated quest flags. */
export function completeObjective(state: ObjectiveState, key: string, required: readonly string[]): ObjectiveUpdate {
  const safeKey = key.trim();
  if (!safeKey) return { state, changed: false, completed: required.every(item => state[item] === true) };
  if (state[safeKey] === true) return { state, changed: false, completed: required.every(item => state[item] === true) };
  const next = { ...state, [safeKey]: true };
  return { state: next, changed: true, completed: required.every(item => next[item] === true) };
}
