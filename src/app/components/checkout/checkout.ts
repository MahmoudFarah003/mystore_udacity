import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CartService } from '../../services/cart.service';

@Component({
  standalone: true,
  selector: 'app-checkout',
  imports: [CommonModule, FormsModule],
  templateUrl: './checkout.html',
  styleUrls: ['./checkout.css']
})
export class CheckoutComponent {

  customer = {
    name: '',
    address: '',
    card: ''
  };

  constructor(
    private cartService: CartService,
    private router: Router
  ) {}

 placeOrder() {
  this.router.navigate(['/confirmation'], {
    state: {
      name: this.customer.name,
      total: this.cartService.total()
    }
  });

  this.cartService.clear();
}

}
