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

  list() {
    return this.http.get<Restaurant[]>(`${this.apiUrl}/restaurants/`);
  }

  get(id: number) {
    return this.http.get<RestaurantDetail>(`${this.apiUrl}/restaurants/${id}/`);
  }

  create(name: string, description: string) {
    return this.http.post<Restaurant>(`${this.apiUrl}/restaurants/`, {
      name,
      description,
    });
  }

  createReview(restaurantId: number, rating: number, comment: string) {
    return this.http.post<Review>(`${this.apiUrl}/reviews/`, {
      restaurant: restaurantId,
      rating,
      comment,
    });
  }
}
