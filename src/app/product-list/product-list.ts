import { Component } from '@angular/core';
import { KENDO_GRID } from '@progress/kendo-angular-grid';
import { Product } from './model';
import { Nav } from '../home-nav-foteer/nav/nav/nav';

@Component({
  selector: 'app-product-list',
  imports: [KENDO_GRID, Nav],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
  standalone: true,
})
export class ProductList {
  public gridData: Product[] = [
    {
      ProductID: 1,
      ProductName: 'Chai',
      UnitPrice: 18,
      Category: 'Beverages',
    },
    {
      ProductID: 2,
      ProductName: 'sd',
      UnitPrice: 1,
      Category: 'v',
    },
  ];
}
