import { Component } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { BadgeModule } from 'primeng/badge';
import { AvatarModule } from 'primeng/avatar';
import { InputTextModule } from 'primeng/inputtext';
import { CommonModule } from '@angular/common';
import { Ripple } from 'primeng/ripple';
import { Menubar } from 'primeng/menubar';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-nav',
  imports: [
    Menubar,
    BadgeModule,
    AvatarModule,
    InputTextModule,
    Ripple,
    CommonModule,
    RouterLink,
  ],
  templateUrl: './nav.html',
  styleUrl: './nav.css',
})
export class Nav {
  items: MenuItem[] | undefined;

  ngOnInit() {
    this.items = [
      {
        label: 'Home',
        icon: 'pi pi-home',
        path: '/home',
      },
      {
        label: 'Products',
        icon: 'pi pi-amazon',
        path: '/products',
      },
    ];
  }
}
