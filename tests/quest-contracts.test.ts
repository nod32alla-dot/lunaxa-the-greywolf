import test from 'node:test';
import assert from 'node:assert/strict';
import { acceptContract, advanceContract, claimContractReward, createContractProgress, isContractComplete, validateContract, type ContractDefinition } from '../src/quests/contracts';

const definition: ContractDefinition = {
  id: 'woodland-clearance',
  title: 'Woodland Clearance',
  objectives: [
    { id: 'wolves', kind: 'kill', target: 'Frostfang Wolf', required: 2 },
    { id: 'herbs', kind: 'gather', target: 'Wild Herb', required: 1 }
  ],
  reward: { gold: 25, xp: 40, materials: { 'Iron Ore': 1 } }
};

test('contract definition is validated and progress starts inactive', () => {
  assert.deepEqual(validateContract(definition), []);
  assert.deepEqual(createContractProgress(), { accepted: false, claimed: false, counts: {} });
});

test('progress cannot advance before acceptance and objective counts are capped', () => {
  const initial = createContractProgress();
  assert.equal(advanceContract(definition, initial, 'wolves', 2).changed, false);
  const accepted = acceptContract(initial).progress;
  const progress = advanceContract(definition, accepted, 'wolves', 10).progress;
  assert.equal(progress.counts.wolves, 2);
  assert.equal(advanceContract(definition, progress, 'unknown').changed, false);
});

test('claim requires all objectives and can only succeed once', () => {
  let progress = acceptContract(createContractProgress()).progress;
  progress = advanceContract(definition, progress, 'wolves', 2).progress;
  assert.equal(isContractComplete(definition, progress), false);
  assert.equal(claimContractReward(definition, progress).reward, null);
  progress = advanceContract(definition, progress, 'herbs', 1).progress;
  const claimed = claimContractReward(definition, progress);
  assert.deepEqual(claimed.reward, definition.reward);
  assert.equal(claimed.progress.claimed, true);
  assert.equal(claimContractReward(definition, claimed.progress).reward, null);
});

test('re-accepting a contract is idempotent', () => {
  const accepted = acceptContract(createContractProgress());
  const repeated = acceptContract(accepted.progress);
  assert.equal(accepted.changed, true);
  assert.equal(repeated.changed, false);
});
