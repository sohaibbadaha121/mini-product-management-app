// i faced an issue wiht localStorage where i kept getting a reference error  i couldnot figure out of exact reason behind it , so i had to rely on ai to help me solve the problem
// this is my code before ai fixing
// export class Dataservice
// { private productsSignal = signal<ProductIN[]>(this.loadFromLocalStorage());
//  private loadFromLocalStorage(): ProductIN[] { const productsString = localStorage.getItem('products');
// if (productsString !== null)
// { return JSON.parse(productsString); }
// else { console.log(); localStorage.setItem('products', JSON.stringify(Products)); return Products; } }
// get() { return this.productsSignal; }
// setProducts(products: ProductIN[]) { localStorage.setItem('products', JSON.stringify(products)); this.productsSignal.set(products); } }

import { Injectable, signal, inject } from '@angular/core';
import { ProductIN } from '../../sharedData/interface/product-in';
import { Products } from '../../sharedData/Products';
import { isPlatformBrowser } from '@angular/common';
import { PLATFORM_ID } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Dataservice {
  private platformId = inject(PLATFORM_ID);

  private isBrowser(): boolean {
    return isPlatformBrowser(this.platformId);
  }

  private loadFromLocalStorage(): ProductIN[] {
    if (this.isBrowser()) {
      try {
        localStorage.setItem('products', JSON.stringify(Products));
        return Products;
      } catch (error) {
        console.log(error);
      }
    }
    return Products;
  }

  private productsSignal = signal<ProductIN[]>(this.loadFromLocalStorage());
  products = this.productsSignal;

  get() {
    return this.productsSignal;
  }

  setProducts(products: ProductIN[]) {
    if (this.isBrowser()) {
      localStorage.setItem('products', JSON.stringify(products));
    }
    this.productsSignal.set(products);
  }
}
