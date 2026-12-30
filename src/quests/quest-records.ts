export type QuestRecord = Readonly<{ id: string; status: 'locked'|'available'|'active'|'complete'|'claimed'; objectives: Readonly<Record<string,number>>; updatedAt: number }>;
export type QuestSaveV1 = Readonly<{ version: 1; quests: Readonly<Record<string,QuestRecord>> }>;

export function createQuestSave(): QuestSaveV1 { return { version:1, quests:{} }; }

export function migrateQuestSave(input: unknown): QuestSaveV1 {
  if (!input || typeof input !== 'object') return createQuestSave();
  const value=input as Record<string,unknown>;
  if (value.version===1 && value.quests && typeof value.quests==='object') {
    const quests: Record<string,QuestRecord>={};
    for (const [id,raw] of Object.entries(value.quests as Record<string,unknown>)) {
      if (!raw || typeof raw!=='object') continue;
      const q=raw as Record<string,unknown>;
      const statuses=['locked','available','active','complete','claimed'];
      if (typeof q.id!=='string' || !statuses.includes(String(q.status)) || !q.objectives || typeof q.objectives!=='object') continue;
      const objectives: Record<string,number>={};
      for (const [key,count] of Object.entries(q.objectives as Record<string,unknown>)) if (Number.isFinite(count) && Number(count)>=0) objectives[key]=Math.floor(Number(count));
      quests[id]={id:q.id,status:q.status as QuestRecord['status'],objectives,updatedAt:Number.isFinite(q.updatedAt)?Number(q.updatedAt):0};
    }
    return {version:1,quests};
  }
  return createQuestSave();
}

export function setQuestStatus(save: QuestSaveV1, id: string, status: QuestRecord['status'], now: number): QuestSaveV1 {
  if (!id.trim() || !Number.isFinite(now)) return save;
  const prior=save.quests[id];
  const next: QuestRecord={id,status,objectives:prior?.objectives??{},updatedAt:now};
  return {version:1,quests:{...save.quests,[id]:next}};
}
