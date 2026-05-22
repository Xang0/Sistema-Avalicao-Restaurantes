/**
 * Tipos TypeScript que espelham o JSON da API Django (serializers).
 * Garantem contrato entre frontend e backend e ajudam o autocomplete no editor.
 */

/** Restaurante na listagem (GET /api/restaurants/) */
export interface Restaurant {
  id: number;
  name: string;
  description: string;
  created_at: string;
  average_rating: number | null;
  review_count: number;
}

/** Avaliação (GET/POST /api/reviews/) */
export interface Review {
  id: number;
  restaurant: number;
  username: string;
  rating: number;
  comment: string;
  created_at: string;
}

/** Detalhe com avaliações aninhadas (GET /api/restaurants/{id}/) */
export interface RestaurantDetail extends Restaurant {
  reviews: Review[];
}

/** Usuário retornado no login e em /auth/me/ */
export interface User {
  id: number;
  username: string;
  is_staff: boolean; // true = administrador (pode cadastrar restaurantes)
}

/** Resposta do POST /api/auth/login/ */
export interface AuthResponse {
  token: string;
  user: User;
}
