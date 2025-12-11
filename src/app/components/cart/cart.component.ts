import { Component, OnInit } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { CartService, CartItem } from '../../services/cart.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, CurrencyPipe, RouterLink],
  templateUrl: './cart.html',
  styleUrls: ['./cart.css']
})


export class CartComponent {
  items: CartItem[] = [];

  constructor(private cartService: CartService) {
    this.cartService.cart$.subscribe(items => {
      this.items = items;
    });
  }

  get total() {
    return this.cartService.total();
  }

  remove(id: number) {
    this.cartService.remove(id);
  }

  clear() {
    this.cartService.clear();
  }
}
