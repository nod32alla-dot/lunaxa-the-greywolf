import test from 'node:test';
import assert from 'node:assert/strict';
import { DEFAULT_RUNTIME_BUDGET, inspectRuntimeBudget } from '../src/qa/performance-budget';

test('snapshot inside default budgets has no violations', () => {
  assert.deepEqual(inspectRuntimeBudget({ frameMs: 16.7, activeEntities: 90, enemies: 18, effects: 30 }), []);
});

test('over-budget metrics are reported with warning and critical severity', () => {
  const result = inspectRuntimeBudget({ frameMs: 40, activeEntities: 210, enemies: 20, effects: 30 });
  assert.equal(result.length, 2);
  assert.equal(result.find(item => item.metric === 'frameMs')?.severity, 'warning');
  assert.equal(result.find(item => item.metric === 'activeEntities')?.severity, 'critical');
});

test('invalid runtime samples are treated as critical', () => {
  const result = inspectRuntimeBudget({ frameMs: Number.NaN, activeEntities: -1, enemies: 0, effects: 0 });
  assert.equal(result.length, 2);
  assert.ok(result.every(item => item.severity === 'critical'));
});

test('custom budgets are supported', () => {
  assert.equal(
    inspectRuntimeBudget({ frameMs: 20, activeEntities: 20, enemies: 10, effects: 10 }, {
      ...DEFAULT_RUNTIME_BUDGET,
      targetFrameMs: 10
    }).some(item => item.metric === 'frameMs'),
    true
  );
});
