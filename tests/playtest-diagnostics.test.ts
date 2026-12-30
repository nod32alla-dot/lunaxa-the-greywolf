import test from 'node:test';
import assert from 'node:assert/strict';
import { createPlaytestDiagnostics } from '../src/qa/diagnostics';

test('diagnostics expose serializable player, quest and entity state', () => {
  const snapshot = createPlaytestDiagnostics({
    frame: 12,
    score: 35,
    complete: false,
    player: { x: 10, y: 20, hp: 80, maxHp: 100, level: 2, region: 'frosthollow' },
    entities: [{ id: 'mara', kind: 'npc', label: 'Mara', x: 15, y: 20, active: true }],
    quest: 'investigating',
    objective: 'Find the dispatch',
    goal: { label: 'Dispatch', x: 1905, y: 625 }
  });
  assert.equal(snapshot.frame, 12);
  assert.equal(snapshot.player.region, 'frosthollow');
  assert.equal(snapshot.entities[0].label, 'Mara');
  assert.deepEqual(snapshot.goal, { label: 'Dispatch', x: 1905, y: 625 });
  assert.doesNotThrow(() => JSON.stringify(snapshot));
});

test('invalid entity coordinates and invalid goal positions are omitted', () => {
  const snapshot = createPlaytestDiagnostics({
    frame: -1,
    score: Number.NaN,
    complete: false,
    player: { x: Number.NaN, y: 1, hp: -1, maxHp: 0, level: 0 },
    entities: [{ id: 'bad', kind: 'enemy', label: 'bad', x: Number.NaN, y: 0, active: true }],
    quest: 'available',
    objective: 'Talk to Mara',
    goal: { label: 'bad goal', x: 1, y: Number.POSITIVE_INFINITY }
  });
  assert.equal(snapshot.frame, 0);
  assert.equal(snapshot.score, 0);
  assert.equal(snapshot.player.x, 0);
  assert.equal(snapshot.player.hp, 0);
  assert.equal(snapshot.player.maxHp, 1);
  assert.equal(snapshot.entities.length, 0);
  assert.equal('goal' in snapshot, false);
});
