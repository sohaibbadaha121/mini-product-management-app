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
      ProductName: 'iphone',
      UnitPrice: 2000,
      Category: 'electronics',
    },
    {
      ProductID: 3,
      ProductName: 'Macbook',
      UnitPrice: 3000,
      Category: 'electronics',
    },
  ];
}
