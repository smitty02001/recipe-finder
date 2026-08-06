import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatListModule } from '@angular/material/list';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { INGREDIENT_MAP } from '../../core/data/ingredients.data';
import { ShoppingListService } from '../../core/services/shopping-list.service';
import { ShoppingItem } from '../../core/models/shopping-item.model';

interface ShoppingGroup {
  category: string;
  items: ShoppingItem[];
}

@Component({
  selector: 'app-shopping-list',
  imports: [
    RouterLink,
    MatListModule,
    MatCheckboxModule,
    MatIconModule,
    MatButtonModule,
    MatCardModule,
    MatDividerModule,
  ],
  templateUrl: './shopping-list.html',
  styleUrl: './shopping-list.scss',
})
export class ShoppingList {
  protected readonly shoppingList = inject(ShoppingListService);

  protected readonly groups = computed<ShoppingGroup[]>(() => {
    const byCategory = new Map<string, ShoppingItem[]>();
    for (const item of this.shoppingList.shoppingList()) {
      const category = INGREDIENT_MAP.get(item.ingredientId)?.category ?? 'Other';
      const list = byCategory.get(category) ?? [];
      list.push(item);
      byCategory.set(category, list);
    }
    return [...byCategory.entries()].map(([category, items]) => ({ category, items }));
  });

  protected ingredientName(ingredientId: string): string {
    return INGREDIENT_MAP.get(ingredientId)?.name ?? ingredientId;
  }
}
