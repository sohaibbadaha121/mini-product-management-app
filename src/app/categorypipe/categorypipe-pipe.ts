import { ProductIN } from '../sharedData/interface/product-in';
import { Products } from './../sharedData/Products';
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'categorypipe',
})
export class CategorypipePipe implements PipeTransform {
  transform(products: ProductIN[], category: string): ProductIN[] {
    if (category === 'All') {
      return products;
    } else {
      const filterproduct = products.filter((f) => f.Category === category);
      return filterproduct;
    }
  }
}
