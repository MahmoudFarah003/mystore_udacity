import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './product-list.html',
})
export class ProductListComponent {
products = [
  {
    id: 1,
    name: 'Laptop',
    price: 1200,
    description: 'High performance laptop',
    image: 'assets/images/product1.jpg'
  },
  {
    id: 2,
    name: 'Headphones',
    price: 200,
    description: 'Noise cancelling headphones',
    image: 'assets/images/product2.jpg'
  },
  {
    id: 3,
    name: 'Mouse',
    price: 25,
    description: 'Wireless mouse',
    image: 'assets/images/mouse.jpg'
  }
];




}
