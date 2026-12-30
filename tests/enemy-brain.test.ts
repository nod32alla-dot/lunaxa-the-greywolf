import test from 'node:test';
import assert from 'node:assert/strict';
import { createEnemyBrain, staggerEnemy, tickEnemyBrain } from '../src/enemies/brain';

test('enemy notices, investigates and pursues at distance', () => {
  const result = tickEnemyBrain(createEnemyBrain(), 250, 0.05);
  assert.equal(result.brain.state, 'pursue');
  assert.equal(result.moveSpeed, 58);
});

test('enemy telegraphs before attacking and enters recovery', () => {
  let brain = tickEnemyBrain(createEnemyBrain(), 100, 0.05).brain;
  assert.equal(brain.state, 'windup');
  for (let i = 0; i < 9; i++) brain = tickEnemyBrain(brain, 100, 0.05).brain;
  assert.equal(brain.state, 'attack');
  assert.equal(brain.attackReady, false);
  for (let i = 0; i < 3; i++) brain = tickEnemyBrain(brain, 100, 0.05).brain;
  assert.equal(brain.state, 'recovery');
});

test('stagger interrupts and delays pursuit', () => {
  let brain = staggerEnemy(createEnemyBrain(), 0.2);
  assert.equal(brain.state, 'stagger');
  for (let i = 0; i < 4; i++) brain = tickEnemyBrain(brain, 100, 0.05).brain;
  assert.equal(brain.state, 'pursue');
});

test('low-health enemy retreats from close range', () => {
  const result = tickEnemyBrain(createEnemyBrain(), 80, 0.05, 0.1);
  assert.equal(result.brain.state, 'retreat');
  assert.equal(result.moveSpeed, 82);
});

test('dead enemies never move or attack', () => {
  const result = tickEnemyBrain({ state: 'dead', timer: 0, attackReady: false }, 10, 0.05, 0);
  assert.equal(result.moveSpeed, 0);
  assert.equal(result.attackNow, false);
});
