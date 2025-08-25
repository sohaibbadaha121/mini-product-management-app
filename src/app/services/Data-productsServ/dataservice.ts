import { Injectable } from '@angular/core';
import { Products } from '../../sharedData/Products';
import { signal } from '@angular/core';
import { ProductIN } from '../../sharedData/interface/product-in';

@Injectable({
  providedIn: 'root',
})
export class Dataservice {
  private productsSignal = signal<ProductIN[]>(Products);

  get() {
    return this.productsSignal();
  }
}
