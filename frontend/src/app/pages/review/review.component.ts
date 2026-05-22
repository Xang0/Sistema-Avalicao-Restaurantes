/**
 * Formulário de avaliação (rota /avaliar/:id, protegida por authGuard).
 * POST /api/reviews/ com nota 0–5 e comentário; token enviado pelo authInterceptor.
 */
import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RestaurantService } from '../../services/restaurant.service';

@Component({
  selector: 'app-review',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <a [routerLink]="['/restaurantes', restaurantId]" class="back-link">← Voltar</a>
    <section class="page-header">
      <h1>Avaliar restaurante</h1>
      @if (restaurantName()) {
        <p class="muted">{{ restaurantName() }}</p>
      }
    </section>

    <form class="card form-card" [formGroup]="form" (ngSubmit)="submit()">
      <label>
        Estrelas (0 a 5)
        <input type="range" formControlName="rating" min="0" max="5" step="1" />
        <span class="rating-value">{{ form.value.rating }} ★</span>
      </label>

      <label>
        Comentário
        <textarea formControlName="comment" rows="4" placeholder="Conte sua experiência..."></textarea>
      </label>

      @if (error()) {
        <p class="error">{{ error() }}</p>
      }
      @if (success()) {
        <p class="success">Avaliação enviada com sucesso!</p>
      }

      <button type="submit" class="btn btn-primary" [disabled]="form.invalid || submitting()">
        {{ submitting() ? 'Enviando...' : 'Enviar avaliação' }}
      </button>
    </form>
  `,
})
export class ReviewComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly restaurantService = inject(RestaurantService);

  restaurantId = 0;
  readonly restaurantName = signal('');
  readonly error = signal('');
  readonly success = signal(false);
  readonly submitting = signal(false);

  form = this.fb.group({
    rating: [5, [Validators.required, Validators.min(0), Validators.max(5)]],
    comment: ['', [Validators.required, Validators.minLength(3)]],
  });

  ngOnInit(): void {
    this.restaurantId = Number(this.route.snapshot.paramMap.get('id'));
    this.restaurantService.get(this.restaurantId).subscribe({
      next: (r) => this.restaurantName.set(r.name),
      error: () => this.error.set('Restaurante não encontrado.'),
    });
  }

  submit(): void {
    if (this.form.invalid) return;
    this.submitting.set(true);
    this.error.set('');
    const { rating, comment } = this.form.getRawValue();
    this.restaurantService
      .createReview(this.restaurantId, rating!, comment!)
      .subscribe({
        next: () => {
          this.success.set(true);
          this.submitting.set(false);
          setTimeout(() => this.router.navigate(['/restaurantes', this.restaurantId]), 1200);
        },
        error: (err) => {
          this.submitting.set(false);
          // Mensagens vindas do ReviewSerializer no Django (ex.: já avaliou)
          const msg =
            err?.error?.non_field_errors?.[0] ||
            err?.error?.detail ||
            'Não foi possível enviar a avaliação. Você já pode ter avaliado este restaurante.';
          this.error.set(msg);
        },
      });
  }
}
