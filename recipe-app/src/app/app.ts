import { Component, ViewChild, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Breakpoints, BreakpointObserver } from '@angular/cdk/layout';
import { filter, map } from 'rxjs';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatSidenavContent, MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatIconModule, MatIconRegistry } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatBadgeModule } from '@angular/material/badge';
import { ShoppingListService } from './core/services/shopping-list.service';

interface NavItem {
  path: string;
  label: string;
  icon: string;
}

const NAV_ITEMS: NavItem[] = [
  { path: '/', label: 'Ingredients', icon: 'egg_alt' },
  { path: '/results', label: 'Recipes', icon: 'restaurant_menu' },
  { path: '/shopping-list', label: 'Shopping List', icon: 'shopping_cart' },
];

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    MatToolbarModule,
    MatSidenavModule,
    MatListModule,
    MatIconModule,
    MatButtonModule,
    MatBadgeModule,
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  private readonly breakpointObserver = inject(BreakpointObserver);
  private readonly iconRegistry = inject(MatIconRegistry);
  private readonly router = inject(Router);
  protected readonly shoppingList = inject(ShoppingListService);

  @ViewChild(MatSidenavContent) private sidenavContent?: MatSidenavContent;

  protected readonly navItems = NAV_ITEMS;

  constructor() {
    this.iconRegistry.setDefaultFontSetClass('material-symbols-outlined');

    this.router.events.pipe(filter((event) => event instanceof NavigationEnd)).subscribe(() => {
      this.sidenavContent?.getElementRef().nativeElement.scrollTo({ top: 0 });
    });
  }

  protected readonly isHandset = toSignal(
    this.breakpointObserver.observe(Breakpoints.Handset).pipe(map((result) => result.matches)),
    { initialValue: false },
  );
}
