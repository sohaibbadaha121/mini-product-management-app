import { Component } from '@angular/core';

import { Nav } from '../home-nav-foteer/nav/nav/nav';
import { RouterLink, RouterOutlet, Router } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [Nav, RouterOutlet],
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
