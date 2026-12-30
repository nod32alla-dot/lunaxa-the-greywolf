import test from 'node:test';
import assert from 'node:assert/strict';
import { validateRegionContract, type RegionSceneContract } from '../src/world/region-contract';

const base: RegionSceneContract = {
  id:'frosthollow', bounds:{x:0,y:0,width:1000,height:800}, tilemapKey:'frosthollow-map', collisionLayer:'collision',
  exits:[{id:'east-road',targetRegion:'whispering-wood',x:980,y:400}],
  spawns:[{id:'mara',kind:'npc',x:200,y:300},{id:'wolf-a',kind:'enemy',x:700,y:500}]
};

test('valid region scene contract passes',()=>assert.deepEqual(validateRegionContract(base),[]));
test('duplicate ids and out-of-bounds positions are reported',()=>{
  const invalid: RegionSceneContract={...base,spawns:[...base.spawns,{id:'mara',kind:'npc',x:1200,y:10}]};
  const errors=validateRegionContract(invalid);
  assert.ok(errors.some(x=>x.includes('duplicate region object id')));
  assert.ok(errors.some(x=>x.includes('outside region bounds')));
});
