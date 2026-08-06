import { Component, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatCardModule } from '@angular/material/card';
import { CATEGORY_ICONS, INGREDIENTS } from '../../core/data/ingredients.data';
import { Ingredient, IngredientCategory } from '../../core/models/ingredient.model';
import { IngredientSelectionService } from '../../core/services/ingredient-selection.service';

const CATEGORY_ORDER: IngredientCategory[] = [
  'Produce',
  'Protein',
  'Dairy & Eggs',
  'Grains & Pasta',
  'Pantry',
  'Herbs & Spices',
  'Condiments & Oils',
];

interface CategoryGroup {
  category: IngredientCategory;
  icon: string;
  ingredients: Ingredient[];
  selectedCount: number;
}

@Component({
  selector: 'app-ingredient-picker',
  imports: [
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatButtonModule,
    MatExpansionModule,
    MatCardModule,
  ],
  templateUrl: './ingredient-picker.html',
  styleUrl: './ingredient-picker.scss',
})
export class IngredientPicker {
  private readonly router = inject(Router);
  protected readonly selection = inject(IngredientSelectionService);

  protected readonly searchTerm = signal('');

  protected readonly categoryGroups = computed<CategoryGroup[]>(() => {
    const term = this.searchTerm().trim().toLowerCase();
    const selectedIds = this.selection.selectedIngredientIds();

    return CATEGORY_ORDER.map((category) => {
      const ingredients = INGREDIENTS.filter(
        (ingredient) =>
          ingredient.category === category &&
          (term === '' || ingredient.name.toLowerCase().includes(term)),
      );
      const selectedCount = ingredients.filter((i) => selectedIds.has(i.id)).length;
      return { category, icon: CATEGORY_ICONS[category], ingredients, selectedCount };
    }).filter((group) => group.ingredients.length > 0);
  });

  protected onSearchInput(event: Event): void {
    this.searchTerm.set((event.target as HTMLInputElement).value);
  }

  protected clearSearch(): void {
    this.searchTerm.set('');
  }

  protected findRecipes(): void {
    void this.router.navigateByUrl('/results');
  }
}
