import { Injectable, signal, computed, effect, inject } from '@angular/core';
import { Product } from '../models/product.model';
import { CartItem } from '../models/cart-item.model';
import { ToastService } from './toast.service';
import { TranslationService } from './translation.service';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  cartItems = signal<CartItem[]>([]);
  toastService = inject(ToastService);
  private translationService = inject(TranslationService);

  totalPrice = computed(() => {
    return this.cartItems().reduce((total, item) => total + (item.product.price * item.quantity), 0);
  });

  totalItems = computed(() => {
    return this.cartItems().reduce((total, item) => total + item.quantity, 0);
  });

  constructor() {
    this.loadCart();

    effect(() => {
      localStorage.setItem('freshmarket_cart', JSON.stringify(this.cartItems()));
    });
  }

  private loadCart(): void {
    const savedCart = localStorage.getItem('freshmarket_cart');
    if (savedCart) {
      this.cartItems.set(JSON.parse(savedCart));
    }
  }

  addToCart(product: Product): void {
    this.cartItems.update(items => {
      const existingItem = items.find(item => item.product.id === product.id);
      if (existingItem) {
        return items.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...items, { product, quantity: 1 }];
    });

    const productName = this.translationService.translate(product.name);
    this.toastService.showSuccess(`${productName} agregado al carrito ✓`);
  }

  updateQuantity(productId: string, newQuantity: number): void {
    if (newQuantity < 1) return;

    this.cartItems.update(items =>
      items.map(item =>
        item.product.id === productId
          ? { ...item, quantity: newQuantity }
          : item
      )
    );
  }

  clearCart(): void {
    this.cartItems.set([]);
  }

  removeFromCart(productId: string): void {
    this.cartItems.update(items => items.filter(item => item.product.id !== productId));
  }
}
