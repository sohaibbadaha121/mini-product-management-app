import { Component } from '@angular/core';

import { Nav } from '../home-nav-foteer/nav/nav/nav';
import { ProductList } from '../product-list/product-list';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [Nav],
  templateUrl: './home.html',
  styleUrl: './home.css',
  standalone: true,
})
export class Home {
  constructor(private router: Router) {}

  gotoproducts() {
    this.router.navigate(['/products']);
  }
}
