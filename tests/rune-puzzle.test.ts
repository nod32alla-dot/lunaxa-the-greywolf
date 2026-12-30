import test from 'node:test';
import assert from 'node:assert/strict';
import { advanceRunePuzzle } from '../src/world/rune-puzzle';

test('ruin glyph sequence advances only in the required order',()=>{assert.deepEqual(advanceRunePuzzle(0,2),{progress:1,solved:false,reset:false});assert.deepEqual(advanceRunePuzzle(1,1),{progress:2,solved:false,reset:false});assert.deepEqual(advanceRunePuzzle(2,3),{progress:3,solved:true,reset:false})});
test('wrong glyph resets the puzzle without unlocking it',()=>{assert.deepEqual(advanceRunePuzzle(1,3),{progress:0,solved:false,reset:true})});
test('invalid progress is clamped before evaluating the next glyph',()=>{assert.deepEqual(advanceRunePuzzle(99,2),{progress:0,solved:false,reset:true})});
