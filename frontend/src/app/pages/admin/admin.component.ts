/**
 * Painel do administrador (rota /admin, protegida por adminGuard).
 * POST /api/restaurants/ — no Django só usuário is_staff pode criar.
 */
import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RestaurantService } from '../../services/restaurant.service';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [ReactiveFormsModule],
  template: `
    <section class="mb-4">
      <h1 class="h2">Painel do Administrador</h1>
      <p class="text-muted">Cadastre novos restaurantes para avaliação pelos usuários.</p>
    </section>

    <form class="card shadow-sm form-wide" [formGroup]="form" (ngSubmit)="submit()">
      <div class="card-body">
        <div class="mb-3">
          <label class="form-label" for="name">Nome do restaurante</label>
          <input id="name" type="text" class="form-control" formControlName="name" placeholder="Ex.: Cantina da Esquina" />
        </div>
        <div class="mb-3">
          <label class="form-label" for="description">Descrição</label>
          <textarea id="description" class="form-control" formControlName="description" rows="4" placeholder="Tipo de cozinha, localização..."></textarea>
        </div>

        @if (error()) {
          <div class="alert alert-danger" role="alert">{{ error() }}</div>
        }
        @if (success()) {
          <div class="alert alert-success" role="alert">Restaurante cadastrado com sucesso!</div>
        }

        <button type="submit" class="btn btn-primary" [disabled]="form.invalid || loading()">
          {{ loading() ? 'Salvando...' : 'Cadastrar restaurante' }}
        </button>
      </div>
    </form>

    <p class="text-muted small mt-3">
      Você também pode gerenciar restaurantes em
      <a href="http://localhost:8000/admin" target="_blank" rel="noopener">Django Admin</a>.
    </p>
  `,
})
export class AdminComponent {
  private readonly fb = inject(FormBuilder);
  private readonly restaurantService = inject(RestaurantService);

  readonly error = signal('');
  readonly success = signal(false);
  readonly loading = signal(false);

  form = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    description: ['', [Validators.required, Validators.minLength(10)]],
  });

  submit(): void {
    if (this.form.invalid) return;
    this.loading.set(true);
    this.error.set('');
    this.success.set(false);
    const { name, description } = this.form.getRawValue();
    this.restaurantService.create(name!, description!).subscribe({
      next: () => {
        this.loading.set(false);
        this.success.set(true);
        this.form.reset();
      },
      error: (err) => {
        this.loading.set(false);
        this.error.set(err?.error?.detail || 'Erro ao cadastrar. Verifique suas permissões de admin.');
      },
    });
  }
}
