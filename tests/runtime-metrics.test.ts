import test from 'node:test';
import assert from 'node:assert/strict';
import { summarizeRuntime } from '../src/qa/runtime-metrics';

test('runtime summary reports average, p95, max and budget violations',()=>{
  const summary=summarizeRuntime([{frameMs:10,activeEnemies:2,activeNpcs:3,activeEffects:1},{frameMs:20,activeEnemies:1,activeNpcs:2,activeEffects:0},{frameMs:30,activeEnemies:0,activeNpcs:1,activeEffects:0}]);
  assert.equal(summary.averageFrameMs,20);
  assert.equal(summary.p95FrameMs,30);
  assert.equal(summary.maxFrameMs,30);
  assert.equal(summary.averageActiveEntities,10/3);
  assert.equal(summary.overBudgetFrames,2);
});
test('empty sample windows are safe',()=>assert.equal(summarizeRuntime([]).samples,0));
