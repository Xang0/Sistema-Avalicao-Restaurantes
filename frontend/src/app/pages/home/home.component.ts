/**
 * Página inicial (rota /).
 * Lista todos os restaurantes via GET /api/restaurants/ e exibe cards Bootstrap com média de estrelas.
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
    <section class="mb-4">
      <h1 class="h2">Restaurantes</h1>
      <p class="text-muted">Consulte os estabelecimentos e veja as avaliações da comunidade.</p>
    </section>

    @if (loading()) {
      <div class="d-flex align-items-center gap-2 text-muted">
        <div class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></div>
        Carregando...
      </div>
    } @else if (error()) {
      <div class="alert alert-danger" role="alert">{{ error() }}</div>
    } @else if (restaurants().length === 0) {
      <div class="card shadow-sm text-center p-4">
        <p class="mb-1">Nenhum restaurante cadastrado ainda.</p>
        <p class="text-muted mb-0">O administrador pode cadastrar pelo painel Admin ou Django Admin.</p>
      </div>
    } @else {
      <div class="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
        @for (r of restaurants(); track r.id) {
          <div class="col">
            <article class="card h-100 shadow-sm">
              <div class="card-body d-flex flex-column">
                <h2 class="card-title h5">{{ r.name }}</h2>
                <p class="card-text text-muted flex-grow-1">{{ r.description }}</p>
                <div class="d-flex flex-wrap align-items-center gap-2 mb-3">
                  <span class="stars" [attr.aria-label]="ratingLabel(r)">
                    {{ starsDisplay(r.average_rating) }}
                  </span>
                  <small class="text-muted">
                    @if (r.review_count > 0) {
                      {{ r.average_rating }} · {{ r.review_count }} avaliação(ões)
                    } @else {
                      Sem avaliações
                    }
                  </small>
                </div>
                <a [routerLink]="['/restaurantes', r.id]" class="btn btn-outline-primary btn-sm align-self-start">
                  Ver detalhes
                </a>
              </div>
            </article>
          </div>
        }
      </div>
    }
  `,
})
export class HomeComponent implements OnInit {
  private readonly restaurantService = inject(RestaurantService);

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
