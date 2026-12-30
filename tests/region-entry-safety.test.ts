import test from 'node:test';
import assert from 'node:assert/strict';
import { AREAS } from '../src/world/areas';

// These are the six enemies seeded by GameScene.create() in the first playable build.
const SEEDED_ENEMY_SPAWNS = [
  { x: 1020, y: 850 },
  { x: 1280, y: 610 },
  { x: 1510, y: 1050 },
  { x: 1740, y: 1180 },
  { x: 2050, y: 720 },
  { x: 2200, y: 860 }
] as const;

test('every region entry gives the player space from seeded hostile spawns', () => {
  for (const area of AREAS) {
    for (const enemy of SEEDED_ENEMY_SPAWNS) {
      const distance = Math.hypot(area.entry.x - enemy.x, area.entry.y - enemy.y);
      assert.ok(
        distance > 320,
        `${area.name} entry is only ${Math.round(distance)}px from an enemy spawn`
      );
    }
  }
});

test('the region entries remain inside their declared bounds', () => {
  for (const area of AREAS) {
    assert.ok(area.entry.x >= area.bounds.left && area.entry.x <= area.bounds.right);
    assert.ok(area.entry.y >= area.bounds.top && area.entry.y <= area.bounds.bottom);
  }
});
