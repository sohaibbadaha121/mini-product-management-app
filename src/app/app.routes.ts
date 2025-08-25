import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./home/home').then((c) => c.Home),
  },

  {
    path: 'products',
    loadComponent: () =>
      import('./product-list/product-list').then((c) => c.ProductList),
  },
  { path: '', redirectTo: 'home', pathMatch: 'full' },
];
