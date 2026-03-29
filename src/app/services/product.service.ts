import { Injectable, signal } from '@angular/core';
import { Product } from '../models/product.model';
import { MOCK_PRODUCTS } from '../mock-data';

@Injectable({
    providedIn: 'root'
})
export class ProductService {
    private allProducts = signal<Product[]>(MOCK_PRODUCTS);

    getProductsByCategory(category: string): Product[] {
        const lowerCategory = category.toLowerCase();
        return this.allProducts().filter(
            product => product.category.toLowerCase() === lowerCategory
        );
    }

    searchProducts(term: string): Product[] {
        const lowerTerm = term.toLowerCase();
        return this.allProducts().filter(product =>
            product.name.toLowerCase().includes(lowerTerm)
        );
    }
}