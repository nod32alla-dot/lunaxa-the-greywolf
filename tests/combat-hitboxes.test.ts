import test from 'node:test';
import assert from 'node:assert/strict';
import { resolveStrike } from '../src/combat/hitboxes';

const strike = {
  attackId: 'swing-1',
  origin: { x: 0, y: 0 },
  facing: { x: 1, y: 0 },
  reach: 80,
  halfAngleRadians: Math.PI / 4,
  damage: 20
};

test('strike resolves front-facing targets and rejects targets behind', () => {
  const result = resolveStrike(strike, [
    { id: 'front', x: 40, y: 5 },
    { id: 'behind', x: -20, y: 0 }
  ]);
  assert.deepEqual(result.hitIds, ['front']);
});

test('one attack cannot hit the same target on repeated active ticks', () => {
  const first = resolveStrike(strike, [{ id: 'wolf', x: 30, y: 0 }]);
  const second = resolveStrike(strike, [{ id: 'wolf', x: 30, y: 0 }], first.ledger);
  assert.deepEqual(first.hitIds, ['wolf']);
  assert.deepEqual(second.hitIds, []);
});

test('different attack identifiers can hit the same target', () => {
  const first = resolveStrike(strike, [{ id: 'wolf', x: 30, y: 0 }]);
  const second = resolveStrike({ ...strike, attackId: 'swing-2' }, [{ id: 'wolf', x: 30, y: 0 }], first.ledger);
  assert.deepEqual(second.hitIds, ['wolf']);
});

test('dead targets and duplicate target identifiers are ignored', () => {
  const result = resolveStrike(strike, [
    { id: 'dead', x: 20, y: 0, alive: false },
    { id: 'wolf', x: 20, y: 0 },
    { id: 'wolf', x: 25, y: 0 }
  ]);
  assert.deepEqual(result.hitIds, ['wolf']);
});

test('invalid strikes and zero facing vectors safely resolve no hits', () => {
  assert.deepEqual(resolveStrike({ ...strike, attackId: ' ' }, [{ id: 'wolf', x: 2, y: 0 }]).hitIds, []);
  assert.deepEqual(resolveStrike({ ...strike, facing: { x: 0, y: 0 } }, [{ id: 'wolf', x: 2, y: 0 }]).hitIds, []);
});
