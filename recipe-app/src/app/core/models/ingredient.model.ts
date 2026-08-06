export type IngredientCategory =
  | 'Produce'
  | 'Protein'
  | 'Dairy & Eggs'
  | 'Grains & Pasta'
  | 'Pantry'
  | 'Herbs & Spices'
  | 'Condiments & Oils';

export interface Ingredient {
  id: string;
  name: string;
  category: IngredientCategory;
}
