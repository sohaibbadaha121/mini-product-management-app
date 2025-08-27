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
    children: [
      {
        path: 'addform',
        loadComponent: () =>
          import('./addform/addform/addform').then((c) => c.Addform),
      },
      {
        path: 'edit',
        loadComponent: () =>
          import('./editform/editform/editform').then((c) => c.Editform),
      },
    ],
  },

  { path: '', redirectTo: 'home', pathMatch: 'full' },
];
