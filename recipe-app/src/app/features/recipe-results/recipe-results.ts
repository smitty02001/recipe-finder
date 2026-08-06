import { Component, inject } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatSnackBar } from '@angular/material/snack-bar';
import { RecipeMatchingService } from '../../core/services/recipe-matching.service';
import { ShoppingListService } from '../../core/services/shopping-list.service';
import { IngredientSelectionService } from '../../core/services/ingredient-selection.service';
import { RecipeMatch } from '../../core/models/recipe.model';

@Component({
  selector: 'app-recipe-results',
  imports: [
    RouterLink,
    NgTemplateOutlet,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatProgressBarModule,
  ],
  templateUrl: './recipe-results.html',
  styleUrl: './recipe-results.scss',
})
export class RecipeResults {
  protected readonly matching = inject(RecipeMatchingService);
  protected readonly selection = inject(IngredientSelectionService);
  private readonly shoppingList = inject(ShoppingListService);
  private readonly snackBar = inject(MatSnackBar);

  protected addMissingToShoppingList(match: RecipeMatch, event: Event): void {
    event.preventDefault();
    event.stopPropagation();
    const added = this.shoppingList.addItems(match.missingRequired, match.recipe.name);
    this.snackBar.open(
      added > 0
        ? `Added ${added} item${added === 1 ? '' : 's'} to your shopping list`
        : 'Those items are already on your shopping list',
      'Dismiss',
      { duration: 3000 },
    );
  }

  protected matchPercentLabel(match: RecipeMatch): string {
    return `${Math.round(match.matchPercent * 100)}%`;
  }
}
