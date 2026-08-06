import { Injectable, computed, inject } from '@angular/core';
import { RECIPES } from '../data/recipes.data';
import { Recipe, RecipeMatch } from '../models/recipe.model';
import { IngredientSelectionService } from './ingredient-selection.service';

@Injectable({ providedIn: 'root' })
export class RecipeMatchingService {
  private readonly ingredientSelection = inject(IngredientSelectionService);

  readonly matches = computed<RecipeMatch[]>(() => {
    const selectedIds = this.ingredientSelection.selectedIngredientIds();
    return RECIPES.map((recipe) => this.matchRecipe(recipe, selectedIds))
      .filter((match) => match.haveCount > 0)
      .sort((a, b) => {
        if (b.matchPercent !== a.matchPercent) return b.matchPercent - a.matchPercent;
        if (a.missingRequired.length !== b.missingRequired.length) {
          return a.missingRequired.length - b.missingRequired.length;
        }
        return a.recipe.name.localeCompare(b.recipe.name);
      });
  });

  readonly readyToCook = computed(() => this.matches().filter((m) => m.matchPercent === 1));
  readonly almostThere = computed(() =>
    this.matches().filter((m) => m.matchPercent < 1 && m.missingRequired.length <= 3),
  );
  readonly otherMatches = computed(() =>
    this.matches().filter((m) => m.matchPercent < 1 && m.missingRequired.length > 3),
  );

  matchById(recipeId: string): RecipeMatch | undefined {
    const recipe = RECIPES.find((r) => r.id === recipeId);
    if (!recipe) return undefined;
    return this.matchRecipe(recipe, this.ingredientSelection.selectedIngredientIds());
  }

  private matchRecipe(recipe: Recipe, selectedIds: Set<string>): RecipeMatch {
    const required = recipe.ingredients.filter((i) => !i.optional);
    const optional = recipe.ingredients.filter((i) => i.optional);
    const haveCount = required.filter((i) => selectedIds.has(i.ingredientId)).length;
    const missingRequired = required.filter((i) => !selectedIds.has(i.ingredientId));
    const missingOptional = optional.filter((i) => !selectedIds.has(i.ingredientId));
    return {
      recipe,
      haveCount,
      requiredCount: required.length,
      matchPercent: required.length === 0 ? 1 : haveCount / required.length,
      missingRequired,
      missingOptional,
    };
  }
}
