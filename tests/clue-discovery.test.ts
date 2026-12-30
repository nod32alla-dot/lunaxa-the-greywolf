import test from 'node:test';
import assert from 'node:assert/strict';
import { discoverClue } from '../src/quests/clue-discovery';

test('first clue interaction records discovery', () => {
  const result = discoverClue({}, 'tracksFound');
  assert.equal(result.discovered, true);
  assert.equal(result.flags.tracksFound, true);
});

test('repeat clue interaction does not award another discovery', () => {
  const result = discoverClue({ tracksFound: true }, 'tracksFound');
  assert.equal(result.discovered, false);
  assert.equal(result.flags.tracksFound, true);
});

test('discovery preserves unrelated quest flags without mutating input', () => {
  const original = { dispatchFound: true };
  const result = discoverClue(original, 'watchtowerRead');
  assert.deepEqual(result.flags, { dispatchFound: true, watchtowerRead: true });
  assert.deepEqual(original, { dispatchFound: true });
});
