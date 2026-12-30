import test from 'node:test';
import assert from 'node:assert/strict';
import { updatePerception } from '../src/enemies/perception';
const enemy={x:0,y:0}, player={x:100,y:0};
test('visible player is acquired and remembered',()=>{const r=updatePerception({enemy,player,previous:{alerted:false,memory:0},dt:.1,visible:true});assert.equal(r.detectedNow,true);assert.equal(r.state.alerted,true);assert.deepEqual(r.target,player)});
test('sound can trigger investigation without line of sight',()=>{const r=updatePerception({enemy,player:{x:350,y:0},previous:{alerted:false,memory:0},dt:.1,visible:false});assert.equal(r.state.alerted,true);assert.deepEqual(r.target,{x:350,y:0})});
test('memory decays and eventually clears last known position',()=>{const r=updatePerception({enemy,player,previous:{alerted:true,lastKnown:player,memory:.2},dt:.25,visible:false,sightRange:50,hearingRange:50});assert.equal(r.state.alerted,false);assert.equal(r.target,undefined)});
test('dt is bounded and negative values do not extend memory',()=>{const r=updatePerception({enemy,player,previous:{alerted:true,lastKnown:player,memory:1},dt:-2,visible:false,sightRange:10,hearingRange:10});assert.equal(r.state.memory,1)});
