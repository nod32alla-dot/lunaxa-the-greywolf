import test from 'node:test';
import assert from 'node:assert/strict';
import { selectCharacterAnimation } from '../src/characters/animation';
const base={facing:'down' as const,moving:false,attacking:false,dodging:false,hurt:false,dead:false};
test('idle and walking animations loop',()=>{assert.equal(selectCharacterAnimation(base).key,'ray-idle-down');assert.equal(selectCharacterAnimation({...base,moving:true}).loop,true)});
test('combat and damage states override movement in priority order',()=>{assert.equal(selectCharacterAnimation({...base,moving:true,attacking:true}).key,'ray-attack-down');assert.equal(selectCharacterAnimation({...base,dodging:true,attacking:true}).key,'ray-dodge-down');assert.equal(selectCharacterAnimation({...base,hurt:true,dodging:true}).key,'ray-hurt-down');assert.equal(selectCharacterAnimation({...base,dead:true,hurt:true}).key,'ray-dead-down')});
test('facing is included in clip key',()=>{assert.equal(selectCharacterAnimation({...base,facing:'left'}).key,'ray-idle-left')});
