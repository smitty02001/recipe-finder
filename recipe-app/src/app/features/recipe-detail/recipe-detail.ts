import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatListModule } from '@angular/material/list';
import { MatSnackBar } from '@angular/material/snack-bar';
import { RecipeMatchingService } from '../../core/services/recipe-matching.service';
import { ShoppingListService } from '../../core/services/shopping-list.service';
import { IngredientSelectionService } from '../../core/services/ingredient-selection.service';
import { INGREDIENT_MAP } from '../../core/data/ingredients.data';

@Component({
  selector: 'app-recipe-detail',
  imports: [
    RouterLink,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatListModule,
  ],
  templateUrl: './recipe-detail.html',
  styleUrl: './recipe-detail.scss',
})
export class RecipeDetail {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly matching = inject(RecipeMatchingService);
  private readonly shoppingList = inject(ShoppingListService);
  private readonly snackBar = inject(MatSnackBar);
  protected readonly selection = inject(IngredientSelectionService);

  private readonly recipeId = toSignal(
    this.route.paramMap.pipe(map((params) => params.get('id') ?? '')),
    { initialValue: this.route.snapshot.paramMap.get('id') ?? '' },
  );

  protected readonly match = computed(() => this.matching.matchById(this.recipeId()));

  protected ingredientName(ingredientId: string): string {
    return INGREDIENT_MAP.get(ingredientId)?.name ?? ingredientId;
  }

  protected isHave(ingredientId: string): boolean {
    return this.selection.isSelected(ingredientId);
  }

  protected matchPercentLabel(): string {
    const match = this.match();
    return match ? `${Math.round(match.matchPercent * 100)}%` : '';
  }

  protected addMissingToShoppingList(): void {
    const match = this.match();
    if (!match) return;
    const added = this.shoppingList.addItems(match.missingRequired, match.recipe.name);
    this.snackBar.open(
      added > 0
        ? `Added ${added} item${added === 1 ? '' : 's'} to your shopping list`
        : 'Those items are already on your shopping list',
      'View List',
      { duration: 4000 },
    ).onAction().subscribe(() => this.router.navigateByUrl('/shopping-list'));
  }
}
