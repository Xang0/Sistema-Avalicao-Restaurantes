export interface Restaurant {
  id: number;
  name: string;
  description: string;
  created_at: string;
  average_rating: number | null;
  review_count: number;
}

export interface Review {
  id: number;
  restaurant: number;
  username: string;
  rating: number;
  comment: string;
  created_at: string;
}

export interface RestaurantDetail extends Restaurant {
  reviews: Review[];
}

export interface User {
  id: number;
  username: string;
  is_staff: boolean;
}

export interface AuthResponse {
  token: string;
  user: User;
}
