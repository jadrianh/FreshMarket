import { Component, inject, signal } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { ToastService } from '../../services/toast.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, CurrencyPipe, RouterLink],
  templateUrl: './cart.html',
  styleUrl: './cart.scss'
})
export class CartComponent {
  cartService = inject(CartService);
  toastService = inject(ToastService);

  discount = signal<number>(0);

  changeQuantity(productId: string, currentQty: number, change: number): void {
    const newQty = currentQty + change;
    if (newQty > 0) {
      this.cartService.updateQuantity(productId, newQty);
    }
  }

  applyPromoCode(code: string): void {
    if (code.trim().toUpperCase() === 'FRESH2026') {
      this.discount.set(5.00);
      this.toastService.showSuccess('Código de descuento aplicado.');
    } else {
      this.toastService.showError('El código introducido no es válido.');
    }
  }
}