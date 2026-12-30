import { MATTSON_HOMESTEAD } from '../world/homestead';
export type Rarity = 'Common' | 'Uncommon' | 'Rare' | 'Epic' | 'Legendary' | 'Mythic';
export type Slot = 'weapon' | 'armour' | 'charm';
export type Item = {
  id: string; name: string; slot: Slot; rarity: Rarity;
  damage?: number; defence?: number; crit?: number;
  bonus: string; value: number; desc: string;
};
export type PersistedContractProgress = { accepted: boolean; claimed: boolean; counts: Record<string, number> };
export type Save = {
  level: number; xp: number; skillPoints: number; gold: number;
  health: number; maxHealth: number; attack: number; defence: number;
  inventory: Item[]; equipped: Record<Slot, string>;
  materials: Record<string, number>; skills: Record<string, number>;
  quest: 'available' | 'investigating' | 'choice' | 'resolved';
  questChoice: string; reputation: Record<string, number>; npcTrust: Record<string, number>;
  flags: Record<string, boolean>; bestLevel: number; contractKills: number; playerX: number; playerY: number;
  contractProgress: Record<string, PersistedContractProgress>;
};
export const SAVE_KEY = 'lunaxa-save-v1';
export const createFreshSave = (): Save => ({
  level: 1, xp: 0, skillPoints: 0, gold: 35, health: 100, maxHealth: 100,
  attack: 12, defence: 1, inventory: [],
  equipped: { weapon: '', armour: '', charm: '' },
  materials: { 'Wolf Pelt': 0, 'Iron Ore': 0, 'Wild Herb': 0, 'Ancient Shard': 0 },
  skills: { edge: 0, quickstep: 0, tracker: 0, fieldcraft: 0 },
  quest: 'available', questChoice: '',
  npcTrust: { Mara: 0, Edrin: 0, Tomas: 0, Sella: 0, Sentinel: 0 },
  reputation: { Mattsons: 0, Auvranes: 0, 'Royal Guard': 0, 'Arcane Custody': 0, Netherwingers: 0 },
  flags: { homesteadStartMigrated: true }, bestLevel: 1, contractKills: 0, playerX: MATTSON_HOMESTEAD.start.x, playerY: MATTSON_HOMESTEAD.start.y,
  contractProgress: {}
});
const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);
const finite = (value: unknown, fallback: number, min = 0): number =>
  typeof value === 'number' && Number.isFinite(value) ? Math.max(min, value) : fallback;
const numericRecord = (value: unknown, fallback: Record<string, number>) => {
  const result = { ...fallback };
  if (isRecord(value)) for (const [key, amount] of Object.entries(value))
    if (typeof amount === 'number' && Number.isFinite(amount)) result[key] = amount;
  return result;
};
const booleanRecord = (value: unknown): Record<string, boolean> => {
  const result: Record<string, boolean> = {};
  if (isRecord(value)) for (const [key, flag] of Object.entries(value))
    if (typeof flag === 'boolean') result[key] = flag;
  return result;
};
const contractRecord = (value: unknown): Record<string, PersistedContractProgress> => {
  const result: Record<string, PersistedContractProgress> = {};
  if (!isRecord(value)) return result;
  for (const [id, raw] of Object.entries(value)) {
    if (!id.trim() || !isRecord(raw)) continue;
    const counts: Record<string, number> = {};
    if (isRecord(raw.counts)) for (const [key, amount] of Object.entries(raw.counts))
      if (typeof amount === 'number' && Number.isFinite(amount) && amount >= 0) counts[key] = Math.floor(amount);
    result[id] = { accepted: raw.accepted === true, claimed: raw.claimed === true, counts };
  }
  return result;
};
const validItem = (value: unknown): value is Item => {
  if (!isRecord(value)) return false;
  return typeof value.id === 'string' && typeof value.name === 'string' &&
    (value.slot === 'weapon' || value.slot === 'armour' || value.slot === 'charm') &&
    ['Common', 'Uncommon', 'Rare', 'Epic', 'Legendary', 'Mythic'].includes(String(value.rarity)) &&
    typeof value.bonus === 'string' && typeof value.desc === 'string' &&
    typeof value.value === 'number' && Number.isFinite(value.value);
};

