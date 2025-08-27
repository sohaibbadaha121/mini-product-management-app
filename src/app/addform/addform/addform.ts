import { routes } from './../../app.routes';
import { Product } from './../../product-list/model';
import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { ProductIN } from '../../sharedData/interface/product-in';
import { Dataservice } from '../../services/Data-productsServ/dataservice';
import { Router } from '@angular/router';

@Component({
  selector: 'app-addform',
  imports: [FormsModule],
  templateUrl: './addform.html',
  styleUrl: './addform.css',
})
export class Addform {
  constructor(private setvice: Dataservice, private router: Router) {}
  ProductData: ProductIN = {
    ProductID: 0,
    ProductName: '',
    UnitPrice: 0,
    Category: '',
  };

  getDataForm(formInstance: NgForm): void {
    console.log(formInstance);
    this.setvice.addproduct(formInstance.value);
    this.router.navigate(['/products']);
  }
}
