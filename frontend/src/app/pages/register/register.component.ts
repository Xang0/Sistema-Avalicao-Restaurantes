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
    <section class="page-header">
      <h1>Cadastro</h1>
      <p class="muted">Crie sua conta para avaliar restaurantes.</p>
    </section>

    <form class="card form-card narrow" [formGroup]="form" (ngSubmit)="submit()">
      <label>
        Usuário
        <input type="text" formControlName="username" autocomplete="username" />
      </label>
      <label>
        Senha (mín. 6 caracteres)
        <input type="password" formControlName="password" autocomplete="new-password" />
      </label>

      @if (error()) {
        <p class="error">{{ error() }}</p>
      }

      <button type="submit" class="btn btn-primary" [disabled]="form.invalid || loading()">
        {{ loading() ? 'Cadastrando...' : 'Cadastrar' }}
      </button>
      <p class="muted center">
        Já tem conta? <a routerLink="/login">Entrar</a>
      </p>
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
        // Login após cadastro para já deixar o usuário autenticado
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
