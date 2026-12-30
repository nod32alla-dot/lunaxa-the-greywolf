import test from 'node:test';
import assert from 'node:assert/strict';
import { chunkKey, planActiveChunks } from '../src/world/streaming';

test('viewport selects every intersecting chunk in stable row-major order', () => {
  const chunks = planActiveChunks(
    { left: 300, top: 300, right: 600, bottom: 600 },
    { width: 1024, height: 1024 },
    256,
    0
  );
  assert.deepEqual(chunks.map(chunk => chunk.key), ['1:1', '2:1', '1:2', '2:2']);
});

test('preload margin expands the active area and clamps it to world bounds', () => {
  const chunks = planActiveChunks(
    { left: 0, top: 0, right: 100, bottom: 100 },
    { width: 512, height: 512 },
    256,
    1
  );
  assert.deepEqual(chunks.map(chunk => chunk.key), ['0:0', '1:0', '0:1', '1:1']);
});

test('partial edge chunks remain addressable', () => {
  const chunks = planActiveChunks(
    { left: 500, top: 500, right: 600, bottom: 600 },
    { width: 600, height: 600 },
    256,
    0
  );
  assert.deepEqual(chunks.map(chunk => chunk.key), ['1:1', '2:1', '1:2', '2:2']);
});

test('invalid world and chunk inputs return an empty plan', () => {
  assert.deepEqual(planActiveChunks({ left: 10, top: 0, right: 0, bottom: 10 }, { width: 100, height: 100 }, 20), []);
  assert.deepEqual(planActiveChunks({ left: 0, top: 0, right: 10, bottom: 10 }, { width: 100, height: 100 }, 0), []);
});

test('chunk keys reject negative and fractional coordinates', () => {
  assert.equal(chunkKey(2, 3), '2:3');
  assert.equal(chunkKey(-1, 3), '');
  assert.equal(chunkKey(2.5, 3), '');
});
