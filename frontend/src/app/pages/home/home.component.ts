/**
 * Página inicial (rota /).
 * Lista todos os restaurantes via GET /api/restaurants/ e exibe cards com média de estrelas.
 */
import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Restaurant } from '../../models/restaurant.model';
import { RestaurantService } from '../../services/restaurant.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="page-header">
      <h1>Restaurantes</h1>
      <p>Consulte os estabelecimentos e veja as avaliações da comunidade.</p>
    </section>

    @if (loading()) {
      <p class="muted">Carregando...</p>
    } @else if (error()) {
      <p class="error">{{ error() }}</p>
    } @else if (restaurants().length === 0) {
      <div class="empty-state card">
        <p>Nenhum restaurante cadastrado ainda.</p>
        <p class="muted">O administrador pode cadastrar pelo painel Admin ou Django Admin.</p>
      </div>
    } @else {
      <div class="grid">
        @for (r of restaurants(); track r.id) {
          <article class="card restaurant-card">
            <h2>{{ r.name }}</h2>
            <p class="description">{{ r.description }}</p>
            <div class="meta">
              <span class="stars" [attr.aria-label]="ratingLabel(r)">
                {{ starsDisplay(r.average_rating) }}
              </span>
              <span class="muted">
                @if (r.review_count > 0) {
                  {{ r.average_rating }} · {{ r.review_count }} avaliação(ões)
                } @else {
                  Sem avaliações
                }
              </span>
            </div>
            <div class="card-actions">
              <a [routerLink]="['/restaurantes', r.id]" class="btn btn-secondary">Ver detalhes</a>
            </div>
          </article>
        }
      </div>
    }
  `,
})
export class HomeComponent implements OnInit {
  private readonly restaurantService = inject(RestaurantService);

  // Signals: estado reativo que atualiza o template automaticamente
  readonly restaurants = signal<Restaurant[]>([]);
  readonly loading = signal(true);
  readonly error = signal('');

  ngOnInit(): void {
    this.restaurantService.list().subscribe({
      next: (data) => {
        this.restaurants.set(data);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Não foi possível carregar os restaurantes. Verifique se a API está online.');
        this.loading.set(false);
      },
    });
  }

  /** Converte média numérica em representação visual ★/☆ */
  starsDisplay(avg: number | null): string {
    if (avg === null) return '☆☆☆☆☆';
    const full = Math.round(avg);
    return '★'.repeat(full) + '☆'.repeat(5 - full);
  }

  ratingLabel(r: Restaurant): string {
    if (r.average_rating === null) return 'Sem avaliações';
    return `Média ${r.average_rating} de 5`;
  }
}
