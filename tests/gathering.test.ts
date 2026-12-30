import test from 'node:test';
import assert from 'node:assert/strict';
import { FRONTIER_RESOURCES, gatherNode } from '../src/world/gathering';

test('resource node can be gathered once and preserves unrelated flags', () => {
  const first = gatherNode({ questAccepted: true }, 'forest-ore-01');
  assert.equal(first.gathered, true);
  assert.equal(first.flags.questAccepted, true);
  assert.equal(first.flags['forest-ore-01'], true);
  const second = gatherNode(first.flags, 'forest-ore-01');
  assert.equal(second.gathered, false);
  assert.deepEqual(second.flags, first.flags);
});

test('gathering never mutates the original save flags', () => {
  const flags = { existing: true };
  gatherNode(flags, 'frosthollow-herb-01');
  assert.deepEqual(flags, { existing: true });
});

test('frontier resource catalogue uses unique persistent ids and positive yields', () => {
  const ids = FRONTIER_RESOURCES.map(node => node.id);
  assert.equal(new Set(ids).size, ids.length);
  assert.ok(FRONTIER_RESOURCES.every(node => node.amount > 0 && node.material.length > 0));
});

test('resource gathering XP distinguishes materials and scales modestly with yield', async () => {
  const { resourceGatherXp } = await import('../src/world/gathering');
  assert.equal(resourceGatherXp('Wild Herb', 1), 6);
  assert.equal(resourceGatherXp('Wild Herb', 2), 9);
  assert.equal(resourceGatherXp('Iron Ore', 1), 10);
  assert.equal(resourceGatherXp('Ancient Shard', 1), 14);
  assert.equal(resourceGatherXp('Unknown', 1), 4);
  assert.equal(resourceGatherXp('Iron Ore', 0), 0);
  assert.equal(resourceGatherXp('Iron Ore', -1), 0);
  assert.equal(resourceGatherXp('Iron Ore', 99), 24);
});
