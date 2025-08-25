import { Component } from '@angular/core';

import { Nav } from '../home-nav-foteer/nav/nav/nav';

@Component({
  selector: 'app-home',
  imports: [Nav],
  templateUrl: './home.html',
  styleUrl: './home.css',
  standalone: true,
})
export class Home {}
