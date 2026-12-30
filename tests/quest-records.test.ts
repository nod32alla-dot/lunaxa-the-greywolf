import test from 'node:test';
import assert from 'node:assert/strict';
import { createQuestSave, migrateQuestSave, setQuestStatus } from '../src/quests/quest-records';

test('new quest save is versioned and empty',()=>assert.deepEqual(createQuestSave(),{version:1,quests:{}}));
test('migration sanitises malformed records and preserves valid progress',()=>{
  const save=migrateQuestSave({version:1,quests:{main:{id:'main',status:'active',objectives:{clue:2,bad:-1},updatedAt:50},broken:{status:'wrong'}}});
  assert.equal(save.quests.main.objectives.clue,2);
  assert.equal(save.quests.main.objectives.bad,undefined);
  assert.equal(save.quests.broken,undefined);
});
test('status changes preserve objective progress',()=>{
  const first=setQuestStatus(createQuestSave(),'main','active',100);
  const second=setQuestStatus({...first,quests:{...first.quests,main:{...first.quests.main,objectives:{clue:2}}}},'main','complete',200);
  assert.equal(second.quests.main.status,'complete');
  assert.equal(second.quests.main.objectives.clue,2);
});
