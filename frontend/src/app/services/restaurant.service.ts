/**
 * Serviço de negócio — chamadas HTTP para restaurantes e avaliações.
 * Centraliza URLs da API; componentes não montam endpoints manualmente.
 */
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import {
  Restaurant,
  RestaurantDetail,
  Review,
} from '../models/restaurant.model';

@Injectable({ providedIn: 'root' })
export class RestaurantService {
  private readonly apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  /** GET /api/restaurants/ — usado na Home */
  list() {
    return this.http.get<Restaurant[]>(`${this.apiUrl}/restaurants/`);
  }

  /** GET /api/restaurants/{id}/ — detalhe com reviews[] */
  get(id: number) {
    return this.http.get<RestaurantDetail>(`${this.apiUrl}/restaurants/${id}/`);
  }

  /** POST /api/restaurants/ — requer token de admin (is_staff) */
  create(name: string, description: string) {
    return this.http.post<Restaurant>(`${this.apiUrl}/restaurants/`, {
      name,
      description,
    });
  }

  /** POST /api/reviews/ — requer token; user é definido no backend */
  createReview(restaurantId: number, rating: number, comment: string) {
    return this.http.post<Review>(`${this.apiUrl}/reviews/`, {
      restaurant: restaurantId,
      rating,
      comment,
    });
  }
}
