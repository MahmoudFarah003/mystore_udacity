import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface CartItem {
  id: number;
  name: string;
  price: number;
  image: string;
  quantity: number;
}
@Injectable({
  providedIn: 'root'
})
export class CartService {

  private cartItems = new BehaviorSubject<CartItem[]>([]);
  cart$ = this.cartItems.asObservable();

  private lastTotal = 0; // ✅ جديد

  addToCart(product: any) {
    const items = this.cartItems.value;
    const existing = items.find(i => i.id === product.id);

    if (existing) {
      existing.quantity += 1;
    } else {
      items.push({
        ...product,
        quantity: 1
      });
    }

    this.cartItems.next([...items]);
  }

  remove(id: number) {
    const items = this.cartItems.value.filter(i => i.id !== id);
    this.cartItems.next(items);
  }

  clear() {
    this.lastTotal = this.total(); // ✅ احفظ التوتال
    this.cartItems.next([]);
  }

  total(): number {
    return this.cartItems.value.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
  }

  getLastTotal(): number {
    return this.lastTotal;
  }
}


