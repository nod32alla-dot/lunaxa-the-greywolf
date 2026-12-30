import test from 'node:test';
import assert from 'node:assert/strict';
import { resolveTravel } from '../src/world/travel';
test('connected destinations resolve to their declared entry points',()=>{assert.deepEqual(resolveTravel('frosthollow','whispering-wood'),{ok:true,destination:'whispering-wood',spawn:{x:1000,y:400}})});
test('unconnected destination is rejected',()=>{assert.deepEqual(resolveTravel('frosthollow','old-ruins'),{ok:false,reason:'not-connected'})});
