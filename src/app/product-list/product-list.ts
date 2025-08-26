import { Series } from './../../../node_modules/@progress/kendo-angular-schematics/src/chart/schema.d';
import { Dataservice } from './../services/Data-productsServ/dataservice';
import { Component } from '@angular/core';
import { KENDO_GRID } from '@progress/kendo-angular-grid';
import { Product } from './model';
import { Nav } from '../home-nav/nav/nav/nav';

@Component({
  selector: 'app-product-list',
  imports: [KENDO_GRID, Nav],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
  standalone: true,
})
export class ProductList {
  constructor(private service: Dataservice) {}

  products: any;

  ngOnInit() {
    this.products = this.service.get();
    console.log(this.products());
  }
  delete(id: number) {
    this.service.delete(id);
  }
}
