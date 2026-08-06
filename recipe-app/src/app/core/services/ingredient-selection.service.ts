import { Injectable, computed, signal } from '@angular/core';
import { INGREDIENTS } from '../data/ingredients.data';
import { Ingredient } from '../models/ingredient.model';

const STORAGE_KEY = 'recipe-app.selected-ingredients';

@Injectable({ providedIn: 'root' })
export class IngredientSelectionService {
  private readonly selectedIds = signal<Set<string>>(this.loadFromStorage());

  readonly selectedIngredientIds = computed(() => this.selectedIds());

  readonly selectedIngredients = computed<Ingredient[]>(() => {
    const ids = this.selectedIds();
    return INGREDIENTS.filter((ingredient) => ids.has(ingredient.id));
  });

  readonly selectedCount = computed(() => this.selectedIds().size);

  isSelected(ingredientId: string): boolean {
    return this.selectedIds().has(ingredientId);
  }

  toggle(ingredientId: string): void {
    const next = new Set(this.selectedIds());
    if (next.has(ingredientId)) {
      next.delete(ingredientId);
    } else {
      next.add(ingredientId);
    }
    this.selectedIds.set(next);
    this.saveToStorage(next);
  }

  clear(): void {
    this.selectedIds.set(new Set());
    this.saveToStorage(new Set());
  }

  private loadFromStorage(): Set<string> {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? new Set(JSON.parse(raw)) : new Set();
    } catch {
      return new Set();
    }
  }

  private saveToStorage(ids: Set<string>): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...ids]));
    } catch {
      // Ignore storage failures (e.g. private browsing quota).
    }
  }
}
