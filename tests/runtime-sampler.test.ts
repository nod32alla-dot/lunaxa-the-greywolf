import test from 'node:test';
import assert from 'node:assert/strict';
import { RuntimeSampler } from '../src/qa/runtime-sampler';

test('reports bounded rolling frame-time percentiles and entity peaks', () => {
 const sampler = new RuntimeSampler(4);
 [16,17,18,40,50].forEach(frameMs=>sampler.record({frameMs,activeEntities:12,enemies:3,effects:2}));
 const report=sampler.snapshot();
 assert.equal(report.sampleCount,4);
 assert.equal(report.p50FrameMs,40);
 assert.equal(report.p95FrameMs,50);
 assert.equal(report.peakEntities,12);
 assert.equal(report.peakEnemies,3);
});
test('invalid values are safely clamped and empty sampler is stable', () => {
 const sampler = new RuntimeSampler();
 sampler.record({frameMs:Number.NaN,activeEntities:-2,enemies:1.4,effects:0});
 const report=sampler.snapshot();
 assert.equal(report.sampleCount,1);
 assert.equal(report.averageFrameMs,0);
 assert.equal(report.peakEntities,0);
 assert.equal(report.peakEnemies,1);
 assert.equal(report.estimatedFps,0);
});
test('clear resets the sample window', () => {
 const sampler=new RuntimeSampler();
 sampler.record({frameMs:20,activeEntities:1,enemies:0,effects:0});
 sampler.clear();
 assert.equal(sampler.snapshot().sampleCount,0);
});
test('capacity must be a positive integer', () => {
 assert.throws(()=>new RuntimeSampler(0),RangeError);
});
