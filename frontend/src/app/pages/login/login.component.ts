/**
 * Tela de login (rota /login).
 * POST /api/auth/login/ → AuthService salva token → redireciona para home.
 */
import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <section class="page-header">
      <h1>Entrar</h1>
      <p class="muted">Faça login para avaliar restaurantes.</p>
    </section>

    <form class="card form-card narrow" [formGroup]="form" (ngSubmit)="submit()">
      <label>
        Usuário
        <input type="text" formControlName="username" autocomplete="username" />
      </label>
      <label>
        Senha
        <input type="password" formControlName="password" autocomplete="current-password" />
      </label>

      @if (error()) {
        <p class="error">{{ error() }}</p>
      }

      <button type="submit" class="btn btn-primary" [disabled]="form.invalid || loading()">
        {{ loading() ? 'Entrando...' : 'Entrar' }}
      </button>
      <p class="muted center">
        Não tem conta? <a routerLink="/cadastro">Cadastre-se</a>
      </p>
    </form>
  `,
})
export class LoginComponent {
  private readonly fb = inject(FormBuilder);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  readonly error = signal('');
  readonly loading = signal(false);

  form = this.fb.group({
    username: ['', Validators.required],
    password: ['', Validators.required],
  });

  submit(): void {
    if (this.form.invalid) return;
    this.loading.set(true);
    this.error.set('');
    const { username, password } = this.form.getRawValue();
    this.auth.login(username!, password!).subscribe({
      next: () => {
        this.loading.set(false);
        this.router.navigate(['/']);
      },
      error: () => {
        this.loading.set(false);
        this.error.set('Usuário ou senha inválidos.');
      },
    });
  }
}
