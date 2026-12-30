export type RuntimeSnapshot = Readonly<{
  frameMs: number;
  activeEntities: number;
  enemies: number;
  effects: number;
}>;
export type RuntimeBudget = Readonly<{
  targetFrameMs: number;
  maxEntities: number;
  maxEnemies: number;
  maxEffects: number;
}>;
export type BudgetViolation = Readonly<{
  metric: keyof RuntimeSnapshot;
  actual: number;
  limit: number;
  severity: 'warning' | 'critical';
}>;

export const DEFAULT_RUNTIME_BUDGET: RuntimeBudget = {
  targetFrameMs: 33.34,
  maxEntities: 160,
  maxEnemies: 40,
  maxEffects: 100
};

/** Pure budget inspection; connect this to sampled runtime counters, not every render call. */
export function inspectRuntimeBudget(
  snapshot: RuntimeSnapshot,
  budget: RuntimeBudget = DEFAULT_RUNTIME_BUDGET
): BudgetViolation[] {
  const violations: BudgetViolation[] = [];
  const checks: readonly Readonly<{ metric: keyof RuntimeSnapshot; actual: number; limit: number; criticalAt: number }>[] = [
    { metric: 'frameMs', actual: snapshot.frameMs, limit: budget.targetFrameMs, criticalAt: budget.targetFrameMs * 1.5 },
    { metric: 'activeEntities', actual: snapshot.activeEntities, limit: budget.maxEntities, criticalAt: budget.maxEntities * 1.25 },
    { metric: 'enemies', actual: snapshot.enemies, limit: budget.maxEnemies, criticalAt: budget.maxEnemies * 1.25 },
    { metric: 'effects', actual: snapshot.effects, limit: budget.maxEffects, criticalAt: budget.maxEffects * 1.25 }
  ];
  for (const check of checks) {
    if (!Number.isFinite(check.actual) || check.actual < 0 || !Number.isFinite(check.limit) || check.limit <= 0) {
      violations.push({ metric: check.metric, actual: check.actual, limit: check.limit, severity: 'critical' });
    } else if (check.actual > check.limit) {
      violations.push({
        metric: check.metric,
        actual: check.actual,
        limit: check.limit,
        severity: check.actual >= check.criticalAt ? 'critical' : 'warning'
      });
    }
  }
  return violations;
}
