import { Product } from './../../product-list/model';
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

import { Injectable, signal, inject, numberAttribute } from '@angular/core';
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
        const productsLS = localStorage.getItem('products');
        if (productsLS) {
          const parsed: ProductIN[] = JSON.parse(productsLS);
          if (parsed.length > 0) {
            return parsed;
          } else {
            localStorage.setItem('products', JSON.stringify(Products));
            return Products;
          }
        } else {
          localStorage.setItem('products', JSON.stringify(Products));
          return Products;
        }
      } catch {
        console.log('error');
        return Products;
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
      try {
        localStorage.setItem('products', JSON.stringify(products));
      } catch {
        console.log('error');
      }
    }
    this.productsSignal.set(products);
  }
  delete(productid: number) {
    const productsafterdelete = this.productsSignal().filter(
      (d) => d.ProductID !== productid
    );
    this.setProducts(productsafterdelete);
  }

  addproduct(Product: any) {
    const signal = this.productsSignal();
    const newsignal = [...signal, Product];
    console.log(newsignal);
    this.productsSignal.set(newsignal);
    if (this.isBrowser()) {
      try {
        localStorage.setItem('products', JSON.stringify(newsignal));
      } catch {
        console.log('error');
      }
    }
  }

  editedproduct = signal<ProductIN[] | null>(null);

  saveeditedproduct(Product: any) {
    this.editedproduct.set(Product);
  }

  update(product: any) {
    const newdata = this.productsSignal().map((p) => {
      if (p.ProductID === product.ProductID) {
        return product;
      } else return p;
    });
    this.productsSignal.set(newdata);
    this.setProducts(newdata);
  }
}
