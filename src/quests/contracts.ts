export type ContractObjective = Readonly<{
  id: string;
  kind: 'kill' | 'gather' | 'interact';
  target: string;
  required: number;
}>;
export type ContractReward = Readonly<{
  gold: number;
  xp: number;
  materials?: Readonly<Record<string, number>>;
}>;
export type ContractDefinition = Readonly<{
  id: string;
  title: string;
  objectives: readonly ContractObjective[];
  reward: ContractReward;
}>;
export type ContractProgress = Readonly<{
  accepted: boolean;
  claimed: boolean;
  counts: Readonly<Record<string, number>>;
}>;
export type ContractUpdate = Readonly<{ progress: ContractProgress; changed: boolean }>;

export function createContractProgress(): ContractProgress {
  return { accepted: false, claimed: false, counts: {} };
}

export function validateContract(definition: ContractDefinition): string[] {
  const errors: string[] = [];
  if (!definition.id.trim()) errors.push('contract id is required');
  if (!definition.title.trim()) errors.push('contract title is required');
  const ids = new Set<string>();
  for (const objective of definition.objectives) {
    if (!objective.id.trim()) errors.push('objective id is required');
    if (ids.has(objective.id)) errors.push('duplicate objective id: ' + objective.id);
    ids.add(objective.id);
    if (!objective.target.trim()) errors.push(objective.id + ': target is required');
    if (!Number.isInteger(objective.required) || objective.required < 1) errors.push(objective.id + ': required must be positive');
  }
  if (!Number.isFinite(definition.reward.gold) || definition.reward.gold < 0) errors.push('gold reward must be non-negative');
  if (!Number.isFinite(definition.reward.xp) || definition.reward.xp < 0) errors.push('xp reward must be non-negative');
  return errors;
}

export function acceptContract(progress: ContractProgress): ContractUpdate {
  if (progress.accepted || progress.claimed) return { progress, changed: false };
  return { progress: { ...progress, accepted: true }, changed: true };
}

export function advanceContract(
  definition: ContractDefinition,
  progress: ContractProgress,
  objectiveId: string,
  amount = 1
): ContractUpdate {
  if (!progress.accepted || progress.claimed || !Number.isFinite(amount) || amount <= 0) return { progress, changed: false };
  const objective = definition.objectives.find(item => item.id === objectiveId);
  if (!objective) return { progress, changed: false };
  const current = Math.max(0, progress.counts[objectiveId] ?? 0);
  const next = Math.min(objective.required, current + Math.floor(amount));
  if (next === current) return { progress, changed: false };
  return { progress: { ...progress, counts: { ...progress.counts, [objectiveId]: next } }, changed: true };
}

export function isContractComplete(definition: ContractDefinition, progress: ContractProgress): boolean {
  return definition.objectives.length > 0 &&
    definition.objectives.every(objective => (progress.counts[objective.id] ?? 0) >= objective.required);
}

/** The caller applies the returned reward to the save only when it is non-null. */
export function claimContractReward(
  definition: ContractDefinition,
  progress: ContractProgress
): Readonly<{ progress: ContractProgress; reward: ContractReward | null }> {
  if (!progress.accepted || progress.claimed || !isContractComplete(definition, progress)) {
    return { progress, reward: null };
  }
  return { progress: { ...progress, claimed: true }, reward: definition.reward };
}
