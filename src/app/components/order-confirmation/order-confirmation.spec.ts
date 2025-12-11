import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-order-confirmation',
  imports: [CommonModule],
  templateUrl: './order-confirmation.html'
})
export class OrderConfirmationComponent {

  name = history.state.name;
  total = history.state.total;

  constructor(private router: Router) {}

  goBack() {
    this.router.navigate(['/products']);
  }
}
