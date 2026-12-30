import test from 'node:test';
import assert from 'node:assert/strict';
import { salvageItem } from '../src/rpg/salvage';
import type { Item } from '../src/persistence/save';
const blade:Item={id:'blade',name:'Wayfarer Blade',slot:'weapon',rarity:'Common',damage:8,bonus:'Plain',value:20,desc:'A blade'};
const base={inventory:[blade],equipped:{weapon:'',armour:'',charm:''},gold:10};
test('salvages unequipped gear for forty percent value',()=>{const r=salvageItem(base,'blade');assert.equal(r.salvaged,true);assert.equal(r.crowns,8);assert.equal(r.state.gold,18);assert.equal(r.state.inventory.length,0);assert.equal(base.inventory.length,1)});
test('equipped gear cannot be salvaged',()=>{const r=salvageItem({...base,equipped:{weapon:'blade',armour:'',charm:''}},'blade');assert.equal(r.reason,'equipped');assert.equal(r.state.inventory.length,1);assert.equal(r.state.gold,10)});
test('unknown item cannot create crowns',()=>{const r=salvageItem(base,'missing');assert.equal(r.reason,'missing');assert.equal(r.crowns,0);assert.equal(r.state.gold,10)});
