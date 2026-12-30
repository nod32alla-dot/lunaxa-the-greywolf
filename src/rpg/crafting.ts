export type RecipeId = 'healing-draught' | 'greater-draught' | 'weapon-temper';
export type Recipe = {
  id: RecipeId;
  name: string;
  costs: Record<string, number>;
  gold: number;
  output?: { material: string; amount: number };
  attackBonus?: number;
  description: string;
};
export const RECIPES: Record<RecipeId, Recipe> = {
  'healing-draught': {
    id: 'healing-draught', name: 'Healing Draught',
    costs: { 'Wild Herb': 2 }, gold: 5,
    output: { material: 'Healing Draught', amount: 1 },
    description: 'Restore 45 health when used.'
  },
  'greater-draught': {
    id: 'greater-draught', name: 'Greater Draught',
    costs: { 'Wild Herb': 2, 'Ancient Shard': 1 }, gold: 12,
    output: { material: 'Healing Draught', amount: 2 },
    description: 'Distil two potent healing draughts.'
  },
  'weapon-temper': {
    id: 'weapon-temper', name: 'Weapon Temper',
    costs: { 'Iron Ore': 2 }, gold: 20,
    attackBonus: 3,
    description: 'Permanently increase base attack by 3.'
  }
};

export type CraftState = { materials: Record<string, number>; gold: number; attack: number };
export type CraftResult = { state: CraftState; crafted: boolean; reason?: 'materials' | 'gold' | 'recipe' };

export function craftRecipe(state: CraftState, id: string): CraftResult {
  if (!(id in RECIPES)) return { state: { ...state, materials: { ...state.materials } }, crafted: false, reason: 'recipe' };
  const recipe = RECIPES[id as RecipeId];
  if (state.gold < recipe.gold) return { state: { ...state, materials: { ...state.materials } }, crafted: false, reason: 'gold' };
  if (Object.entries(recipe.costs).some(([name, amount]) => (state.materials[name] || 0) < amount))
    return { state: { ...state, materials: { ...state.materials } }, crafted: false, reason: 'materials' };
  const materials = { ...state.materials };
  for (const [name, amount] of Object.entries(recipe.costs)) materials[name] = (materials[name] || 0) - amount;
  if (recipe.output) materials[recipe.output.material] = (materials[recipe.output.material] || 0) + recipe.output.amount;
  return { state: { materials, gold: state.gold - recipe.gold, attack: state.attack + (recipe.attackBonus || 0) }, crafted: true };
}
