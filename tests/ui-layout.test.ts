import test from 'node:test';
import assert from 'node:assert/strict';
import { layoutForViewport } from '../src/ui/layout';
test('compact viewport enables touch controls and smaller margins',()=>{const r=layoutForViewport({width:390,height:844});assert.equal(r.compact,true);assert.equal(r.touchControls,true);assert.equal(r.hudMargin,12)});
test('desktop viewport keeps full layout',()=>{const r=layoutForViewport({width:1280,height:720});assert.equal(r.compact,false);assert.equal(r.touchControls,false);assert.equal(r.scale,1)});
test('invalid viewport uses safe defaults',()=>{assert.equal(layoutForViewport({width:Number.NaN,height:Number.NaN}).scale,1)});
