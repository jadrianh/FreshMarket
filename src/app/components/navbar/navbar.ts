import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, Router } from '@angular/router';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss'
})
export class NavbarComponent {
  cartService = inject(CartService);
  router = inject(Router);

  executeSearch(term: string): void {
    if (term.trim() !== '') {
      this.router.navigate(['/search'], { queryParams: { q: term } });
    }
  }
}