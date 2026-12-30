import test from 'node:test';
import assert from 'node:assert/strict';
import { areaAt, areaById, canTravel, validateAreaGraph } from '../src/world/areas';
import { resolveTravel } from '../src/world/travel';

test('Buried Road is a distinct region with a valid reciprocal route to the Old Ruins', () => {
  const dungeon = areaById('buried-road');
  assert.equal(dungeon.name, 'The Buried Road');
  assert.equal(canTravel('old-ruins', 'buried-road'), true);
  assert.equal(canTravel('buried-road', 'old-ruins'), true);
  assert.deepEqual(validateAreaGraph(), []);
});

test('Buried Road travel resolves to its own entry point', () => {
  assert.deepEqual(resolveTravel('old-ruins', 'buried-road'), {
    ok: true, destination: 'buried-road', spawn: { x: 2790, y: 940 }
  });
});

test('the dungeon entry is classified as Buried Road rather than the existing cavern', () => {
  assert.equal(areaAt(2790, 940)?.id, 'buried-road');
});
