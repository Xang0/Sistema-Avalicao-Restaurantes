/**
 * Detalhe do restaurante (rota /restaurantes/:id).
 * GET /api/restaurants/{id}/ retorna dados + lista de avaliações (reviews).
 */
import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { DatePipe } from '@angular/common';
import { RestaurantDetail } from '../../models/restaurant.model';
import { RestaurantService } from '../../services/restaurant.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-restaurant-detail',
  standalone: true,
  imports: [RouterLink, DatePipe],
  template: `
    @if (loading()) {
      <p class="muted">Carregando...</p>
    } @else if (error()) {
      <p class="error">{{ error() }}</p>
      <a routerLink="/" class="btn btn-secondary">Voltar</a>
    } @else {
      <!-- "as r" só é permitido no @if principal, não em @else if -->
      @if (restaurant(); as r) {
        <a routerLink="/" class="back-link">← Voltar</a>
        <section class="page-header">
          <h1>{{ r.name }}</h1>
          <p>{{ r.description }}</p>
          <div class="meta">
            <span class="stars">{{ starsDisplay(r.average_rating) }}</span>
            <span class="muted">
              @if (r.review_count > 0) {
                Média {{ r.average_rating }} · {{ r.review_count }} avaliação(ões)
              } @else {
                Ainda sem avaliações
              }
            </span>
          </div>
          @if (auth.isLoggedIn()) {
            <a [routerLink]="['/avaliar', r.id]" class="btn btn-primary">Avaliar este restaurante</a>
          } @else {
            <p class="hint">
              <a routerLink="/login">Faça login</a> para enviar sua avaliação.
            </p>
          }
        </section>

        <section>
          <h2>Avaliações</h2>
          @if (r.reviews.length === 0) {
            <p class="muted">Nenhuma avaliação publicada.</p>
          } @else {
            <ul class="review-list">
              @for (review of r.reviews; track review.id) {
                <li class="card review-item">
                  <div class="review-header">
                    <strong>{{ review.username }}</strong>
                    <span class="stars-sm">{{ '★'.repeat(review.rating) }}{{ '☆'.repeat(5 - review.rating) }}</span>
                    <span class="muted">{{ review.created_at | date: 'dd/MM/yyyy HH:mm' }}</span>
                  </div>
                  <p>{{ review.comment }}</p>
                </li>
              }
            </ul>
          }
        </section>
      }
    }
  `,
})
export class RestaurantDetailComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly restaurantService = inject(RestaurantService);
  readonly auth = inject(AuthService);

  readonly restaurant = signal<RestaurantDetail | null>(null);
  readonly loading = signal(true);
  readonly error = signal('');

  ngOnInit(): void {
    // :id vem de app.routes.ts → path 'restaurantes/:id'
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.restaurantService.get(id).subscribe({
      next: (data) => {
        this.restaurant.set(data);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Restaurante não encontrado.');
        this.loading.set(false);
      },
    });
  }

  starsDisplay(avg: number | null): string {
    if (avg === null) return '☆☆☆☆☆';
    const full = Math.round(avg);
    return '★'.repeat(full) + '☆'.repeat(5 - full);
  }
}
