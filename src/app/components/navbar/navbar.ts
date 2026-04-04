import {
  Component,
  inject,
  signal,
  HostListener,
  computed,
} from '@angular/core';
import { RouterLink, RouterLinkActive, Router } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { TranslationService } from '../../services/translation.service';
import { TranslatePipe } from '../../pipes/translate.pipe';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, TranslatePipe],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class NavbarComponent {
  cartService = inject(CartService);
  router = inject(Router);
  translationService = inject(TranslationService);

  isSettingsOpen = signal(false);
  isMobileMenuOpen = signal(false);
  currentLang = computed(() => this.translationService.currentLang());

  executeSearch(term: string): void {
    if (term.trim() !== '') {
      this.isMobileMenuOpen.set(false);
      this.router.navigate(['/search'], { queryParams: { q: term } });
    }
  }

  /** Alterna el dropdown. Sin stopPropagation — el overlay se encarga de cerrar. */
  toggleSettings(): void {
    this.isSettingsOpen.update((v) => !v);
  }

  /** Cierra el dropdown (llamado por el overlay transparente). */
  closeSettings(): void {
    this.isSettingsOpen.set(false);
  }

  toggleMobileMenu(): void {
    this.isMobileMenuOpen.update((v) => !v);
    document.body.style.overflow = this.isMobileMenuOpen() ? 'hidden' : '';
  }

  closeMobileMenu(): void {
    this.isMobileMenuOpen.set(false);
    document.body.style.overflow = '';
  }

  changeLang(lang: 'es' | 'us'): void {
    this.translationService.setLanguage(lang);
    this.isSettingsOpen.set(false);
  }

  /** Solo se mantiene para cerrar con Escape. No hay listener de document:click. */
  @HostListener('document:keydown.escape')
  onEscapeKey(): void {
    if (this.isSettingsOpen()) this.isSettingsOpen.set(false);
    if (this.isMobileMenuOpen()) this.closeMobileMenu();
  }
}