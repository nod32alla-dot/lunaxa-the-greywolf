import type { Item, Slot } from '../persistence/save';
export interface SalvageState { inventory: Item[]; equipped: Record<Slot,string>; gold: number }
export interface SalvageResult { state: SalvageState; salvaged: boolean; crowns: number; reason: 'salvaged'|'missing'|'equipped' }
/** Salvage only owned, unequipped gear; award 40% of its listed value, rounded down. */
export function salvageItem(state: SalvageState, itemId: string): SalvageResult {
  const index=state.inventory.findIndex(item=>item.id===itemId);
  if(index<0)return {state:{...state,inventory:[...state.inventory],equipped:{...state.equipped}},salvaged:false,crowns:0,reason:'missing'};
  const item=state.inventory[index];
  if(state.equipped[item.slot]===item.id)return {state:{...state,inventory:[...state.inventory],equipped:{...state.equipped}},salvaged:false,crowns:0,reason:'equipped'};
  const crowns=Math.max(1,Math.floor(Math.max(0,item.value)*0.4));
  return {state:{...state,inventory:state.inventory.filter(entry=>entry.id!==itemId),equipped:{...state.equipped},gold:state.gold+crowns},salvaged:true,crowns,reason:'salvaged'};
}
