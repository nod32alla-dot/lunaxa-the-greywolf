import test from 'node:test';
import assert from 'node:assert/strict';
import { craftRecipe } from '../src/rpg/crafting';

test('healing draught recipe consumes herbs and creates a usable item', () => {
  const result = craftRecipe({ materials: { 'Wild Herb': 3 }, gold: 10, attack: 12 }, 'healing-draught');
  assert.equal(result.crafted, true);
  assert.equal(result.state.materials['Wild Herb'], 1);
  assert.equal(result.state.materials['Healing Draught'], 1);
  assert.equal(result.state.gold, 5);
});

test('greater draught requires both herbs and an ancient shard', () => {
  const missing = craftRecipe({ materials: { 'Wild Herb': 2 }, gold: 20, attack: 12 }, 'greater-draught');
  assert.equal(missing.crafted, false);
  assert.equal(missing.reason, 'materials');
  const result = craftRecipe({ materials: { 'Wild Herb': 2, 'Ancient Shard': 1 }, gold: 20, attack: 12 }, 'greater-draught');
  assert.equal(result.state.materials['Healing Draught'], 2);
  assert.equal(result.state.materials['Ancient Shard'], 0);
});

test('weapon temper increases attack and consumes exact costs', () => {
  const result = craftRecipe({ materials: { 'Iron Ore': 2 }, gold: 20, attack: 12 }, 'weapon-temper');
  assert.equal(result.crafted, true);
  assert.equal(result.state.attack, 15);
  assert.equal(result.state.materials['Iron Ore'], 0);
  assert.equal(result.state.gold, 0);
});

test('insufficient gold and unknown recipes fail without mutating inputs', () => {
  const state = { materials: { 'Wild Herb': 9 }, gold: 0, attack: 12 };
  const noGold = craftRecipe(state, 'healing-draught');
  assert.equal(noGold.reason, 'gold');
  const unknown = craftRecipe(state, 'unknown');
  assert.equal(unknown.reason, 'recipe');
  assert.deepEqual(state, { materials: { 'Wild Herb': 9 }, gold: 0, attack: 12 });
});
