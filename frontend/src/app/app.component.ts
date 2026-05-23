/**
 * Layout fixo (shell) — header, menu e footer em todas as telas.
 * Navbar Bootstrap responsiva (collapse em telas pequenas).
 */
import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from './services/auth.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <nav class="navbar navbar-expand-lg navbar-light bg-white border-bottom sticky-top shadow-sm">
      <div class="container">
        <a routerLink="/" class="navbar-brand">AvaliaRestaurantes</a>
        <button
          class="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNavbar"
          aria-controls="mainNavbar"
          aria-expanded="false"
          aria-label="Alternar navegação"
        >
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="mainNavbar">
          <ul class="navbar-nav me-auto mb-2 mb-lg-0">
            <li class="nav-item">
              <a
                routerLink="/"
                routerLinkActive="active"
                [routerLinkActiveOptions]="{ exact: true }"
                class="nav-link"
              >
                Restaurantes
              </a>
            </li>
            @if (auth.isAdmin()) {
              <li class="nav-item">
                <a routerLink="/admin" routerLinkActive="active" class="nav-link">Admin</a>
              </li>
            }
          </ul>
          <ul class="navbar-nav gap-2 align-items-lg-center">
            @if (auth.isLoggedIn()) {
              <li class="nav-item">
                <span class="navbar-text">Olá, {{ auth.currentUser()?.username }}</span>
              </li>
              <li class="nav-item">
                <button type="button" class="btn btn-outline-secondary btn-sm" (click)="auth.logout()">
                  Sair
                </button>
              </li>
            } @else {
              <li class="nav-item">
                <a routerLink="/login" routerLinkActive="active" class="nav-link">Entrar</a>
              </li>
              <li class="nav-item">
                <a routerLink="/cadastro" class="btn btn-primary btn-sm">Cadastrar</a>
              </li>
            }
          </ul>
        </div>
      </div>
    </nav>

    <main class="container py-4">
      <router-outlet />
    </main>

    <footer class="bg-white border-top py-3 mt-auto">
      <div class="container text-muted small">GAC116 — Programação Web · Entrega 04/06</div>
    </footer>
  `,
})
export class AppComponent {
  readonly auth = inject(AuthService);
}
