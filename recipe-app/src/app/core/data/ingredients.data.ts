import { Ingredient, IngredientCategory } from '../models/ingredient.model';

export const CATEGORY_ICONS: Record<IngredientCategory, string> = {
  Produce: 'nutrition',
  Protein: 'set_meal',
  'Dairy & Eggs': 'egg_alt',
  'Grains & Pasta': 'grain',
  Pantry: 'kitchen',
  'Herbs & Spices': 'eco',
  'Condiments & Oils': 'water_drop',
};

export const INGREDIENTS: Ingredient[] = [
  // Produce
  { id: 'onion', name: 'Onion', category: 'Produce' },
  { id: 'garlic', name: 'Garlic', category: 'Produce' },
  { id: 'tomato', name: 'Tomato', category: 'Produce' },
  { id: 'potato', name: 'Potato', category: 'Produce' },
  { id: 'carrot', name: 'Carrot', category: 'Produce' },
  { id: 'bell-pepper', name: 'Bell Pepper', category: 'Produce' },
  { id: 'spinach', name: 'Spinach', category: 'Produce' },
  { id: 'broccoli', name: 'Broccoli', category: 'Produce' },
  { id: 'mushroom', name: 'Mushroom', category: 'Produce' },
  { id: 'lemon', name: 'Lemon', category: 'Produce' },
  { id: 'lime', name: 'Lime', category: 'Produce' },
  { id: 'avocado', name: 'Avocado', category: 'Produce' },
  { id: 'lettuce', name: 'Lettuce', category: 'Produce' },
  { id: 'cucumber', name: 'Cucumber', category: 'Produce' },
  { id: 'zucchini', name: 'Zucchini', category: 'Produce' },
  { id: 'corn', name: 'Corn', category: 'Produce' },
  { id: 'celery', name: 'Celery', category: 'Produce' },
  { id: 'banana', name: 'Banana', category: 'Produce' },
  { id: 'apple', name: 'Apple', category: 'Produce' },
  { id: 'ginger', name: 'Ginger', category: 'Produce' },

  // Protein
  { id: 'chicken-breast', name: 'Chicken Breast', category: 'Protein' },
  { id: 'ground-beef', name: 'Ground Beef', category: 'Protein' },
  { id: 'bacon', name: 'Bacon', category: 'Protein' },
  { id: 'shrimp', name: 'Shrimp', category: 'Protein' },
  { id: 'salmon', name: 'Salmon', category: 'Protein' },
  { id: 'tofu', name: 'Tofu', category: 'Protein' },
  { id: 'black-beans', name: 'Black Beans', category: 'Protein' },
  { id: 'chickpeas', name: 'Chickpeas', category: 'Protein' },
  { id: 'sausage', name: 'Sausage', category: 'Protein' },
  { id: 'ham', name: 'Ham', category: 'Protein' },

  // Dairy & Eggs
  { id: 'egg', name: 'Eggs', category: 'Dairy & Eggs' },
  { id: 'milk', name: 'Milk', category: 'Dairy & Eggs' },
  { id: 'butter', name: 'Butter', category: 'Dairy & Eggs' },
  { id: 'cheddar', name: 'Cheddar Cheese', category: 'Dairy & Eggs' },
  { id: 'mozzarella', name: 'Mozzarella', category: 'Dairy & Eggs' },
  { id: 'parmesan', name: 'Parmesan', category: 'Dairy & Eggs' },
  { id: 'yogurt', name: 'Greek Yogurt', category: 'Dairy & Eggs' },
  { id: 'cream', name: 'Heavy Cream', category: 'Dairy & Eggs' },
  { id: 'sour-cream', name: 'Sour Cream', category: 'Dairy & Eggs' },

  // Grains & Pasta
  { id: 'rice', name: 'Rice', category: 'Grains & Pasta' },
  { id: 'spaghetti', name: 'Spaghetti', category: 'Grains & Pasta' },
  { id: 'penne', name: 'Penne Pasta', category: 'Grains & Pasta' },
  { id: 'bread', name: 'Bread', category: 'Grains & Pasta' },
  { id: 'tortilla', name: 'Tortilla', category: 'Grains & Pasta' },
  { id: 'flour', name: 'Flour', category: 'Grains & Pasta' },
  { id: 'oats', name: 'Rolled Oats', category: 'Grains & Pasta' },
  { id: 'quinoa', name: 'Quinoa', category: 'Grains & Pasta' },
  { id: 'breadcrumbs', name: 'Breadcrumbs', category: 'Grains & Pasta' },

  // Pantry
  { id: 'olive-oil', name: 'Olive Oil', category: 'Pantry' },
  { id: 'vegetable-oil', name: 'Vegetable Oil', category: 'Pantry' },
  { id: 'salt', name: 'Salt', category: 'Pantry' },
  { id: 'black-pepper', name: 'Black Pepper', category: 'Pantry' },
  { id: 'sugar', name: 'Sugar', category: 'Pantry' },
  { id: 'brown-sugar', name: 'Brown Sugar', category: 'Pantry' },
  { id: 'baking-powder', name: 'Baking Powder', category: 'Pantry' },
  { id: 'vanilla-extract', name: 'Vanilla Extract', category: 'Pantry' },
  { id: 'chicken-broth', name: 'Chicken Broth', category: 'Pantry' },
  { id: 'canned-tomatoes', name: 'Canned Tomatoes', category: 'Pantry' },
  { id: 'coconut-milk', name: 'Coconut Milk', category: 'Pantry' },
  { id: 'honey', name: 'Honey', category: 'Pantry' },
  { id: 'peanut-butter', name: 'Peanut Butter', category: 'Pantry' },
  { id: 'chocolate-chips', name: 'Chocolate Chips', category: 'Pantry' },

  // Herbs & Spices
  { id: 'basil', name: 'Basil', category: 'Herbs & Spices' },
  { id: 'oregano', name: 'Oregano', category: 'Herbs & Spices' },
  { id: 'cumin', name: 'Cumin', category: 'Herbs & Spices' },
  { id: 'paprika', name: 'Paprika', category: 'Herbs & Spices' },
  { id: 'chili-powder', name: 'Chili Powder', category: 'Herbs & Spices' },
  { id: 'cinnamon', name: 'Cinnamon', category: 'Herbs & Spices' },
  { id: 'parsley', name: 'Parsley', category: 'Herbs & Spices' },
  { id: 'cilantro', name: 'Cilantro', category: 'Herbs & Spices' },
  { id: 'red-pepper-flakes', name: 'Red Pepper Flakes', category: 'Herbs & Spices' },

  // Condiments & Oils
  { id: 'soy-sauce', name: 'Soy Sauce', category: 'Condiments & Oils' },
  { id: 'mustard', name: 'Mustard', category: 'Condiments & Oils' },
  { id: 'mayonnaise', name: 'Mayonnaise', category: 'Condiments & Oils' },
  { id: 'ketchup', name: 'Ketchup', category: 'Condiments & Oils' },
  { id: 'vinegar', name: 'Vinegar', category: 'Condiments & Oils' },
  { id: 'sesame-oil', name: 'Sesame Oil', category: 'Condiments & Oils' },
  { id: 'hot-sauce', name: 'Hot Sauce', category: 'Condiments & Oils' },
  { id: 'salsa', name: 'Salsa', category: 'Condiments & Oils' },
];

export const INGREDIENT_MAP: ReadonlyMap<string, Ingredient> = new Map(
  INGREDIENTS.map((ingredient) => [ingredient.id, ingredient]),
);
