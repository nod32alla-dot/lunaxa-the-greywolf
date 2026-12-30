import test from 'node:test';
import assert from 'node:assert/strict';
import { entitiesForRegion, shouldSimulateInRegion } from '../src/world/region-simulation';

test('only the active player region is simulated', () => {
  assert.equal(shouldSimulateInRegion('frosthollow', 'frosthollow'), true);
  assert.equal(shouldSimulateInRegion('frosthollow', 'whispering-wood'), false);
  assert.equal(shouldSimulateInRegion(undefined, 'frosthollow'), false);
  assert.equal(shouldSimulateInRegion('frosthollow', undefined), false);
});

test('region filtering preserves all active-region entities and source order', () => {
  const entities = [
    { id: 'wolf-1', region: 'whispering-wood' },
    { id: 'guard', region: 'frosthollow' },
    { id: 'wolf-2', region: 'whispering-wood' }
  ];
  assert.deepEqual(
    entitiesForRegion(entities, 'whispering-wood', entity => entity.region).map(entity => entity.id),
    ['wolf-1', 'wolf-2']
  );
});

test('unknown player region safely disables regional simulation', () => {
  assert.deepEqual(entitiesForRegion([{ region: 'frosthollow' }], undefined, entity => entity.region), []);
});
