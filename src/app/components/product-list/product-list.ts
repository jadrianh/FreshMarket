import { Component, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../../models/product.model';
import { MOCK_PRODUCTS } from '../../mock-data';
import { ProductCard } from '../product-card/product-card';
import { CartService } from '../../services/cart.service';
import { TranslatePipe } from '../../pipes/translate.pipe';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, ProductCard, TranslatePipe],
  templateUrl: './product-list.html',
  styleUrl: './product-list.scss'
})
export class ProductList {
  products = signal<Product[]>(MOCK_PRODUCTS);

  cartService = inject(CartService);

  handleProductAddedToCart(productToAdd: Product): void {
    this.cartService.addToCart(productToAdd);
  }
}