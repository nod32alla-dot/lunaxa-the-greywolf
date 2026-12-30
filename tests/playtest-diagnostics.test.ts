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
  assert.deepEqual(snapshot.entities[0] && {
    dx: snapshot.entities[0].dx, dy: snapshot.entities[0].dy, distance: snapshot.entities[0].distance
  }, { dx: 5, dy: 0, distance: 5 });
  assert.deepEqual(snapshot.goal, {
    label: 'Dispatch', x: 1905, y: 625, dx: 1895, dy: 605, distance: Math.hypot(1895, 605)
  });
  assert.doesNotThrow(() => JSON.stringify(snapshot));
});

test('nearest active enemy, interactable and pickup are exposed independently', () => {
  const snapshot = createPlaytestDiagnostics({
    frame: 1, score: 0, complete: false,
    player: { x: 100, y: 100, hp: 50, maxHp: 50, level: 1 },
    entities: [
      { id: 'far-enemy', kind: 'enemy', label: 'Wolf', x: 180, y: 100, active: true, hp: 20 },
      { id: 'near-enemy', kind: 'enemy', label: 'Slime', x: 110, y: 100, active: true, hp: 5 },
      { id: 'inactive-enemy', kind: 'enemy', label: 'Dead', x: 101, y: 100, active: false },
      { id: 'mara', kind: 'interactable', label: 'Mara', x: 100, y: 120, active: true },
      { id: 'coin', kind: 'pickup', label: 'Gold', x: 103, y: 104, active: true }
    ],
    quest: 'available', objective: 'Talk to Mara'
  });
  assert.equal(snapshot.nearestEnemy?.id, 'near-enemy');
  assert.equal(snapshot.nearestEnemy?.distance, 10);
  assert.equal(snapshot.nearestInteractable?.id, 'mara');
  assert.equal(snapshot.nearestPickup?.id, 'coin');
  assert.equal(snapshot.nearestPickup?.dx, 3);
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
  assert.equal('nearestEnemy' in snapshot, false);
});
