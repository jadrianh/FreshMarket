import { Component, inject, signal } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { ToastService } from '../../services/toast.service';
import { CurrencyPipe, CommonModule } from '@angular/common';
import { TranslatePipe } from '../../pipes/translate.pipe';
import { TranslationService } from '../../services/translation.service';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [ReactiveFormsModule, CurrencyPipe, CommonModule, TranslatePipe],
  templateUrl: './checkout.html',
  styleUrl: './checkout.scss'
})
export class Checkout {
  cartService = inject(CartService);
  toastService = inject(ToastService);
  translationService = inject(TranslationService);
  router = inject(Router);
  private formBuilder = inject(FormBuilder);

  isProcessing = signal<boolean>(false);

  checkoutForm: FormGroup = this.formBuilder.group({
    cardName: ['', [Validators.required, Validators.pattern(/^[a-zA-Z\s]+$/)]],
    cardNumber: ['', [Validators.required, Validators.pattern(/^\d{16}$/)]],
    expiry: ['', [Validators.required, Validators.pattern(/^(0[1-9]|1[0-2])\/\d{2}$/)]],
    cvc: ['', [Validators.required, Validators.pattern(/^\d{3,4}$/)]]
  });

  async processPayment(): Promise<void> {
    if (this.checkoutForm.invalid) {
      this.toastService.showError('Revisa los datos. Tienes campos vacíos o incorrectos.');
      this.checkoutForm.markAllAsTouched();
      return;
    }

    this.isProcessing.set(true);
    this.toastService.show('Iniciando verificación de seguridad 3D Secure...');

    const idempotencyKey = crypto.randomUUID();
    console.log('Llave única de transacción generada:', idempotencyKey);

    await this.simulate3DSecureVerification();

    const paymentToken = 'tok_secure_' + crypto.randomUUID().split('-')[0];
    console.log('Token seguro listo para enviar al servidor backend:', paymentToken);

    this.toastService.showSuccess('Pago autorizado y procesado con éxito.');
    this.cartService.clearCart();
    this.isProcessing.set(false);
    this.router.navigate(['/']);
  }

  private simulate3DSecureVerification(): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, 3000));
  }
}