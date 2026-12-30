import type { EnemyTuning } from './brain';
export type EnemyArchetype = EnemyTuning & {
  id: 'frostfang' | 'mire-stalker' | 'ashbound-scout' | 'hollow-warden';
  name: string; maxHp: number; speed: number; damage: number; tint: number; xp: number; gold: number;
};
export const ENEMY_ARCHETYPES: readonly EnemyArchetype[] = [
  { id:'frostfang',name:'Frostfang Wolf',maxHp:34,speed:66,damage:8,tint:0x9b9f98,xp:35,gold:5,preferredRange:72,attackRange:88,windup:0.32,recovery:0.42,style:'hunter' },
  { id:'mire-stalker',name:'Mire Stalker',maxHp:54,speed:48,damage:12,tint:0x687d68,xp:55,gold:8,preferredRange:80,attackRange:104,windup:0.62,recovery:0.82,style:'ambusher' },
  { id:'ashbound-scout',name:'Ashbound Scout',maxHp:42,speed:88,damage:10,tint:0xb47755,xp:48,gold:7,preferredRange:125,attackRange:132,windup:0.24,recovery:0.58,style:'skirmisher' },
  { id:'hollow-warden',name:'Hollow Warden',maxHp:112,speed:32,damage:19,tint:0x777c88,xp:120,gold:18,preferredRange:86,attackRange:98,windup:0.9,recovery:1.05,style:'brute' }
] as const;
export function enemyArchetype(tier:number):EnemyArchetype { return ENEMY_ARCHETYPES[Math.max(0,Math.min(ENEMY_ARCHETYPES.length-1,Math.floor(tier)-1))]; }
