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
    <section class="mb-4">
      <h1 class="h2">Entrar</h1>
      <p class="text-muted">Faça login para avaliar restaurantes.</p>
    </section>

    <form class="card shadow-sm form-narrow mx-auto" [formGroup]="form" (ngSubmit)="submit()">
      <div class="card-body">
        <div class="mb-3">
          <label class="form-label" for="username">Usuário</label>
          <input id="username" type="text" class="form-control" formControlName="username" autocomplete="username" />
        </div>
        <div class="mb-3">
          <label class="form-label" for="password">Senha</label>
          <input id="password" type="password" class="form-control" formControlName="password" autocomplete="current-password" />
        </div>

        @if (error()) {
          <div class="alert alert-danger" role="alert">{{ error() }}</div>
        }

        <button type="submit" class="btn btn-primary w-100" [disabled]="form.invalid || loading()">
          {{ loading() ? 'Entrando...' : 'Entrar' }}
        </button>
        <p class="text-muted text-center mt-3 mb-0">
          Não tem conta? <a routerLink="/cadastro">Cadastre-se</a>
        </p>
      </div>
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
