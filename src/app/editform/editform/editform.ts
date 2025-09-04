import { Product } from './../../product-list/model';
import { Component } from '@angular/core';
import { InputGroupModule } from 'primeng/inputgroup';
import { InputGroupAddonModule } from 'primeng/inputgroupaddon';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { InputNumberModule } from 'primeng/inputnumber';
import { ButtonModule } from 'primeng/button';
import { Message } from 'primeng/message';
import {
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Router } from '@angular/router';
import { Dataservice } from '../../services/Data-productsServ/dataservice';

@Component({
  selector: 'app-editform',
  imports: [
    ReactiveFormsModule,
    FormsModule,
    InputGroupModule,
    InputGroupAddonModule,
    InputTextModule,
    SelectModule,
    InputNumberModule,
    ButtonModule,
    Message,
  ],
  templateUrl: './editform.html',
  styleUrl: './editform.css',
})
export class Editform {
  ProductID!: FormControl;
  ProductName!: FormControl;
  UnitPrice!: FormControl;
  Category!: FormControl;
  editdata!: FormGroup;
  constructor(private router: Router, private service: Dataservice) {}

  initfromcontrols(): void {
    this.ProductID = new FormControl(this.product.ProductID, [
      Validators.required,
    ]);
    this.ProductName = new FormControl(this.product.ProductName, [
      Validators.required,
    ]);
    this.UnitPrice = new FormControl(this.product.UnitPrice, [
      Validators.required,
    ]);
    this.Category = new FormControl(this.product.Category, [
      Validators.required,
    ]);
  }
  initformgroup(): void {
    this.editdata = new FormGroup({
      ProductID: this.ProductID,
      ProductName: this.ProductName,
      UnitPrice: this.UnitPrice,
      Category: this.Category,
    });
  }

  product: any;
  ngOnInit(): void {
    this.product = this.service.editedproduct();
    if (this.product) {
      this.initfromcontrols();
      this.initformgroup();
    }
  }

  save() {
    if (this.editdata.valid) {
      console.log(this.editdata.value);
      this.service.update(this.editdata.value);
      this.router.navigate(['/products']);
    } else {
      alert('invalid form');
    }
  }
}
