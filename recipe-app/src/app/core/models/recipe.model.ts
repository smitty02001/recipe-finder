export interface RecipeIngredient {
  ingredientId: string;
  quantity: string;
  optional?: boolean;
}

export type RecipeCategory = 'Breakfast' | 'Lunch' | 'Dinner' | 'Snack' | 'Dessert';

export interface Recipe {
  id: string;
  name: string;
  description: string;
  category: RecipeCategory;
  icon: string;
  timeMinutes: number;
  servings: number;
  ingredients: RecipeIngredient[];
  steps: string[];
}

export interface RecipeMatch {
  recipe: Recipe;
  haveCount: number;
  requiredCount: number;
  matchPercent: number;
  missingRequired: RecipeIngredient[];
  missingOptional: RecipeIngredient[];
}
