import test from 'node:test';
import assert from 'node:assert/strict';
import { completeObjective } from '../src/quests/objectives';
test('objective completion is idempotent and preserves flags',()=>{const base={dispatch:false,tracks:true};const first=completeObjective(base,'dispatch',['dispatch','tracks']);assert.equal(first.changed,true);assert.equal(first.completed,true);assert.equal(base.dispatch,false);const again=completeObjective(first.state,'dispatch',['dispatch','tracks']);assert.equal(again.changed,false);assert.equal(again.completed,true)});
test('empty objective key is rejected safely',()=>{const base={a:true};const r=completeObjective(base,'  ',['a']);assert.equal(r.changed,false);assert.equal(r.completed,true);assert.equal(r.state,base)});