/** Load and validate old or current saves, migrating the original single-contract flags. */
export function loadSave(serialized: string): Save {
  const defaults = createFreshSave();
  let raw: unknown;
  try { raw = JSON.parse(serialized); } catch { return defaults; }
  if (!isRecord(raw)) return defaults;
  const quest = raw.quest === 'investigating' || raw.quest === 'choice' || raw.quest === 'resolved'
    ? raw.quest : 'available';
  const inventory = Array.isArray(raw.inventory) ? raw.inventory.filter(validItem) : [];
  const equippedRaw = isRecord(raw.equipped) ? raw.equipped : {};
  const equipped = {
    weapon: typeof equippedRaw.weapon === 'string' ? equippedRaw.weapon : '',
    armour: typeof equippedRaw.armour === 'string' ? equippedRaw.armour : '',
    charm: typeof equippedRaw.charm === 'string' ? equippedRaw.charm : ''
  };
  const flags = booleanRecord(raw.flags);
  const migrateLegacyOpeningSpawn = flags.homesteadStartMigrated !== true && quest === 'available' &&
    (raw.playerX === undefined || raw.playerY === undefined || (raw.playerX === 520 && raw.playerY === 720));
  flags.homesteadStartMigrated = true;
  const contractProgress = contractRecord(raw.contractProgress);
  if (!contractProgress['woodland-clearance'] && flags.contract === true) {
    contractProgress['woodland-clearance'] = {
      accepted: true,
      claimed: flags.contractClaimed === true,
      counts: { wolves: Math.floor(finite(raw.contractKills, 0)) }
    };
  }
  const result: Save = {
    ...defaults,
    level: finite(raw.level, defaults.level, 1),
    xp: finite(raw.xp, defaults.xp),
    skillPoints: finite(raw.skillPoints, defaults.skillPoints),
    gold: finite(raw.gold, defaults.gold),
    health: finite(raw.health, defaults.health),
    maxHealth: finite(raw.maxHealth, defaults.maxHealth, 1),
    attack: finite(raw.attack, defaults.attack, 1),
    defence: finite(raw.defence, defaults.defence),
    inventory, equipped,
    materials: numericRecord(raw.materials, defaults.materials),
    skills: numericRecord(raw.skills, defaults.skills),
    quest,
    questChoice: typeof raw.questChoice === 'string' ? raw.questChoice : '',
    reputation: numericRecord(raw.reputation, defaults.reputation),
    npcTrust: numericRecord(raw.npcTrust, defaults.npcTrust),
    flags,
    bestLevel: finite(raw.bestLevel, defaults.bestLevel, 1),
    contractKills: finite(raw.contractKills, defaults.contractKills),
    playerX: migrateLegacyOpeningSpawn ? MATTSON_HOMESTEAD.start.x : finite(raw.playerX, defaults.playerX, 13),
    playerY: migrateLegacyOpeningSpawn ? MATTSON_HOMESTEAD.start.y : finite(raw.playerY, defaults.playerY, 13),
    contractProgress
  };
  result.health = Math.min(result.health, result.maxHealth);
  result.equipped.weapon = inventory.some(item => item.id === result.equipped.weapon && item.slot === 'weapon') ? result.equipped.weapon : '';
  result.equipped.armour = inventory.some(item => item.id === result.equipped.armour && item.slot === 'armour') ? result.equipped.armour : '';
  result.equipped.charm = inventory.some(item => item.id === result.equipped.charm && item.slot === 'charm') ? result.equipped.charm : '';
  return result;
}
