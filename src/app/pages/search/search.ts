import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { Product } from '../../models/product.model';
import { ProductCard } from '../../components/product-card/product-card';
import { TranslatePipe } from '../../pipes/translate.pipe';

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [ProductCard, TranslatePipe],
  templateUrl: './search.html',
  styleUrl: './search.scss'
})
export class SearchComponent {
  route = inject(ActivatedRoute);
  productService = inject(ProductService);
  cartService = inject(CartService);

  searchTerm = signal<string>('');
  searchResults = signal<Product[]>([]);

  constructor() {
    this.route.queryParams.subscribe(params => {
      const query = params['q'] || '';
      this.searchTerm.set(query);

      const results = this.productService.searchProducts(query);
      this.searchResults.set(results);
    });
  }

  handleAddToCart(product: Product): void {
    this.cartService.addToCart(product);
  }
}