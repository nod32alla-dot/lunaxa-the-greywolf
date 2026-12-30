import test from 'node:test';
import assert from 'node:assert/strict';
import { equipmentStats } from '../src/rpg/equipment';
import type { Item } from '../src/persistence/save';
const item=(slot:Item['slot'],rarity:Item['rarity'],extra:Partial<Item>={}):Item=>({id:'x',name:'Test',slot,rarity,...extra});
test('weapon damage and armour defence come only from their matching slots',()=>{
 const s=equipmentStats({weapon:item('weapon','Common',{damage:12}),armour:item('armour','Uncommon',{defence:5}),charm:item('charm','Common',{damage:99,defence:99})});
 assert.equal(s.weaponDamage,12);assert.equal(s.armourDefence,5);
});
test('rare experience bonus belongs to a rare charm only',()=>{
 assert.equal(equipmentStats({weapon:item('weapon','Rare',{damage:10})}).xpMultiplier,1);
 assert.equal(equipmentStats({charm:item('charm','Rare')}).xpMultiplier,1.05);
});
test('legendary healing and mythic dodge passives belong to charms',()=>{
 assert.equal(equipmentStats({weapon:item('weapon','Legendary',{damage:10})}).killHealFraction,0);
 assert.equal(equipmentStats({charm:item('charm','Legendary')}).killHealFraction,0.04);
 assert.equal(equipmentStats({armour:item('armour','Mythic',{defence:8})}).dodgeEmpowersStrike,false);
 assert.equal(equipmentStats({charm:item('charm','Mythic')}).dodgeEmpowersStrike,true);
});
