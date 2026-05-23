/**
 * Tela de cadastro (rota /cadastro).
 * POST /api/auth/register/ e em seguida login automático para obter o token.
 */
import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <section class="mb-4">
      <h1 class="h2">Cadastro</h1>
      <p class="text-muted">Crie sua conta para avaliar restaurantes.</p>
    </section>

    <form class="card shadow-sm form-narrow mx-auto" [formGroup]="form" (ngSubmit)="submit()">
      <div class="card-body">
        <div class="mb-3">
          <label class="form-label" for="username">Usuário</label>
          <input id="username" type="text" class="form-control" formControlName="username" autocomplete="username" />
        </div>
        <div class="mb-3">
          <label class="form-label" for="password">Senha (mín. 6 caracteres)</label>
          <input id="password" type="password" class="form-control" formControlName="password" autocomplete="new-password" />
        </div>

        @if (error()) {
          <div class="alert alert-danger" role="alert">{{ error() }}</div>
        }

        <button type="submit" class="btn btn-primary w-100" [disabled]="form.invalid || loading()">
          {{ loading() ? 'Cadastrando...' : 'Cadastrar' }}
        </button>
        <p class="text-muted text-center mt-3 mb-0">
          Já tem conta? <a routerLink="/login">Entrar</a>
        </p>
      </div>
    </form>
  `,
})
export class RegisterComponent {
  private readonly fb = inject(FormBuilder);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  readonly error = signal('');
  readonly loading = signal(false);

  form = this.fb.group({
    username: ['', [Validators.required, Validators.minLength(3)]],
    password: ['', [Validators.required, Validators.minLength(6)]],
  });

  submit(): void {
    if (this.form.invalid) return;
    this.loading.set(true);
    this.error.set('');
    const { username, password } = this.form.getRawValue();
    this.auth.register(username!, password!).subscribe({
      next: () => {
        this.auth.login(username!, password!).subscribe({
          next: () => {
            this.loading.set(false);
            this.router.navigate(['/']);
          },
          error: () => {
            this.loading.set(false);
            this.router.navigate(['/login']);
          },
        });
      },
      error: (err) => {
        this.loading.set(false);
        const msg =
          err?.error?.username?.[0] || 'Não foi possível criar a conta. Tente outro usuário.';
        this.error.set(msg);
      },
    });
  }
}
