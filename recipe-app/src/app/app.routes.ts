import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./features/ingredient-picker/ingredient-picker').then((m) => m.IngredientPicker),
    title: 'Pick Ingredients · Recipe Finder',
  },
  {
    path: 'results',
    loadComponent: () =>
      import('./features/recipe-results/recipe-results').then((m) => m.RecipeResults),
    title: 'Recipes · Recipe Finder',
  },
  {
    path: 'recipe/:id',
    loadComponent: () =>
      import('./features/recipe-detail/recipe-detail').then((m) => m.RecipeDetail),
    title: 'Recipe · Recipe Finder',
  },
  {
    path: 'shopping-list',
    loadComponent: () =>
      import('./features/shopping-list/shopping-list').then((m) => m.ShoppingList),
    title: 'Shopping List · Recipe Finder',
  },
  { path: '**', redirectTo: '' },
];
