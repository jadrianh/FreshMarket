import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { CartService } from '../services/cart.service';
import { ToastService } from '../services/toast.service';

export const cartGuard: CanActivateFn = (route, state) => {
    const cartService = inject(CartService);
    const router = inject(Router);
    const toastService = inject(ToastService);

    if (cartService.cartItems().length === 0) {
        toastService.showError('Tu carrito está vacío. Agrega productos para continuar.');
        router.navigate(['/']);
        return false;
    }

    return true;
};