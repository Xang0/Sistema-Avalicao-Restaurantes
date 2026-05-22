/**
 * Layout fixo (shell) — header, menu e footer em todas as telas.
 * O conteúdo das páginas é renderizado em <router-outlet /> conforme a rota atual.
 */
import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from './services/auth.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <header class="header">
      <div class="container header-inner">
        <a routerLink="/" class="logo">AvaliaRestaurantes</a>
        <nav class="nav">
          <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }">
            Restaurantes
          </a>
          <!-- Menu Admin só aparece se is_staff=true (retornado no login) -->
          @if (auth.isAdmin()) {
            <a routerLink="/admin" routerLinkActive="active">Admin</a>
          }
          @if (auth.isLoggedIn()) {
            <span class="user-badge">Olá, {{ auth.currentUser()?.username }}</span>
            <button type="button" class="btn btn-ghost" (click)="auth.logout()">Sair</button>
          } @else {
            <a routerLink="/login" routerLinkActive="active">Entrar</a>
            <a routerLink="/cadastro" class="btn btn-primary">Cadastrar</a>
          }
        </nav>
      </div>
    </header>
    <!-- Aqui o Router troca Home, Detalhe, Login, etc. -->
    <main class="main container">
      <router-outlet />
    </main>
    <footer class="footer">
      <div class="container">GAC116 — Programação Web · Entrega 04/06</div>
    </footer>
  `,
})
export class AppComponent {
  readonly auth = inject(AuthService);
}
