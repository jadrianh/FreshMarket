import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { Product } from '../../models/product.model';
import { ProductCard } from '../../components/product-card/product-card';

@Component({
  selector: 'app-category',
  standalone: true,
  imports: [ProductCard],
  templateUrl: './category.html',
  styleUrl: './category.scss'
})
export class Category {
  route = inject(ActivatedRoute);
  productService = inject(ProductService);
  cartService = inject(CartService);

  categoryName = signal<string>('');
  filteredProducts = signal<Product[]>([]);

  constructor() {
    this.route.params.subscribe(params => {
      const categoryId = params['id'];
      this.categoryName.set(categoryId);

      const products = this.productService.getProductsByCategory(categoryId);
      this.filteredProducts.set(products);
    });
  }

  handleAddToCart(product: Product): void {
    this.cartService.addToCart(product);
  }
}