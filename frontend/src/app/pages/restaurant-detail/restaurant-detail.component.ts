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
      <div class="d-flex align-items-center gap-2 text-muted">
        <div class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></div>
        Carregando...
      </div>
    } @else if (error()) {
      <div class="alert alert-danger" role="alert">{{ error() }}</div>
      <a routerLink="/" class="btn btn-outline-secondary">Voltar</a>
    } @else {
      @if (restaurant(); as r) {
        <a routerLink="/" class="btn btn-link ps-0 mb-3">← Voltar</a>
        <section class="mb-4">
          <h1 class="h2">{{ r.name }}</h1>
          <p class="text-muted">{{ r.description }}</p>
          <div class="d-flex flex-wrap align-items-center gap-2 mb-3">
            <span class="stars">{{ starsDisplay(r.average_rating) }}</span>
            <small class="text-muted">
              @if (r.review_count > 0) {
                Média {{ r.average_rating }} · {{ r.review_count }} avaliação(ões)
              } @else {
                Ainda sem avaliações
              }
            </small>
          </div>
          @if (auth.isLoggedIn()) {
            <a [routerLink]="['/avaliar', r.id]" class="btn btn-primary">Avaliar este restaurante</a>
          } @else {
            <p class="text-muted mb-0">
              <a routerLink="/login">Faça login</a> para enviar sua avaliação.
            </p>
          }
        </section>

        <section>
          <h2 class="h4 mb-3">Avaliações</h2>
          @if (r.reviews.length === 0) {
            <p class="text-muted">Nenhuma avaliação publicada.</p>
          } @else {
            <div class="list-group">
              @for (review of r.reviews; track review.id) {
                <div class="list-group-item">
                  <div class="d-flex flex-wrap align-items-center gap-2 mb-2">
                    <strong>{{ review.username }}</strong>
                    <span class="stars-sm">{{ '★'.repeat(review.rating) }}{{ '☆'.repeat(5 - review.rating) }}</span>
                    <small class="text-muted">{{ review.created_at | date: 'dd/MM/yyyy HH:mm' }}</small>
                  </div>
                  <p class="mb-0">{{ review.comment }}</p>
                </div>
              }
            </div>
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
