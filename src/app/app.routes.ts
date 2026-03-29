import { Routes } from '@angular/router';
import { ProductList } from './components/product-list/product-list';
import { CartComponent } from './pages/cart/cart';
import { Category } from './pages/category/category';
import { SearchComponent } from './pages/search/search';
import { Checkout } from './pages/checkout/checkout';
import { cartGuard } from './guards/cart.guard';

export const routes: Routes = [
    { path: '', component: ProductList },
    { path: 'cart', component: CartComponent },
    { path: 'category/:id', component: Category },
    { path: 'search', component: SearchComponent },
    {
        path: 'checkout',
        component: Checkout,
        canActivate: [cartGuard]
    },
    { path: '**', redirectTo: '', pathMatch: 'full' }
];