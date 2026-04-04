import { Injectable, signal, inject } from '@angular/core';
import { Product } from '../models/product.model';
import { MOCK_PRODUCTS } from '../mock-data';
import { TranslationService } from './translation.service';

@Injectable({
    providedIn: 'root'
})
export class ProductService {
    private translationService = inject(TranslationService);
    private allProducts = signal<Product[]>(MOCK_PRODUCTS);

    private categoryMap: Record<string, string> = {
        'frutas': 'CATALOG.CATEGORIES.FRUITS',
        'vegetales': 'CATALOG.CATEGORIES.VEGETABLES',
        'carnes': 'CATALOG.CATEGORIES.MEATS',
        'lacteos': 'CATALOG.CATEGORIES.DAIRY',
        'abarrotes': 'CATALOG.CATEGORIES.GROCERIES'
    };

    getProductsByCategory(category: string): Product[] {
        const lowerCategory = category.toLowerCase();
        const mappedKey = this.categoryMap[lowerCategory];

        return this.allProducts().filter(
            product => product.category === mappedKey
        );
    }

    searchProducts(term: string): Product[] {
        const lowerTerm = term.toLowerCase();
        return this.allProducts().filter(product => {
            const translatedName = this.translationService.translate(product.name).toLowerCase();
            return translatedName.includes(lowerTerm);
        });
    }
}