import { Component, inject, signal } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { ToastService } from '../../services/toast.service';
import { TranslatePipe } from '../../pipes/translate.pipe';
import { TranslationService } from '../../services/translation.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, CurrencyPipe, RouterLink, TranslatePipe],
  templateUrl: './cart.html',
  styleUrl: './cart.scss'
})
export class CartComponent {
  cartService = inject(CartService);
  toastService = inject(ToastService);
  translationService = inject(TranslationService);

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
      this.toastService.showSuccess(this.translationService.translate('CART.SUCCESS_PROMO'));
    } else {
      this.toastService.showError(this.translationService.translate('CART.ERROR_PROMO'));
    }
  }
}