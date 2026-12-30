import type { Item } from '../persistence/save';
export interface EquipmentStats { weaponDamage: number; armourDefence: number; xpMultiplier: number; killHealFraction: number; dodgeEmpowersStrike: boolean }
/** Apply each equipment passive only in the slot and rarity where it is defined. */
export function equipmentStats(items: Partial<Record<'weapon'|'armour'|'charm', Item|undefined>>): EquipmentStats {
  const weapon=items.weapon, armour=items.armour, charm=items.charm;
  return {
    weaponDamage: Math.max(0, weapon?.damage || 0),
    armourDefence: Math.max(0, armour?.defence || 0),
    xpMultiplier: charm?.rarity === 'Rare' ? 1.05 : 1,
    killHealFraction: charm?.rarity === 'Legendary' ? 0.04 : 0,
    dodgeEmpowersStrike: charm?.rarity === 'Mythic'
  };
}
