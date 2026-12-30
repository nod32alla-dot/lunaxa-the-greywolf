import test from 'node:test';
import assert from 'node:assert/strict';
import { createEnemyBrain, tickEnemyBrain } from '../src/enemies/brain';
import { enemyArchetype } from '../src/enemies/archetypes';

test('Frostfangs close quickly and telegraph a short attack',()=>{const p=enemyArchetype(1);const d=tickEnemyBrain(createEnemyBrain(),p.attackRange-1,.05,1,p);assert.equal(d.brain.state,'windup');assert.equal(d.brain.timer,.32);});
test('Mire Stalkers use a slower, longer-reaching ambush',()=>{const p=enemyArchetype(2);const d=tickEnemyBrain(createEnemyBrain(),p.attackRange,.05,1,p);assert.equal(d.brain.timer,.62);assert.equal(d.moveSpeed,0);});
test('Ashbound Scouts pursue faster than other archetypes',()=>{const p=enemyArchetype(3);const d=tickEnemyBrain(createEnemyBrain(),180,.05,1,p);assert.equal(d.moveSpeed,98);});
test('Hollow Wardens telegraph heavy attacks and recover slowly',()=>{const p=enemyArchetype(4);let b=tickEnemyBrain(createEnemyBrain(),p.attackRange,.05,1,p).brain;assert.equal(b.timer,.9);for(let i=0;i<18;i++)b=tickEnemyBrain(b,p.attackRange,.05,1,p).brain;assert.equal(b.state,'attack');for(let i=0;i<3;i++)b=tickEnemyBrain(b,p.attackRange,.05,1,p).brain;assert.equal(b.state,'recovery');assert.equal(b.timer,1.05);});

test('Ashbound Scouts retreat when the player closes inside their preferred spacing',()=>{const p=enemyArchetype(3);const d=tickEnemyBrain(createEnemyBrain(),80,.05,1,p);assert.equal(d.brain.state,'retreat');assert.equal(d.moveSpeed,112);});
