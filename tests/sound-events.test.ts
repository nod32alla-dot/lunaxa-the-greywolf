import test from 'node:test';
import assert from 'node:assert/strict';
import { createSoundEvent, hearSound } from '../src/enemies/sound-events';

test('sound event validates and expires', () => {
  const event = createSoundEvent({id:'arrow-impact',x:30,y:40,radius:100,createdAt:1000,lifetimeMs:500});
  assert.ok(event);
  assert.equal(hearSound({x:30,y:40},event,1200)?.confidence,1);
  assert.equal(hearSound({x:30,y:40},event,1501),undefined);
  assert.equal(createSoundEvent({id:'',x:0,y:0,radius:0,createdAt:0}),undefined);
});

test('enemies investigate the sound location, not the player location', () => {
  const event = createSoundEvent({id:'branch-snap',x:10,y:20,radius:100,createdAt:0});
  assert.ok(event);
  const heard = hearSound({x:40,y:60},event,100);
  assert.deepEqual(heard?.target,{x:10,y:20});
  assert.ok((heard?.confidence ?? 0) > 0);
  assert.equal(hearSound({x:500,y:500},event,100),undefined);
});
