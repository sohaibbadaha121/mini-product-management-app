import { Product } from './model';
import { Dataservice } from './../services/Data-productsServ/dataservice';
import { Component } from '@angular/core';
import { KENDO_GRID } from '@progress/kendo-angular-grid';

import { Nav } from '../home-nav/nav/nav/nav';
import { ButtonModule } from 'primeng/button';
import { Router, RouterOutlet } from '@angular/router';
import { KENDO_DROPDOWNS } from '@progress/kendo-angular-dropdowns';
import { FormsModule } from '@angular/forms';
import { CategorypipePipe } from '../categorypipe/categorypipe-pipe';

@Component({
  selector: 'app-product-list',
  imports: [
    KENDO_GRID,
    Nav,
    ButtonModule,
    RouterOutlet,
    KENDO_DROPDOWNS,
    FormsModule,
    CategorypipePipe,
  ],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
  standalone: true,
})
export class ProductList {
  constructor(private service: Dataservice, private router: Router) {}

  products: any;

  ngOnInit() {
    this.products = this.service.get();
    console.log(this.products());
  }
  delete(id: number) {
    this.service.delete(id);
  }
  gotoaddform() {
    this.router.navigate(['/products/addform']);
  }
  edit(Product: any) {
    this.service.saveeditedproduct(Product);
    console.log(Product);
    this.router.navigate(['/products/edit']);
  }
  public Categoryslist: Array<string> = [
    'All',
    'Electronics',
    'Clothing',
    'Food',
    'Beverages',
    'Fruits',
  ];
  Category = 'All';
}
