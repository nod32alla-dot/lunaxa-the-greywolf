import test from 'node:test';
import assert from 'node:assert/strict';
import { FIRST_ROAD_SENTINEL, FIRST_ROAD_INSCRIPTION } from '../src/enemies/first-road-sentinel';

test('First Road Sentinel is a distinct tier-four dungeon guardian', () => {
  assert.equal(FIRST_ROAD_SENTINEL.name, 'First Road Sentinel');
  assert.equal(FIRST_ROAD_SENTINEL.tier, 4);
  assert.ok(FIRST_ROAD_SENTINEL.hp > 500);
  assert.ok(FIRST_ROAD_SENTINEL.damage > 30);
});

test('guardian reward includes a unique relic and a defined progression reward', () => {
  assert.equal(FIRST_ROAD_SENTINEL.reward.relic, 'Roadwarden Core');
  assert.equal(FIRST_ROAD_SENTINEL.reward.gold, 180);
  assert.equal(FIRST_ROAD_SENTINEL.reward.xp, 220);
  assert.equal(FIRST_ROAD_SENTINEL.reward.materials['Ancient Shard'], 1);
});

test('the buried inscription establishes the road predating the five houses', () => {
  assert.match(FIRST_ROAD_INSCRIPTION, /before the five houses/i);
  assert.match(FIRST_ROAD_INSCRIPTION, /no crown could command it/i);
});
