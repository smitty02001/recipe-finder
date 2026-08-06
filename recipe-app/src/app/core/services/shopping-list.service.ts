import { Injectable, computed, signal } from '@angular/core';
import { INGREDIENT_MAP } from '../data/ingredients.data';
import { RecipeIngredient } from '../models/recipe.model';
import { ShoppingItem } from '../models/shopping-item.model';

const STORAGE_KEY = 'recipe-app.shopping-list';

@Injectable({ providedIn: 'root' })
export class ShoppingListService {
  private readonly items = signal<ShoppingItem[]>(this.loadFromStorage());

  readonly shoppingList = computed(() =>
    [...this.items()].sort((a, b) => {
      const catA = INGREDIENT_MAP.get(a.ingredientId)?.category ?? '';
      const catB = INGREDIENT_MAP.get(b.ingredientId)?.category ?? '';
      return catA.localeCompare(catB) || a.ingredientId.localeCompare(b.ingredientId);
    }),
  );

  readonly totalCount = computed(() => this.items().length);
  readonly uncheckedCount = computed(() => this.items().filter((i) => !i.checked).length);

  addItems(missing: RecipeIngredient[], recipeName: string): number {
    const current = new Map(this.items().map((item) => [item.ingredientId, item]));
    let addedCount = 0;

    for (const ingredient of missing) {
      const existing = current.get(ingredient.ingredientId);
      if (existing) {
        if (!existing.recipeNames.includes(recipeName)) {
          existing.recipeNames = [...existing.recipeNames, recipeName];
        }
      } else {
        current.set(ingredient.ingredientId, {
          ingredientId: ingredient.ingredientId,
          quantity: ingredient.quantity,
          recipeNames: [recipeName],
          checked: false,
        });
        addedCount++;
      }
    }

    this.items.set([...current.values()]);
    this.persist();
    return addedCount;
  }

  toggle(ingredientId: string): void {
    this.items.update((items) =>
      items.map((item) =>
        item.ingredientId === ingredientId ? { ...item, checked: !item.checked } : item,
      ),
    );
    this.persist();
  }

  remove(ingredientId: string): void {
    this.items.update((items) => items.filter((item) => item.ingredientId !== ingredientId));
    this.persist();
  }

  clearChecked(): void {
    this.items.update((items) => items.filter((item) => !item.checked));
    this.persist();
  }

  clearAll(): void {
    this.items.set([]);
    this.persist();
  }

  private loadFromStorage(): ShoppingItem[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  private persist(): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.items()));
    } catch {
      // Ignore storage failures (e.g. private browsing quota).
    }
  }
}
